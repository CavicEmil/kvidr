import { getSupabase } from "~/api/supabase.server";
import { Form } from "react-router";

export async function action({ request }) {
  const form = await request.formData();
  const supabase = getSupabase();

  const { error } = await supabase.from("sightings").insert({
    species: form.get("species"),
    lat: Number(form.get("lat")),
    lng: Number(form.get("lng")),
    imageUrl: form.get("imageUrl"),
  });

  if (error) return { ok: false, message: error.message };
  return redirect("/map");
}

export default function Post() {
  const action = useActionData<typeof action>();
  return (
    <Form method="post">
      <input name="species" required />
      <input name="lat" name="lng" required />  {/* ← set by picking on the map; hidden input, demo: */}
      <button type="submit" className="bg-rose-600 ...">Post sighting</button>
    </Form>
  );
}