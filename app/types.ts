export type Sighting = {
    id: string;
    title: string;
    description: string | null;
    observed_at: string;
    image_path: string | null;
    lng: number | null;
    lat: number | null;
    encyclopedia_id: { name: string; binomial: string; image_path: string | null };
};