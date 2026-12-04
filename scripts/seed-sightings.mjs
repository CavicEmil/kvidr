import { createClient } from "@supabase/supabase-js";

const DEMO_USER_ID = "3a21f50f-6f37-489c-b2e6-0d34a41c840c";

/* Habitat pools */
const HABITATS = {
  "Sciurus vulgaris":    [{ name: "Risskov skov", lat: 56.190, lng: 10.221 }, { name: "Botanisk Have", lat: 56.159, lng: 10.205 }, { name: "Marselisborg skov", lat: 56.120, lng: 10.200 }],
  "Erinaceus europaeus": [{ name: "have i Tjele? nej — Risskov", lat: 56.191, lng: 10.225 }, { name: "have i Viby", lat: 56.115, lng: 10.155 }],
  "Vulpes vulpes":       [{ name: "Årslev Engsø", lat: 56.130, lng: 10.050 }, { name: "Beder/Malling marker", lat: 56.110, lng: 10.180 }],
  "Meles meles":         [{ name: "Marselisborg skov", lat: 56.121, lng: 10.197 }],
  "Capreolus capreolus": [{ name: "Beder/Malling marker", lat: 56.112, lng: 10.183 }, { name: "Mols Bjerge", lat: 56.193, lng: 10.636 }, { name: "Egå Engsø", lat: 56.181, lng: 10.166 }],
  "Dama dama":           [{ name: "Marselisborg Dyrehave", lat: 56.117, lng: 10.204 }],
  "Cervus elaphus":      [{ name: "Mols Bjerge", lat: 56.195, lng: 10.640 }],
  "Lepus europaeus":     [{ name: "Beder/Malling marker", lat: 56.108, lng: 10.176 }, { name: "Årslev marker", lat: 56.128, lng: 10.046 }],
  "Phoca vitulina":      [{ name: "Aarhus Bugt (vand)", lat: 56.095, lng: 10.470 }, { name: "Aarhus Ø (vand)", lat: 56.152, lng: 10.268 }],
  "Halichoerus grypus":  [{ name: "Aarhus Bugt (vand)", lat: 56.085, lng: 10.500 }],
  "Phocoena phocoena":   [{ name: "Aarhus Bugt (vand)", lat: 56.080, lng: 10.520 }, { name: "ud for Ballehage", lat: 56.105, lng: 10.280 }],
  "Neovison vison":      [{ name: "Gudenåen ved Ry", lat: 56.191, lng: 9.770 }],
  "Lutra lutra":         [{ name: "Gudenåen ved Ry", lat: 56.194, lng: 9.765 }],
  "Parus major":         [{ name: "Botanisk Have", lat: 56.160, lng: 10.207 }, { name: "Risskov skov", lat: 56.189, lng: 10.219 }, { name: "have i Aarhus C", lat: 56.152, lng: 10.210 }],
  "Cyanistes caeruleus": [{ name: "Botanisk Have", lat: 56.158, lng: 10.204 }, { name: "Risskov skov", lat: 56.191, lng: 10.218 }],
  "Erithacus rubecula":  [{ name: "Risskov skov", lat: 56.190, lng: 10.223 }, { name: "Marselisborg skov", lat: 56.119, lng: 10.202 }],
  "Turdus merula":       [{ name: "have i Aarhus C", lat: 56.151, lng: 10.208 }, { name: "Botanisk Have", lat: 56.157, lng: 10.206 }],
  "Turdus philomelos":   [{ name: "Risskov skov", lat: 56.188, lng: 10.224 }],
  "Passer domesticus":   [{ name: "Aarhus C", lat: 56.156, lng: 10.211 }, { name: "Aarhus Ø", lat: 56.155, lng: 10.250 }],
  "Fringilla coelebs":   [{ name: "Marselisborg skov", lat: 56.121, lng: 10.199 }, { name: "Risskov skov", lat: 56.192, lng: 10.220 }],
  "Chloris chloris":     [{ name: "have i Aarhus C", lat: 56.153, lng: 10.212 }],
  "Carduelis carduelis": [{ name: "Årslev Engsø", lat: 56.131, lng: 10.052 }, { name: "Brabrand Sø", lat: 56.161, lng: 10.134 }],
  "Anas platyrhynchos":  [{ name: "Brabrand Sø", lat: 56.159, lng: 10.131 }, { name: "Årslev Engsø", lat: 56.129, lng: 10.049 }, { name: "Botanisk Have", lat: 56.158, lng: 10.203 }],
  "Cygnus olor":         [{ name: "Brabrand Sø", lat: 56.162, lng: 10.130 }, { name: "Egå Engsø", lat: 56.179, lng: 10.161 }],
  "Somateria mollissima": [{ name: "Aarhus Bugt (vand)", lat: 56.090, lng: 10.490 }, { name: "Ballehage (vand)", lat: 56.103, lng: 10.275 }],
  "Phalacrocorax carbo": [{ name: "Aarhus havn", lat: 56.154, lng: 10.256 }, { name: "Brabrand Sø", lat: 56.160, lng: 10.128 }],
  "Ardea cinerea":       [{ name: "Årslev Engsø", lat: 56.132, lng: 10.051 }, { name: "Gudenåen ved Ry", lat: 56.193, lng: 9.769 }],
  "Buteo buteo":         [{ name: "Beder/Malling marker", lat: 56.109, lng: 10.179 }, { name: "Mols Bjerge", lat: 56.192, lng: 10.633 }],
  "Falco tinnunculus":   [{ name: "Mols Bjerge", lat: 56.196, lng: 10.638 }, { name: "Årslev marker", lat: 56.127, lng: 10.048 }],
  "Haliaeetus albicilla": [{ name: "Aarhus Bugt (kyst)", lat: 56.107, lng: 10.290 }, { name: "Gudenåen", lat: 56.190, lng: 9.772 }],
  "Alcedo atthis":       [{ name: "Årslev Engsø", lat: 56.130, lng: 10.053 }, { name: "Gudenåen ved Ry", lat: 56.195, lng: 9.766 }],
  "Strix aluco":         [{ name: "Risskov skov", lat: 56.189, lng: 10.222 }, { name: "Marselisborg skov", lat: 56.118, lng: 10.201 }],
  "Dendrocopos major":   [{ name: "Risskov skov", lat: 56.191, lng: 10.219 }, { name: "Botanisk Have", lat: 56.156, lng: 10.204 }],
  "Anemone nemorosa":    [{ name: "Risskov skov", lat: 56.190, lng: 10.220 }, { name: "Marselisborg skov", lat: 56.120, lng: 10.198 }],
  "Allium ursinum":      [{ name: "Marselisborg skov", lat: 56.119, lng: 10.203 }],
  "Ranunculus aquatilis": [{ name: "Årslev Engsø (grøft)", lat: 56.133, lng: 10.047 }],
  "Centaurea cyanus":    [{ name: "Beder/Malling marker", lat: 56.111, lng: 10.181 }],
  "Papaver rhoeas":      [{ name: "Beder/Malling marker", lat: 56.110, lng: 10.184 }, { name: "Årslev marker", lat: 56.126, lng: 10.044 }],
  "Taraxacum officinale": [{ name: "have i Aarhus C", lat: 56.150, lng: 10.209 }, { name: "Brabrand (skråning)", lat: 56.158, lng: 10.136 }],
  "Urtica dioica":       [{ name: "Årslev Engsø", lat: 56.134, lng: 10.048 }, { name: "Gudenåen ved Ry", lat: 56.192, lng: 9.768 }],
  "Prunus spinosa":      [{ name: "Mols Bjerge", lat: 56.194, lng: 10.635 }],
  "Sambucus nigra":      [{ name: "have i Aarhus C", lat: 56.154, lng: 10.213 }],
  "Rosa canina":         [{ name: "Mols Bjerge", lat: 56.197, lng: 10.639 }],
  "Calluna vulgaris":    [{ name: "Mols Bjerge", lat: 56.198, lng: 10.642 }],
  "Vaccinium myrtillus": [{ name: "Risskov skov", lat: 56.193, lng: 10.226 }],
  "Frangula alnus":      [{ name: "Brabrand Sø (skovbryn)", lat: 56.163, lng: 10.129 }],
  "Phragmites australis": [{ name: "Brabrand Sø", lat: 56.164, lng: 10.127 }, { name: "Årslev Engsø", lat: 56.135, lng: 10.050 }],
  "Zostera marina":      [{ name: "Aarhus Bugt (vand)", lat: 56.078, lng: 10.510 }],
  "Fucus vesiculosus":   [{ name: "Moesgård strand", lat: 56.094, lng: 10.256 }],
  "Dactylorhiza majalis": [{ name: "Årslev Engsø (eng)", lat: 56.131, lng: 10.045 }],
  "Drosera rotundifolia": [{ name: "Mols Bjerge (højmose)", lat: 56.199, lng: 10.645 }],
  "Aglais urticae":      [{ name: "have i Aarhus C", lat: 56.152, lng: 10.206 }, { name: "Årslev Engsø", lat: 56.133, lng: 10.049 }],
  "Vanessa atalanta":    [{ name: "have i Aarhus C", lat: 56.151, lng: 10.207 }],
  "Aglais io":           [{ name: "Botanisk Have", lat: 56.158, lng: 10.202 }],
  "Bombus terrestris":   [{ name: "Botanisk Have", lat: 56.157, lng: 10.203 }, { name: "Mols Bjerge", lat: 56.196, lng: 10.637 }],
  "Coccinella septempunctata": [{ name: "Beder/Malling marker", lat: 56.113, lng: 10.180 }],
  "Lucanus cervus":      [{ name: "Risskov skov (gamle ege)", lat: 56.191, lng: 10.217 }],
  "Arion vulgaris":      [{ name: "have i Aarhus C", lat: 56.150, lng: 10.211 }],
};

