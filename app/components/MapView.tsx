import Map, { Marker, Popup } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { useState } from "react";
import type { Sighting } from "../types";
import { sightingImage } from "../api/storage";
import AuthorRow from "./AuthorRow";

type Bounds = { minLat: number; minLng: number; maxLat: number; maxLng: number } | null;
type Props = { sightings: Sighting[], className?: string };
const MAX_MARKERS = 80; /* so we dont load too many ever */

export default function MapView({ sightings, className }: Props) {
  const [selected, setSelected] = useState<Sighting | null>(null);
  const [bounds, setBounds] = useState<Bounds>(null);

  function updateBounds(e: { target: { getBounds: () => { toArray: () => number[][] } } }) {
    const [[minLng, minLat], [maxLng, maxLat]] = e.target.getBounds().toArray();
    setBounds({ minLat, minLng, maxLat, maxLng });
  }

  const visibleSightings = !bounds
    ? []                                              
    : sightings.filter((s) =>
        s.lat != null && s.lng != null &&
        s.lat >= bounds.minLat && s.lat <= bounds.maxLat &&
        s.lng >= bounds.minLng && s.lng <= bounds.maxLng
      );

  const markers = visibleSightings.length > MAX_MARKERS
    ? visibleSightings.slice(0, MAX_MARKERS)
    : visibleSightings;


  return (
    <Map
      mapStyle="https://tiles.openfreemap.org/styles/liberty" /* alternatively swapping this out for "bright" ver for better visibility */
      initialViewState={{ longitude: 10.21, latitude: 56.15, zoom: 14 }}
      style={{ width: "100%", height: "70dvh" }}
      reuseMaps
      className={className}
      role="application"
      aria-label="Kort over observationer. Brug listen for tastaturnavigation."
      onLoad={updateBounds} 
      onMoveEnd={updateBounds}
      onResize={updateBounds}
      onKeyDown={(e) => { 
        if (e.key === "Escape") setSelected(null); }}
    >
    {markers.map((s) => (
        <Marker key={s.id} latitude={s.lat!} longitude={s.lng!} anchor="center">
          <button
            type="button"
            onClick={() => setSelected(s)}
            aria-label={`${s.title}, ${new Date(s.observed_at).toLocaleDateString("da-DK")}`}
            className="relative size-11 rounded-full bg-transparent cursor-pointer
            focus-visible:outline-2 focus-visible:outline-decor-yellow"
          >
            <span aria-hidden="true"
              className="block size-8 rounded-full border-2 border-herbes-prevence
              bg-herbes-prevence bg-center bg-cover shadow-lg"
              style={sightingImage(s) ? { backgroundImage: `url(${sightingImage(s)})` } : undefined} />
          </button>
        </Marker>
      ))}

      {selected && (
        <Popup latitude={selected.lat} longitude={selected.lng}
          onClose={() => setSelected(null)} closeOnClick={false}
          maxWidth="320px" className="rounded-card overflow-hidden">

          {/* Background image via layering: img with object-cover, content above */}
          <div className="relative dark:bg-midnight-edition">
            {sightingImage(selected) && (
              <img src={sightingImage(selected)!} alt=""
                aria-hidden="true"
                className="h-28 w-full rounded-t-card object-cover" />
            )}
            {/* <div className="p-3">
              <h2 className="font-heading text-lg text-herbes-prevence">{selected.title}</h2>
              <p className="text-small text-neutral-600">
                {new Date(selected.observed_at).toLocaleDateString("da-DK")} · {selected.profile?.name ?? "ukendt"}
              </p>
              {selected.description && (
                <p className="mt-1 text-small">{selected.description}</p>
              )}
            </div> */}
            <div className="p-3 ">
              <AuthorRow
                profile={selected.profile}
                meta={new Date(selected.observed_at).toLocaleDateString("da-DK")}
              />
              <h2 className="mt-2 font-heading text-herbes-prevence text-lg">{selected.title}</h2>
              {selected.description && (
                <p className="mt-1 text-small">{selected.description}</p>
              )}
            </div>
          </div>
        </Popup>
      )}
    </Map>
  );
}