import { Form, useNavigation } from "react-router";
import { useEffect, useState } from "react";

type Species = { id: string; name: string; binomial: string };

export default function PostSightingForm({ species }: { species: Species[] }) {
  if (!species) {
    throw new Error("PostSightingForm requires the species prop — check the Map route's clientLoader.");
  }
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  return (
    <Form method="post" className="flex flex-col gap-related min-w-72">
      {/* Species: a native <select> is keyboard + SR perfect; upgrade to combobox later */}
      <label htmlFor="species">Art</label>
      <select id="species" name="encyclopedia_id" required className="rounded-card p-2">
        {species.map((s) => (
          <option key={s.id} value={s.id}>{s.name} ({s.binomial})</option>
        ))}
      </select>

      <label htmlFor="title">Titel</label>
      <input id="title" name="title" required maxLength={80} className="rounded-card p-2" />

      <label htmlFor="description">Beskrivelse</label>
      <textarea id="description" name="description" rows={3} className="rounded-card p-2" />

      <label htmlFor="observed_at">Dato</label>
      <input id="observed_at" name="observed_at" type="datetime-local" className="rounded-card p-2" />

      {/* Location: two paths — GPS button (keyboard-triggerable) or map pick */}
      <fieldset className="rounded-card border p-3">
        <legend className="text-small px-1">Placering</legend>
        <button type="button"
          onClick={() => navigator.geolocation.getCurrentPosition(
            (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
          )}
          className="text-small underline cursor-pointer">
          Brug min nuværende position
        </button>
        <p aria-live="polite" className="text-small mt-2">
          {coords ? `Valgt: ${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}` : "Ingen placering valgt endnu."}
        </p>
        {/* Map-pick: the MapView click handler can call setCoords too — wire via props/state lifting */}
        <input type="hidden" name="lat" value={coords?.lat ?? ""} />
        <input type="hidden" name="lng" value={coords?.lng ?? ""} />
      </fieldset>

      <button type="submit" disabled={submitting || !coords}
        className="rounded-button bg-herbes-prevence p-3 text-white-lilac disabled:opacity-60">
        {submitting ? "Gemmer…" : "Gem observation"}
      </button>
    </Form>
  );
}