/* Plausible sighting seasons */
const SEASON = {
  default: [0, 11],
  "Anemone nemorosa": [2, 4], "Allium ursinum": [3, 5],
  "Centaurea cyanus": [5, 8], "Papaver rhoeas": [5, 8],
  "Taraxacum officinale": [3, 9], "Calluna vulgaris": [7, 8],
  "Vaccinium myrtillus": [5, 8], "Rosa canina": [5, 6],
  "Sambucus nigra": [5, 6], "Ranunculus aquatilis": [4, 8],
  "Dactylorhiza majalis": [4, 6], "Drosera rotundifolia": [5, 8],
  "Aglais urticae": [3, 9], "Vanessa atalanta": [4, 9],
  "Aglais io": [3, 9], "Bombus terrestris": [3, 8],
  "Coccinella septempunctata": [3, 9], "Lucanus cervus": [5, 7],
  "Somateria mollissima": [0, 3], "Haliaeetus albicilla": [0, 11],
  "Cervus elaphus": [8, 10], "Phocoena phocoena": [0, 11],
};

/* Plausible sighting times for nocturnals */
const NOCTURNAL = new Set(["Meles meles", "Strix aluco", "Erinaceus europaeus", "Lutra lutra", "Neovison vison"]);

/* sighting counter */
const COUNTS = {
  default: 3,                                  // most species: 3 sightings
  "Parus major": 6, "Turdus merula": 6, "Anas platyrhynchos": 5,
  "Capreolus capreolus": 5, "Cyanistes caeruleus": 5, "Taraxacum officinale": 5,
  "Erinaceus europaeus": 2, "Vulpes vulpes": 2, "Arion vulgaris": 4,
  "Haliaeetus albicilla": 1, "Lutra lutra": 1, "Lucanus cervus": 1,
  "Drosera rotundifolia": 1, "Dactylorhiza majalis": 1, "Halichoerus grypus": 1,
  "Phocoena phocoena": 2, "Strix aluco": 2, "Alcedo atthis": 2,
};

