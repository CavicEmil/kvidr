import { useLoaderData } from "react-router";
import { useEffect, useState } from "react";
import { getSupabase } from "~/api/supabase.server";
import MapView from "../components/MapView.client";

export async function loader() {
  const supabase = getSupabase();
  const { data } = await supabase.from("sightings").select("*");
  return { sightings: data ?? [] };       // shape: direct from api; view never imports supabase
}

export default function Map() {
  const { sightings } = useLoaderData();
  const { MapView } = useMapView();       // client-only component, see below
  if (!MapView) return <div className="h-[80dvh] bg-see-through" />;  // SSR/first paint placeholder

  return (
    <MapView sightings={sightings} />
  );
}