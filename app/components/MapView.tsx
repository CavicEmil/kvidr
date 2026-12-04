import Map, { Marker, Popup } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { useState } from "react";
import type { Sighting } from "../types";
import SightingCard from "./SightingCard";

type Props = { sightings: Sighting[], className?: string };

export default function MapView({ sightings, className }: Props) {
  const [selected, setSelected] = useState<Sighting | null>(null);
  console.log("MapView gives selected is", selected);

  return (
    <Map
      mapStyle="https://tiles.openfreemap.org/styles/liberty" /* alternatively swapping this out for "bright" ver for better visibility */
      initialViewState={{ longitude: 10.21, latitude: 56.16, zoom: 11 }}
      style={{ width: "100%", height: "70dvh" }}
      reuseMaps
      className={className}
      role="application"
      aria-label="Kort over observationer. Brug listen for tasteturnavigation."
      onKeyDown={(e) => { 
        if (e.key === "Escape") setSelected(null); }}
    >
      {sightings.map((s) =>
        s.lat && s.lng ? (
          <Marker key={s.id} latitude={s.lat} longitude={s.lng}
            // markers ARE focusable links in react-map-gl when given children
            onClick={() => setSelected(s)}>
            <button type="button" aria-label={`${s.title}, ${new Date(s.observed_at).toLocaleDateString("da-DK")}`}
              className="size-4 rounded-full bg-herbes-prevence border-2 border-white cursor-pointer
                         focus-visible:outline-2 focus-visible:outline-decor-yellow" />
          </Marker>
        ) : null
      )}

      {selected && (
        <Popup latitude={selected.lat} longitude={selected.lng}
          onClose={() => setSelected(null)} closeOnClick={false} focusAfterOpen>
          <SightingCard sighting={selected} compact />
        </Popup>
      )}
    </Map>
  );
}