/* sighting RNG, re-runnable */
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const random = mulberry32(2026);

const pick = (arr) => arr[Math.floor(random() * arr.length)];
const jitter = () => (random() - 0.5) * 0.006;   // ca. 350m

function observedDate(binomial) {
  const [from, to] = SEASON[binomial] ?? SEASON.default;
  const month = from + Math.floor(random() * (to - from + 1));
  const day = 1 + Math.floor(random() * 28);
  const hour = NOCTURNAL.has(binomial)
    ? 20 + Math.floor(random() * 4)          // hard coded 20–23
    : 7 + Math.floor(random() * 11);         // here 07–17
  const minute = Math.floor(random() * 60);
  return new Date(Date.UTC(2026, month, day, hour, minute)).toISOString();
}

async function main() {
  const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
  const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error("Missing SUPABASE_URL or keys in environment.");
    process.exitCode = 1;
    return;
  }
  const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

  /* loading encyclopedia data */
  const { data: encyclopedia, error: encError } = await supabase
    .from("encyclopedia").select("id, name, binomial");
  if (encError) { console.error("Could not load encyclopedia:", encError.message); process.exitCode = 1; return; }

  const byBinomial = new Map(encyclopedia.map((row) => [row.binomial, row]));

  /* sighting rows */
  const rows = [];
  const problems = [];

  for (const [binomial, spots] of Object.entries(HABITATS)) {
    const species = byBinomial.get(binomial);
    if (!species) { problems.push(`"${binomial}" has no encyclopedia row.`); continue; }

    const count = COUNTS[binomial] ?? COUNTS.default;
    for (let i = 0; i < count; i++) {
      const spot = spots[i % spots.length];               // spreading sightings
      const lat = spot.lat + jitter();
      const lng = spot.lng + jitter();

      rows.push({
        user_id: DEMO_USER_ID,
        encyclopedia_id: species.id,
        title: `${species.name} ved ${spot.name}`,
        description: null,
        image_path: species.image_path,                    
        location: `POINT(${lng.toFixed(6)} ${lat.toFixed(6)})`,
        observed_at: observedDate(binomial),
      });
    }
  }

  if (problems.length) {
    console.error(`Seed data invalid, aborting:\n  - ${problems.join("\n  - ")}`);
    process.exitCode = 1;
    return;
  }

  /* *Idempotency* - clear the demo user's sightings, then insert. */
  const { error: delError } = await supabase
    .from("sightings").delete().eq("user_id", DEMO_USER_ID);
  if (delError) { console.error("Could not clear old demo sightings:", delError.message); process.exitCode = 1; return; }

  const { error: insertError } = await supabase.from("sightings").insert(rows);
  if (insertError) { console.error("Seeding failed:", insertError.message); process.exitCode = 1; return; }

  console.log(`✓ Seeded ${rows.length} sightings for ${byBinomial.size} referenced species.`);
}

main();