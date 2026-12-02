import { useLoaderData, Form, useActionData } from "react-router";
import { supabase } from "../api/supabase";   
import { useEffect, useState } from "react";
import MapView from "../components/MapView";

export async function loader() {
  const { data, error } = await supabase.from("sightings").select("*");
  if (error) throw new Response(error.message, { status: 500 });  
  return { sightings: data ?? [] };
}

export default function Map() {
  const { sightings } = useLoaderData();
  const { MapView } = useMapView();       // client-only component, see below
  if (!MapView) return <div className="h-[80dvh] bg-see-through" />;  // SSR/first paint placeholder

  return (
    <MapView sightings={sightings} />
  );
}