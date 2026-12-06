import { supabase } from "./supabase";
import type { Sighting } from "../types";

const BUCKETS = {
  avatars: "profile-images",
  species: "species",
  sightings: "sightings",         
} as const;

export function publicUrl(kind: keyof typeof BUCKETS, path: string | null | undefined): string | null {
  if (!path) return null;
  return supabase.storage.from(BUCKETS[kind]).getPublicUrl(path).data.publicUrl;
}

export function sightingImage(s: Sighting): string | null {
  return publicUrl("species", s.image_path ?? s.encyclopedia_id?.image_path ?? null);
}