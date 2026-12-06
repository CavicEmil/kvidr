// components/SightingCard.tsx
import type { Sighting } from "../types";
import { publicUrl } from "~/api/storage";

type Props = { sighting: Sighting; compact?: boolean };

export default function SightingCard({ sighting, compact = false }: Props) {
  const { title, description, observed_at, lat, lng, image_path,
          encyclopedia_id: species, profile } = sighting;

  return (
    <article className="rounded-card bg-white-lilac dark:bg-midnight-edition dark:text-white-lilac p-4 shadow-sm">
      {/* alt names the species, not the file — the description says the rest */}
      {image_path && (
        <img src={image_path} alt={`${species?.name ?? "Ukendt art"}`}
          loading="lazy"
          className={`rounded-lg object-cover ${compact ? "h-24 w-full" : "aspect-video w-full"}`} />
      )}

      <div className="mt-3 flex items-center gap-3">
        {profile?.profile_image_path ? (
          <img src={publicUrl("avatars", profile.profile_image_path) ?? ""} alt=""    // decorative: name follows
            className="size-10 rounded-full object-cover" />
        ) : (
          <span aria-hidden="true"
            className="size-10 rounded-full bg-herbes-prevence text-white-lilac
                       flex items-center justify-center font-heading">
            {(profile?.name ?? "?").charAt(0).toUpperCase()}
          </span>
        )}
        <div>
          <p className="text-small font-medium">
            Spottet af {profile?.name ?? "ukendt bruger"}
          </p>
          <p className="text-small text-neutral-600 dark:text-neutral-400">
            {new Date(observed_at).toLocaleDateString("da-DK", {
              day: "numeric", month: "long", year: "numeric",
            })}
            {lat != null && lng != null
              ? ` · ${lat.toFixed(4)}, ${lng.toFixed(4)}`
              : " · placering ukendt"}
          </p>
        </div>
      </div>

      <h2 className={`mt-2 font-heading ${compact ? "text-base" : "text-lg"} text-herbes-prevence`}>
        {title}
      </h2>

      {description && !compact && (
        <p className="mt-1 text-body text-neutral-800 dark:text-neutral-100">{description}</p>
      )}
    </article>
  );
}