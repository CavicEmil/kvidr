import { Link } from "react-router";
import type { Sighting } from "../types";

type Props = { sighting: Sighting; compact?: boolean };

export default function SightingCard({ sighting, compact = false }: Props) {
  const { title, observed_at: observedAt, lat, lng, image_path: imageUrl, encyclopedia_id } = sighting;
  const species = encyclopedia_id?.name ?? title;

  return (
    <article className="rounded-xl bg-white p-4 shadow-sm">
      {imageUrl && <img src={imageUrl} alt={species} className="rounded-lg aspect-video object-cover" />}
      <h2 className="text-lg font-semibold">{species}</h2>
      <p className="text-sm text-gray-600">
        {observedAt} {lat != null && lng != null ? `· ${lat.toFixed(4)}, ${lng.toFixed(4)}` : "· placering ukendt"}
      </p>
    </article>
  );
}