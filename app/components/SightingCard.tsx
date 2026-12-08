import type { Sighting } from "../types";
import { publicUrl } from "~/api/storage";

type Props = { sighting: Sighting; compact?: boolean };

export default function SightingCard({ sighting, compact = false }: Props) {
  const { title, description, observed_at, lat, lng, image_path,
          encyclopedia_id: species, profile } = sighting;

  const dateStr = new Date(observed_at).toLocaleDateString("da-DK", {
    day: "numeric", month: "long", year: "numeric",
  });

  return (
    <article className="rounded-card bg-white-lilac dark:bg-midnight-edition/40 dark:text-white-lilac p-4 shadow-sm">
      {image_path && (
        <img src={image_path} alt="" aria-hidden="true"
          loading="lazy"
          className={`rounded-lg object-cover ${compact ? "h-24 w-full" : "aspect-video w-full"}`} />
      )}

      <div className="mt-3">
        <h2 className={`font-heading ${compact ? "text-base" : "text-lg"} text-herbes-prevence`}>
          {title}
        </h2>

        <div className="flex items-center gap-3">
          {profile?.profile_image_path ? (
            <img src={publicUrl("avatars", profile.profile_image_path) ?? ""}
              alt=""   
              className="size-10 rounded-full object-cover" />
          ) : (
            <span aria-hidden="true"
              className="size-10 rounded-full bg-herbes-prevence text-white-lilac
                         flex items-center justify-center font-heading">
              {(profile?.name ?? "?").charAt(0).toUpperCase()}
            </span>
          )}
          <p className="text-small font-medium">
            Spottet af {profile?.name ?? "ukendt bruger"}
          </p>
        </div>

        <p className="text-small text-neutral-600 dark:text-neutral-400">
          {dateStr}
          {lat != null && lng != null ? (
            <>
              <span aria-hidden="true"> · {lat.toFixed(4)}° N, {lng.toFixed(4)}° Ø</span>
              <span className="sr-only">
                {" "}position omkring {lat.toFixed(2)} grader nord, {lng.toFixed(2)} grader øst
              </span>
            </>
          ) : (
            <span> · placering ukendt</span>
          )}
        </p>

        {description && !compact && (
          <p className="mt-1 text-body text-neutral-800 dark:text-neutral-100">{description}</p>
        )}
      </div>
    </article>
  );
}