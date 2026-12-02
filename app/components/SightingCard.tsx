import { Link } from "react-router";

type Props = { species: string, imageUrl?: string, observedAt: string, lat: number, lng: number };

export default function SightingCard({ species, imageUrl, observedAt, lat, lng }: Props) {
  return (
    <article className="rounded-xl bg-white p-4 shadow-sm">
      {imageUrl && <img src={imageUrl} alt={species} className="rounded-lg aspect-video object-cover" />}
      <h2 className="text-lg font-semibold">{species}</h2>
      <p className="text-sm text-gray-600">{new Date(observedAt).toLocaleDateString("da-DK")} · {lat.toFixed(4)}, {lng.toFixed(4)}</p>
    </article>
  );
}