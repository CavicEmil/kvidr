export type Sighting = {
  id: string;
  title: string;
  description: string | null;
  observed_at: string;
  lat: number | null;
  lng: number | null;
  image_path: string | null;
  encyclopedia_id: { name: string; binomial: string; image_path: string | null };
  profile: { name: string; profile_image_path: string | null } | null;
};