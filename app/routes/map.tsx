import { redirect, Form, Link, useLoaderData, useActionData, useNavigation, useSearchParams, useRevalidator } from "react-router";
import { useEffect, useRef, useState } from "react";
import type { Route } from "./+types/map";
import { supabase } from "../api/supabase";
import { requireUser } from "../api/auth";
import MapView from "../components/MapView";
import SightingCard from "../components/SightingCard";
import PostSightingForm from "../components/PostSightingForm";
import AuthorRow from "~/components/AuthorRow";

/* Data: sightings joined with their encyclopedia entry.
   Selecting only what the UI needs — the eco-refinement lever, already pulled. */
export async function clientLoader({ request }: Route.ClientLoaderArgs) {
  await requireUser({ request });

  const url = new URL(request.url);
  const view = url.searchParams.get("view") === "list" ? "list" : "map";

  const [sightingsRes, speciesRes] = await Promise.all([
  supabase.from("sightings").select(
    "id, title, description, observed_at, lat, lng, image_path, " +
    "encyclopedia_id(name, binomial, image_path), " +
    "profile(name, profile_image_path)"
  ),    
  supabase.from("encyclopedia").select("id, name, binomial"),
  ]);

  console.log("sightings values is ", sightingsRes.data);

  if (sightingsRes.error) throw new Response(sightingsRes.error.message, { status: 500 });
  if (speciesRes.error) throw new Response(speciesRes.error.message, { status: 500 });



  return { view, sightings: sightingsRes.data ?? [], species: speciesRes.data ?? [] };
}

/* Mutation: insert the sighting, then redirect back — revalidation is automatic. */
export async function clientAction({ request }: Route.ClientActionArgs) {
  const session = await requireUser({ request });
  const form = await request.formData();

  const { error } = await supabase.from("sightings").insert({
    user_id: session.user.id,
    encyclopedia_id: String(form.get("encyclopedia_id")),
    title: String(form.get("title") ?? ""),
    description: String(form.get("description") ?? "") || null,
    location: `POINT(${form.get("lng")} ${form.get("lat")})`,
    observed_at: String(form.get("observed_at") || new Date().toISOString()),
  });

  if (error) return { error: error.message };
  return redirect("/map");
}

export default function Map() {
  const { view, sightings, species } = useLoaderData<typeof clientLoader>();
  const action = useActionData<typeof clientAction>();
  const navigation = useNavigation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const busy = navigation.state !== "idle";

  /* Native <dialog>: showModal gives focus trap, Escape-to-close and
     inert background for free — don't hand-roll what the platform provides. */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogOpen && !dialog.open) dialog.showModal();
    if (!dialogOpen && dialog.open) dialog.close();
  }, [dialogOpen]);

  const toggleView = () =>
    setSearchParams({ view: view === "map" ? "list" : "map" });

  return (
    <div className="relative flex flex-col">
      {/* Skip link: first focusable element, for keyboard + SR users */}
      <a href="#sightings-list"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-2">
        Gå til artslisten
      </a>

      {/* View toggle — visible, both views are first-class citizens */}
      <div className="flex items-center justify-between p-4">
        <h1 className="font-heading text-herbes-prevence">Artsobservationer</h1>
        <button type="button" onClick={toggleView}
          aria-pressed={view === "list"}
          className="rounded-button border border-herbes-prevence px-3 py-1 text-small">
          {view === "map" ? "Vis som liste" : "Vis som kort"}
        </button>
      </div>

      {/* SR-only status: result context without pretending the canvas is navigable */}
      <p role="status" aria-live="polite" className="sr-only">
        {sightings.length} observationer vises.
      </p>

      {view === "map" ? (
        <MapView sightings={sightings} className="h-[70dvh]" />
      ) : (
        <ul id="sightings-list" aria-label="Observationer" className="flex flex-col gap-related p-4">
          {sightings.map((s) => (
            <li key={s.id}>
              <SightingCard sighting={s} />
            </li>
          ))}
        </ul>
      )}

      {/* The + button — opens the post dialog */}
      <button type="button" onClick={() => setDialogOpen(true)}
        aria-label="Ny observation"
        className="fixed bottom-24 right-4 z-40 size-14 rounded-full bg-herbes-prevence
                   text-white-lilac text-3xl shadow-lg cursor-pointer
                   focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-decor-yellow">
        +
      </button>

      <dialog ref={dialogRef} onClose={() => setDialogOpen(false)}
        aria-labelledby="post-heading" className="rounded-card p-6 backdrop:bg-midnight-edition/50">
        <h2 id="post-heading" className="font-heading mb-4">Ny observation</h2>
        {action?.error && <p role="alert" className="text-radish-lips text-small mb-4">{action.error}</p>}
        <PostSightingForm species={species} />
        <button type="button" onClick={() => setDialogOpen(false)}
          className="mt-4 text-small underline">Annuller</button>
      </dialog>
    </div>
  );
}