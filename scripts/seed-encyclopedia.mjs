import { createClient } from "@supabase/supabase-js";

/* ── Reference data ────────────────────────────────────────────────
   `binomial` is the natural key: Latin names are stable and unique,
   unlike Danish names which can collide across regions. */

const SPECIES = [
  // ── Mammals ──
  { name: "Egern", binomial: "Sciurus vulgaris", description: "Rødbrun træekorn med hvid bug og busket hale, almindelig i Risskov skov og byparker.", image_path: "species/egern.jpg", type: "pattedyr" },
  { name: "Pindsvin", binomial: "Erinaceus europaeus", description: "Nataktiv insektæder med pigge, ofte set i haver om sommeren; spiser snegle.", image_path: "species/pindsvin.jpg", type: "pattedyr"  },
  { name: "Ræv", binomial: "Vulpes vulpes", description: "Tilpasningsdygtigt rovdyr, trives både i skov og i byens udkant ved Årslev Engsø.", image_path: "species/raev.jpg", type: "pattedyr"  },
  { name: "Grævling", binomial: "Meles meles", description: "Kraftigt bygget, nataktivt rovdyr i grupper; graver tunneler i skovbrynet.", image_path: "species/graevling.jpg", type: "pattedyr"  },
  { name: "Rådyr", binomial: "Capreolus capreolus", description: "Lille, elegant hjort, meget almindelig i marker og skovkanter i hele Østjylland.", image_path: "species/raadyr.jpg", type: "pattedyr"  },
  { name: "Dådyr", binomial: "Dama dama", description: "Sprækket pels om sommeren; udbredt i dyreparker og løse indhegninger nær Aarhus.", image_path: "species/daadyr.jpg", type: "pattedyr"  },
  { name: "Kronhjort", binomial: "Cervus elaphus", description: "Danmarks største hjort; imponerende brunst i Mols Bjerge i september–oktober.", image_path: "species/kronhjort.jpg", type: "pattedyr"  },
  { name: "Hare", binomial: "Lepus europaeus", description: "Langbenet markhare med lange ører; ses typisk om morgenen på åbne marker.", image_path: "species/hare.jpg", type: "pattedyr"  },
  { name: "Spættet sæl", binomial: "Phoca vitulina", description: "Lille, plettet sæl; hviler ofte på sten og sandbarer i Aarhus Bugt.", image_path: "species/spaettet-sael.jpg", type: "pattedyr"  },
  { name: "Gråsæl", binomial: "Halichoerus grypus", description: "Større sæl med lang, næsepisk snude; mere sjælden end spættet sæl i området.", image_path: "species/graasael.jpg", type: "pattedyr" },
  { name: "Marsvin", binomial: "Phocoena phocoena", description: "Lille tandhval; ses ofte som korte, trillende rygfinner i Aarhus Bugt.", image_path: "species/marsvin.jpg", type: "pattedyr"  },
  { name: "Mink", binomial: "Neovison vison", description: "Mørk, halv-uddørt? nej — undtagen ved vandløb; en uønsket invasiv art.", image_path: "species/mink.jpg", type: "pattedyr"  },
  { name: "Vandrotte", binomial: "Arvicola amphibius", description: "Stor, rund mus med små ører ved bredder; sjældnere end mosegrisen.", image_path: "species/vandrotte.jpg", type: "pattedyr"  },
  { name: "Odder", binomial: "Lutra lutra", description: "Sjælden og sky fisker ved vandløb; tegn på rent vand i Gudenåsystemet.", image_path: "species/odder.jpg", type: "pattedyr"  },

  // ── Birds ──
  { name: "Musvit", binomial: "Parus major", description: "Gulbrystet havefugl med sort stribe, yngler gerne i kasser og haver overalt.", image_path: "species/musvit.jpg", type:"fugle" },
  { name: "Blåmejse", binomial: "Cyanistes caeruleus", description: "Lille, livlig fugl i blåt og gult, kommer gerne til fedtblokke om vinteren.", image_path: "species/blaamejse.jpg", type:"fugle" },
  { name: "Rødhals", binomial: "Erithacus rubecula", description: "Orangebryst og nysgerrig; følger gerne gravende mennesker i skoven.", image_path: "species/roedhals.jpg", type:"fugle" },
  { name: "Solsort", binomial: "Turdus merula", description: "Sort han og brun hun, kendt for klar, fløjtende sang tidligt om foråret.", image_path: "species/solsort.jpg", type:"fugle" },
  { name: "Sangdrossel", binomial: "Turdus philomelos", description: "Brun fugl med plettet bryst; smækker snegle mod sten for at åbne dem.", image_path: "species/sangdrossel.jpg", type:"fugle" },
  { name: "Gråspurv", binomial: "Passer domesticus", description: "Sjenert byfugl i gråt og brunt, yngler i kolonier under tegl og i haver.", image_path: "species/graaspurv.jpg", type:"fugle" },
  { name: "Bogfinke", binomial: "Fringilla coelebs", description: "Almindelig skovfugl; hannens kaskadesang er forårets baggrundstone.", image_path: "species/bogfinke.jpg", type:"fugle" },
  { name: "Grønirisk", binomial: "Chloris chloris", description: "Kraftig finke med gul vingeflade; kaldet lyder som en ringende tremul.", image_path: "species/groenirisk.jpg", type:"fugle" },
  { name: "Stillits", binomial: "Carduelis carduelis", description: "Rødt ansigt og gule vingesæder, tiltrækkes af tidsler og kantplanter.", image_path: "species/stillits.jpg", type:"fugle" },
  { name: "Gråand", binomial: "Anas platyrhynchos", description: "Den almindelige and ved søer, Årslev Engsø og i havnebassinerne.", image_path: "species/graand.jpg", type:"fugle" },
  { name: "Knopsvane", binomial: "Cygnus olor", description: "Hvid, kraftfuld svane med orange næb; yngler i kystlaguner og søer.", image_path: "species/knopsvane.jpg", type:"fugle" },
  { name: "Ederfugl", binomial: "Somateria mollissima", description: "Stor havand i sort-hvidt; store flokke i vinterhalvåret på Aarhus Bugt.", image_path: "species/ederfugl.jpg", type:"fugle" },
  { name: "Skarv", binomial: "Phalacrocorax carbo", description: "Sort fiskejæger med hvid kindplet, tørrer vingerne op ad pæle i havnen.", image_path: "species/skarv.jpg", type:"fugle" },
  { name: "Fiskehejre", binomial: "Ardea cinerea", description: "Høj, grå fugl der står bøjet ved bredder og venter på fisk.", image_path: "species/fiskehejre.jpg", type:"fugle" },
  { name: "Musvåge", binomial: "Buteo buteo", description: "Stor, bredvinget rovfugl der svæver over marker og vejkanter.", image_path: "species/musvaage.jpg", type:"fugle"},
  { name: "Tårnfalk", binomial: "Falco tinnunculus", description: "Lille rovfugl der kan stå stille i luften over tidslekrættet.", image_path: "species/taarnfalk.jpg", type:"fugle" },
  { name: "Havørn", binomial: "Haliaeetus albicilla", description: "Danmarks største rovfugl med hvid hale; genindvandret, ses ved kysten og Gudenåen.", image_path: "species/havørn.jpg", type:"fugle" },
  { name: "Isfugl", binomial: "Alcedo atthis", description: "Turkisblå, rustrød fugl der dykker efter småfisk langs klare vandløb.", image_path: "species/isfugl.jpg", type:"fugle" },
  { name: "Natugle", binomial: "Strix aluco", description: "Brun skovugle med mørke øjne; den klassiske \"hu-huu\" i sommernatten.", image_path: "species/natugle.jpg", type:"fugle" },
  { name: "Stor flagspætte", binomial: "Dendrocopos major", description: "Sort-hvid spætte med rød undergump; trommer mod døde grene om foråret.", image_path: "species/stor-flagspaette.jpg", type:"fugle" },

  // ── Flora ──
  { name: "Hvid anemone", binomial: "Anemone nemorosa", description: "Hvid forårsblomst der tæpper skovbunden i Risskov, før bøgen springer ud.", image_path: "species/hvid-anemone.jpg", type:"planter" },
  { name: "Ramsløg", binomial: "Allium ursinum", description: "Fugtig skovbund med brede løgblade og stærk hvidløgslugt; spiselig om foråret.", image_path: "species/ramsloeg.jpg", type:"planter" },
  { name: "Vandranunkel", binomial: "Ranunculus aquatilis", description: "Hvide blomster der flyder på roligt vand i åer og grøfter.", image_path: "species/vandranunkel.jpg", type:"planter" },
  { name: "Kornblomst", binomial: "Centaurea cyanus", description: "Azurblå kornmarkblomst; historisk ukrudt, nu sjælden i vild tilstand.", image_path: "species/kornblomst.jpg", type:"planter" },
  { name: "Kornvalmue", binomial: "Papaver rhoeas", description: "Klar rød blomst på let jord og vejkanter, blomstrer i tidlig sommer.", image_path: "species/kornvalmue.jpg", type:"planter" },
  { name: "Mælkebøtte", binomial: "Taraxacum officinale", description: "Gul blomst og fyldige frøskærme, vigtig føde for tidlige bier.", image_path: "species/maelkeboette.jpg", type:"planter" },
  { name: "Brandnælde", binomial: "Urtica dioica", description: "Brændende flerårig urt i næringsrig jord; fødeplan for nældesommerfugle.", image_path: "species/brandnaelde.jpg", type:"planter" },
  { name: "Slåen", binomial: "Prunus spinosa", description: "Tornet busk med blåblomster før løv om foråret og sure, blå frugter til efteråret.", image_path: "species/slaaen.jpg", type:"planter" },
  { name: "Hyld", binomial: "Sambucus nigra", description: "Busk med flade, hvide skærme i juni og mørke bær i august.", image_path: "species/hyld.jpg", type:"planter" },
  { name: "Hundrose", binomial: "Rosa canina", description: "Klonende vildrose med lyserøde blomster og røde hyben om efteråret.", image_path: "species/hund-rose.jpg", type:"planter" },
  { name: "Hedelyng", binomial: "Calluna vulgaris", description: "Lavt, lyserødt-blomstrende krat på heder, blomstrer august–september (Mols).", image_path: "species/hedelyng.jpg", type:"planter" },
  { name: "Blåbær", binomial: "Vaccinium myrtillus", description: "Lav busk med lyserøde klokkeblomster og sorte bær i lysåbne skove.", image_path: "species/blaaabaer.jpg", type:"planter" },
  { name: "Tørst", binomial: "Frangula alnus", description: "Fugtig-skovbusk hvis bær skifter fra grønt over rødt til sort.", image_path: "species/toerst.jpg", type:"planter" },
  { name: "Tagrør", binomial: "Phragmites australis", description: "Højt siv ved bredder; yngleplads for rørdrum og rørsanger.", image_path: "species/tagroer.jpg", type:"planter" },
  { name: "Ålegræs", binomial: "Zostera marina", description: "Undervandsgræs på sandbund i Aarhus Bugt; føde for ederfugl og levested for fiskeyngel.", image_path: "species/aalgraes.jpg", type:"planter" },
  { name: "Blæretang", binomial: "Fucus vesiculosus", description: "Brun tang med opblæste luftblærer, synlig ved lavvande på stenende kyst.", image_path: "species/blaeretang.jpg", type:"planter" },
  { name: "Maj-gøgeurt", binomial: "Dactylorhiza majalis", description: "Orkidé med lillablå blomster i fugtige enge; fredet og sjælden.", image_path: "species/maj-goegeurt.jpg", type:"planter" },
  { name: "Rundbladet soldug", binomial: "Drosera rotundifolia", description: "Kødædende plante med klæbrige, runde blade i højmoser; sjælden og fredet.", image_path: "species/soldug.jpg", type:"planter" },
  { name: "Rød svingel", binomial: "Festuca rubra", description: "Fine, mørke græstøfter i heder og enge, blomstrer i juni–juli.", image_path: "species/roed-svingel.jpg", type:"planter" },

  // ── Insects & others ──
  { name: "Nældesommerfugl", binomial: "Aglais urticae", description: "Orange sommerfugl med blå kantpletter; larven lever på brændenælder.", image_path: "species/naeldesommerfugl.jpg", type:"insekter og andre" },
  { name: "Admiral", binomial: "Vanessa atalanta", description: "Mørkbrun med røde bånd, tiltrækkes af overmodne frugter om sensommeren.", image_path: "species/admiral.jpg", type:"insekter og andre" },
  { name: "Dagpåfugleøje", binomial: "Aglais io", description: "Store øjepletter på vingerne; overvintrer i haver og skure.", image_path: "species/dagpaafugleoeje.jpg", type:"insekter og andre" },
  { name: "Mørk jordhumle", binomial: "Bombus terrestris", description: "Kraftigt bygget bestøver med håret krop, yngler i jordhuler.", image_path: "species/jordhumle.jpg", type:"insekter og andre" },
  { name: "Syvprikket mariehøne", binomial: "Coccinella septempunctata", description: "Rød med syv sorte prikker, æder bladlus i mark og have.", image_path: "species/mariehoene.jpg", type:"insekter og andre" },
  { name: "Egbuk", binomial: "Lucanus cervus", description: "Europas største bille; hannen har store \"tænger\". Sjælden, lever i gamle egetræer.", image_path: "species/egbuk.jpg", type:"insekter og andre" },
  { name: "Iberisk skovsnegl", binomial: "Arion vulgaris", description: "Brun, glat snegl der æder alt i haver; invasiv og meget almindelig.", image_path: "species/snegl.jpg", type:"insekter og andre" },
];


const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error("Missing SUPABASE_URL or SUPABASE_ANON_KEY in environment.");
  console.error("Add them to .env (no VITE_ prefix) and run via `npm run seed`.");
  process.exit(1);
}

/* Data sanity before we touch the network — fail fast, fail loudly. */
function validate(entries) {
  const problems = [];
  const seen = new Set();

  entries.forEach((entry, index) => {
    for (const field of ["name", "binomial", "description", "image_path"]) {
      if (typeof entry[field] !== "string" || entry[field].trim() === "") {
        problems.push(`Entry ${index} (${entry.name ?? "unnamed"}): missing/empty "${field}".`);
      }
    }
    if (seen.has(entry.binomial)) {
      problems.push(`Duplicate binomial: ${entry.binomial}.`);
    }
    seen.add(entry.binomial);
  });

  if (problems.length) {
    console.error(`Seed data invalid, aborting:\n  - ${problems.join("\n  - ")}`);
    process.exit(1);
  }
}

async function main() {
  validate(SPECIES);

  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const { error } = await supabase
    .from("encyclopedia")
    .upsert(SPECIES, { onConflict: "binomial" });

  if (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }

  console.log(`✓ Seeded ${SPECIES.length} species into "encyclopedia".`);
}

main();