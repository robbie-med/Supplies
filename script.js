const INVENTORY = [
  {
    "category": "Gloves",
    "name": "SensiCare Surgical Gloves with Aloe Vera",
    "details": "Size 8; synthetic polyisoprene; ref MSG1080; exp 28JUL2024",
    "quantity": "1 box, 25 gloves",
    "location": "Medical Supply Log, Gloves"
  },
  {
    "category": "Gloves",
    "name": "Mölnlycke Biogel Skinsense surgical gloves",
    "details": "Synthetic polychloroprene; chemo-tested; size 8; ref 31480; exp 28AUG2025",
    "quantity": "1 box, 50 pairs",
    "location": "Box 2, Gloves"
  },
  {
    "category": "Gloves",
    "name": "Halyard nitrile exam gloves",
    "details": "Purple, powder-free, sterile; size small; ref 52101; expiration not specified",
    "quantity": "2 boxes, 100 gloves per box",
    "location": "Box 2, Gloves"
  },
  {
    "category": "Gloves",
    "name": "Miscellaneous gloves",
    "details": "Mixed exam and Biogel Skinsense gloves; expiration not specified",
    "quantity": "24 pairs",
    "location": "Box 2, Gloves"
  },
  {
    "category": "Splinting Materials",
    "name": "3M Scotchcast Quick Step Splint",
    "details": "3 in × 15 ft (7.6 cm × 4.5 m); fiberglass splinting material; Ref 740030; expiration not verified",
    "quantity": "1 box",
    "location:" "Garage Inventory, Splinting Materials"
  },
  {
    "category": "Syringes / Caps",
    "name": "PoziFlush 0.9% sodium chloride flush syringes",
    "details": "10 mL; ref 306553; exp 30APR2023",
    "quantity": "3 boxes, 90 syringes total",
    "location": "Medical Supply Log, Saline Flush Syringes"
  },
  {
    "category": "Syringes / Caps",
    "name": "McKesson 3 cc syringes",
    "details": "Luer lock tip; sterile; manufacturer #16-S3C; exp 01DEC2026",
    "quantity": "1 box, 100 syringes",
    "location": "Medical Supply Log, 3cc Syringes"
  },
  {
    "category": "Syringes / Caps",
    "name": "McKesson 5 cc syringes",
    "details": "Luer lock tip; sterile; manufacturer #16-S5C; exp 02DEC2026",
    "quantity": "~50 syringes",
    "location": "Medical Supply Log, 5cc Syringes Loose"
  },
  {
    "category": "Syringes / Caps",
    "name": "McKesson 1 cc tuberculin syringes",
    "details": "Luer slip tip; sterile; manufacturer #16-ST1C; exp 02JUN2026",
    "quantity": "~15 syringes",
    "location": "Medical Supply Log, 1cc Tuberculin Syringes"
  },
  {
    "category": "Syringes / Caps",
    "name": "BD syringe",
    "details": "10 mL; Luer Lock tip; sterile; ref 302995; exp 30APR2025",
    "quantity": "5 syringes",
    "location": "Box 2, Syringes"
  },
  {
    "category": "Syringes / Caps",
    "name": "Monoject 60 mL syringe",
    "details": "Catheter tip; sterile; ref 1186000444; no expiration listed",
    "quantity": "1 syringe",
    "location": "Box 3, Syringes"
  },
  {
    "category": "Syringes / Caps",
    "name": "BD Ultra-Fine insulin syringes with needle",
    "details": "1 cc, ≤100 units; 29G x 0.5 in; ref 328278; no expiration listed",
    "quantity": "90 syringes, 9 packs of 10",
    "location": "Box 3, Syringes"
  },
  {
    "category": "Syringes / Caps",
    "name": "B. Braun Multiad Luer-Lok syringe caps",
    "details": "Ref 418012; exp 31JUL2025",
    "quantity": "1 pack, 10 caps",
    "location": "Medical Supply Log, Syringe Caps"
  },
  {
    "category": "Needles",
    "name": "BD SafetyGlide injection needles",
    "details": "27G x 5/8 in; ref 305921; exp 31MAR2023",
    "quantity": "1 box, 50 needles",
    "location": "Medical Supply Log, 27G Safety Glide Needles"
  },
  {
    "category": "Needles",
    "name": "BD SafetyGlide injection needles",
    "details": "18G x 1.5 in; ref 305918; exp 31JAN2025",
    "quantity": "1 box, 50 needles",
    "location": "Medical Supply Log, 18G Safety Glide Needles"
  },
  {
    "category": "Needles",
    "name": "TKMD safety needles",
    "details": "25G x 1.5 in; ref TKSN-006; exp 04FEB2026",
    "quantity": "~20 needles",
    "location": "Medical Supply Log, 25G Safety Needles"
  },
  {
    "category": "Needles",
    "name": "Safety hypodermic needles with safety cap",
    "details": "25G x 1 in; exp 16JAN2026",
    "quantity": "Not specified",
    "location": "Medical Supply Log, 25G Safety Needles Unbranded"
  },
  {
    "category": "Needles",
    "name": "BD PrecisionGlide needles",
    "details": "25G x 1.5 in; expiration not specified",
    "quantity": "~30 needles",
    "location": "Medical Supply Log, Mixed Precision / Safety Needles"
  },
  {
    "category": "Needles",
    "name": "BD PrecisionGlide needles",
    "details": "16G x 1.5 in; expiration not specified",
    "quantity": "~30 needles",
    "location": "Medical Supply Log, Mixed Precision / Safety Needles"
  },
  {
    "category": "Needles",
    "name": "BD SafetyGlide needle",
    "details": "21G x 1.5 in; expiration not specified",
    "quantity": "~30 needles",
    "location": "Medical Supply Log, Mixed Precision / Safety Needles"
  },
  {
    "category": "Needles",
    "name": "Monoject hypodermic safety needles",
    "details": "30G x 0.5 in; exp 15FEB2025",
    "quantity": "5 boxes, 500 needles total",
    "location": "Box 2, Needles"
  },
  {
    "category": "Needles",
    "name": "BD Eclipse injection needles",
    "details": "25G x 1.5 in; safety; luer lock only; ref 3057667; exp 31MAR2025",
    "quantity": "1 box, 100 needles",
    "location": "Box 2, Needles"
  },
  {
    "category": "Needles",
    "name": "BD Eclipse injection needles",
    "details": "25G x 1.5 in; safety; luer lock only; ref 305767; exp 31MAR2025",
    "quantity": "23 needles",
    "location": "Box 2, Needles"
  },
  {
    "category": "Needles",
    "name": "BD Eclipse injection needles",
    "details": "27G x 0.5 in; safety; ref 305758; exp 30APR2025",
    "quantity": "1 open box, 100 needles",
    "location": "Box 2, Needles"
  },
  {
    "category": "Needles",
    "name": "Prevent 5G safety hypodermic needles",
    "details": "23G x 1 in; ref 192-231S; exp 30APR2025",
    "quantity": "13 needles",
    "location": "Box 2, Needles"
  },
  {
    "category": "Needles",
    "name": "Prevent 5G safety hypodermic needles",
    "details": "18G x 1.5 in; ref 192-N181051S; exp 31MAY2025",
    "quantity": "25 needles",
    "location": "Box 2, Needles"
  },
  {
    "category": "Needles",
    "name": "McKesson Safety Hypodermic Needles GlideLine",
    "details": "23G x 1 in; 1 per pack; 50 per box; exp 30APR2025",
    "quantity": "1.5 boxes, 75 needles",
    "location": "Box 3, Needles"
  },
  {
    "category": "Needles",
    "name": "Covidien Monoject hypodermic safety needles",
    "details": "30G x 0.5 in; ref 1183005; 100 per box; exp 15FEB2025",
    "quantity": "3 boxes, 300 needles",
    "location": "Box 3, Needles"
  },
  {
    "category": "Drapes / Protective Supplies",
    "name": "3M Steri-Drape with adhesive aperture",
    "details": "40 cm x 40 cm / 15 x 15 in; ref 1020; exp 13NOV2025",
    "quantity": "3 boxes, 30 drapes total",
    "location": "Medical Supply Log, Sterile Drapes"
  },
  {
    "category": "Drapes / Protective Supplies",
    "name": "Halyard utility drapes with tape",
    "details": "2 per pack; ref 89731; exp 21JUN2024",
    "quantity": "5 packs, 10 drapes total",
    "location": "Medical Supply Log, Utility Drapes"
  },
  {
    "category": "Drapes / Protective Supplies",
    "name": "White tissue drapes",
    "details": "Paper; loose; expiration not listed",
    "quantity": ">100 drapes",
    "location": "Garage Inventory, Drapes"
  },
  {
    "category": "Drapes / Protective Supplies",
    "name": "Plasbak blue protective towels",
    "details": "3-ply tissue/polyback; 13.5 x 18 in; Little Rapids / Graham Medical; refs H4431810, 1260120063",
    "quantity": "500 towels",
    "location": "Garage Inventory, Protective Towels"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "DisposaDerm skin biopsy punch",
    "details": "3 mm; ref DD-3MM; exp 05DEC2022",
    "quantity": "1 box",
    "location": "Medical Supply Log, Biopsy Punch"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Bovie dermal tip electrode, sharp tip",
    "details": "Ref A805; exp 01NOV2022",
    "quantity": "1 box, 50 electrodes",
    "location": "Medical Supply Log, Electrosurgical Tips"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Sterile polyester-tipped applicators",
    "details": "Sterile; expiration not specified",
    "quantity": "21 applicators",
    "location": "Medical Supply Log, Applicators"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Cotton-tipped applicators",
    "details": "6 in; various brands; expiration not specified",
    "quantity": "4 applicators",
    "location": "Medical Supply Log, Applicators"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "SeromaCath wound drainage system",
    "details": "Greer Medical; catalog #1002",
    "quantity": "1 unit",
    "location": "Medical Supply Log, Wound Drainage System"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "McKesson Premium Skin Staple Remover Kit",
    "details": "Manufacturer #241; includes staple remover, gauze, alcohol prep pad, PVP prep pad; exp 28MAY2026",
    "quantity": "4 kits",
    "location": "Box 3, Minor Procedure Kits"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "McKesson Suture Removal Kit",
    "details": "Manufacturer #240P; includes Littauer scissors, metal thumb forceps, gauze; no expiration listed",
    "quantity": "5 kits",
    "location": "Box 3, Minor Procedure Kits"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Curity abdominal pads",
    "details": "5 x 9 in; ref 9190A; exp 01FEB2025",
    "quantity": "18 pads",
    "location": "Box 2, Dressings / Wound Care"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "McKesson Xeroform dressing sheets",
    "details": "Non-adherent sterile; 5 x 9 in; ref 2201; exp 18MAY2024",
    "quantity": "1 box, 50 sheets",
    "location": "Box 2, Dressings / Wound Care"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Covidien Telfa non-adherent pads",
    "details": "3 x 6 in; ref 1169; exp 01MAY2025",
    "quantity": "~40 pads",
    "location": "Box 2, Dressings / Wound Care"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Curity all-purpose sponges",
    "details": "2 x 2 in; non-woven; 4-ply; sterile; ref 8042; exp 31JUL2025",
    "quantity": "2 boxes",
    "location": "Box 2, Dressings / Wound Care"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Medline povidone-iodine swab sticks",
    "details": "10% povidone iodine; ref MDS093901; exp JUL2025",
    "quantity": "4 sticks",
    "location": "Box 2, Skin Prep / Antiseptic"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "Steri-Strip benzoin tincture",
    "details": "Ref C15443M; sterile; exp APR2025 uncertain",
    "quantity": "2 units",
    "location": "Box 2, Skin Prep / Antiseptic"
  },
  {
    "category": "Minor Procedure / Wound Care",
    "name": "PDI adhesive tape remover pads",
    "details": "1.2 x 2.6 in; ref B16400; expiration not specified",
    "quantity": "1 box, 100 pads",
    "location": "Box 2, Adhesive / Removal"
  },
  {
    "category": "Sutures",
    "name": "Ethicon Prolene sutures",
    "details": "5-0 Prolene PC-3; 16 mm 3/8C conventional cutting; multi-pass needle; 18 in / 45 cm; ref 8635G; exp 30SEP2022",
    "quantity": "1 pack, 12 sutures",
    "location": "Medical Supply Log, Sutures Prolene"
  },
  {
    "category": "Sutures",
    "name": "Ethicon Monocryl sutures",
    "details": "4-0 Monocryl; undyed monofilament; PS-1 24 mm 3/8C reverse cutting; ref Y68H; exp 30APR2024",
    "quantity": "20 sutures",
    "location": "Medical Supply Log, Sutures Monocryl"
  },
  {
    "category": "Sutures",
    "name": "Various expired sutures",
    "details": "3-0 Ethilon FS-1; 4-0 Monocryl PS-1; 3-0 Vicryl PS-2 coated; 5-0 Prolene PC-3; 3-0 Prolene PS-2; 4-0 Monocryl PC-3",
    "quantity": "Not specified",
    "location": "Medical Supply Log, Sutures Mixed Expired"
  },
  {
    "category": "Airway / ENT",
    "name": "MADgic laryngo-tracheal mucosal atomization devices",
    "details": "Teleflex; model MAD600IPN048838; exp 15FEB2024",
    "quantity": "7 devices",
    "location": "Garage Inventory, Airway / Procedural Devices"
  },
  {
    "category": "Airway / ENT",
    "name": "Rüsch sterile slick stylet",
    "details": "Endotracheal stylet; 6 Fr small; ref 500; exp 28OCT2025",
    "quantity": "1 stylet",
    "location": "Garage Inventory, Airway / Procedural Devices"
  },
  {
    "category": "Airway / ENT",
    "name": "Shiley nasopharyngeal airway",
    "details": "28 Fr; ref 8888247031; exp 29JUL2025",
    "quantity": "1 airway",
    "location": "Garage Inventory, Airway / Procedural Devices"
  },
  {
    "category": "Airway / ENT",
    "name": "Shiley nasopharyngeal airway",
    "details": "32 Fr; ref 8888247056; exp 29JUL2025",
    "quantity": "1 airway",
    "location": "Garage Inventory, Airway / Procedural Devices"
  },
  {
    "category": "Airway / ENT",
    "name": "Summit Medical Rhino Rocket",
    "details": "Wide Line Small; sterile; ref 11W-W0300-08AS; exp 08MAR2025",
    "quantity": "4 devices",
    "location": "Box 3, ENT Supplies"
  },
  {
    "category": "Airway / ENT",
    "name": "Welch Allyn CleanSpec disposable otoscope specula",
    "details": "Adult 4 mm; item 52434; compatible models 20000, 25020, 24020, 21110; no expiration listed",
    "quantity": "~1000, opened bag",
    "location": "Box 3, ENT Supplies"
  },
  {
    "category": "Vascular / IV / Catheter",
    "name": "Quest Medical Q2 multi-port extension set",
    "details": "10 inch; IV fluid administration; needle-free; manifold capable; ref 9520; expiration not listed",
    "quantity": "1 set",
    "location": "Garage Inventory, Vascular / IV Supplies"
  },
  {
    "category": "Vascular / IV / Catheter",
    "name": "Arrow radial artery catheterization set",
    "details": "20G x 1 3/4 in catheter over 22G introducer needle; 0.018 in wire guide; exp 31MAR2025",
    "quantity": "1 set",
    "location": "Garage Inventory, Vascular / IV Supplies"
  },
  {
    "category": "Vascular / IV / Catheter",
    "name": "Smiths Medical ProtectIV Plus safety IV catheter",
    "details": "20G x 1 in; radiopaque; ref 3067; exp 03JUN2024",
    "quantity": "1 catheter",
    "location": "Box 2, IV / Catheter"
  },
  {
    "category": "Vascular / IV / Catheter",
    "name": "Medline Pediatric Speci-Cath Kit",
    "details": "8 Fr, 9 in vinyl catheter; ref DYND10815; exp 28JUN2025; includes catheter, tube, sheath, gloves, PVP swabs, lubricant, drape",
    "quantity": "12 kits",
    "location": "Box 3, Urologic Supplies"
  },
  {
    "category": "Anesthesia / Epidural",
    "name": "B. Braun Perifix Tuohy epidural needle",
    "details": "17G x 6 in; ref 332192; exp 30SEP2025",
    "quantity": "1 needle",
    "location": "Garage Inventory, Anesthesia / Epidural Supplies"
  },
  {
    "category": "Anesthesia / Epidural",
    "name": "B. Braun Tuohy epidural needle",
    "details": "18G x 6 in; ref 332160; exp 31MAY2024",
    "quantity": "1 needle",
    "location": "Garage Inventory, Anesthesia / Epidural Supplies"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "Disposable isolation gowns",
    "details": "Yellow; cotton or cotton/polyester mix; packs of 10; expiration not listed",
    "quantity": "100 gowns",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "Unbranded blue isolation gowns",
    "details": "Paper-like; approx. L-XL; expiration not listed",
    "quantity": "100 gowns",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "McKesson isolation gowns, XL",
    "details": "Manufacturer #KZ220B120002; exp 31MAY2023",
    "quantity": "20 gowns, 2 bags of 10",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "McKesson isolation gowns, XL case",
    "details": "Manufacturer #KZ220B120002; exp 31MAY2023",
    "quantity": "100 gowns, 1 case",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "McKesson isolation gowns, L case",
    "details": "Manufacturer #KZ220B120002; unopened case; exp 31MAY2023",
    "quantity": "100 gowns, 1 case",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "BioDefense disposable isolation gowns",
    "details": "White; PP non-woven fabric; expiration not listed",
    "quantity": "30 gowns, 3 bags of 10",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "SMS isolation gowns",
    "details": "Elastic cuff; ultrasonic; 23G; Cypress Medical Products LLC; exp 19MAY2022",
    "quantity": "100 gowns, unopened case",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "Kimberly-Clark SpunCare cover gowns",
    "details": "Yellow; SMS 23 GSM; elastic cuff; size large; ref IG004; exp 14MAY2022",
    "quantity": "60 gowns, 6 bags of 10",
    "location": "Garage Inventory, Isolation Gowns"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "Kleenguard A35 coveralls",
    "details": "Liquid and particle protection; size XL / 55; ref 38927; expiration not listed",
    "quantity": "59 total, box + unopened bag + partial bag",
    "location": "Garage Inventory, Protective Apparel"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "Unbranded white coveralls",
    "details": "Kleenguard, from opened case; expiration not listed",
    "quantity": "~25-40 coveralls",
    "location": "Garage Inventory, Protective Apparel"
  },
  {
    "category": "Gowns / Protective Apparel",
    "name": "Kimberly-Clark / Halyard extra traction shoe covers",
    "details": "Universal size; blue; ref 69252; expiration not listed",
    "quantity": "200 boxed + ~30 loose",
    "location": "Garage Inventory, Shoe Covers"
  }
];

const REQUEST_EMAIL = "talk@robbiemed.org";
const REQUEST_PHONE = "6033221480";

const catalog = document.getElementById("catalog");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const itemCount = document.getElementById("itemCount");
const selectionSummary = document.getElementById("selectionSummary");
const emailButton = document.getElementById("emailButton");
const smsButton = document.getElementById("smsButton");
const copyButton = document.getElementById("copyButton");
const clearSelection = document.getElementById("clearSelection");

const selectedIds = new Set();

const withIds = INVENTORY.map((item, index) => ({
  ...item,
  id: `item-${index}`,
  expired: /exp\s(?:date\s)?(?:0?[1-9]|[12][0-9]|3[01])?[A-Z]{3}20(?:22|23|24|25)|expired/i.test(item.details)
}));

function initCategories() {
  const categories = [...new Set(withIds.map(item => item.category))].sort();
  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  }
}

function normalize(text) {
  return String(text || "").toLowerCase();
}

function getFilteredItems() {
  const query = normalize(searchInput.value);
  const category = categoryFilter.value;

  return withIds.filter(item => {
    const haystack = normalize(`${item.category} ${item.name} ${item.details} ${item.quantity} ${item.location}`);
    const matchesQuery = !query || haystack.includes(query);
    const matchesCategory = category === "All" || item.category === category;
    return matchesQuery && matchesCategory;
  });
}

function groupByCategory(items) {
  return items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});
}

function render() {
  const filtered = getFilteredItems();
  catalog.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = "No items match the current search.";
    catalog.appendChild(empty);
    updateActions();
    return;
  }

  const grouped = groupByCategory(filtered);
  for (const [category, items] of Object.entries(grouped)) {
    const block = document.createElement("section");
    block.className = "category-block";

    const title = document.createElement("h2");
    title.className = "category-title";
    title.textContent = category;
    block.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "grid";

    for (const item of items) {
      const card = document.createElement("article");
      card.className = selectedIds.has(item.id) ? "card selected" : "card";

      const top = document.createElement("label");
      top.className = "card-top";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = selectedIds.has(item.id);
      checkbox.addEventListener("change", () => {
        checkbox.checked ? selectedIds.add(item.id) : selectedIds.delete(item.id);
        updateActions();
        render();
      });

      const heading = document.createElement("h3");
      heading.textContent = item.name;

      top.appendChild(checkbox);
      top.appendChild(heading);

      const meta = document.createElement("div");
      meta.className = "meta";
      meta.innerHTML = `
        <div><strong>Quantity:</strong> ${escapeHtml(item.quantity)}</div>
        <div><strong>Details:</strong> ${escapeHtml(item.details)}</div>
        <div><strong>Location:</strong> ${escapeHtml(item.location)}</div>
      `;

      const pills = document.createElement("div");
      pills.className = "pill-row";

      const locationPill = document.createElement("span");
      locationPill.className = "pill";
      locationPill.textContent = item.location.split(",")[0];
      pills.appendChild(locationPill);

      if (item.expired) {
        const warning = document.createElement("span");
        warning.className = "pill warning";
        warning.textContent = "verify expiration";
        pills.appendChild(warning);
      }

      card.appendChild(top);
      card.appendChild(meta);
      card.appendChild(pills);
      grid.appendChild(card);
    }

    block.appendChild(grid);
    catalog.appendChild(block);
  }

  updateActions();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getSelectedItems() {
  return withIds.filter(item => selectedIds.has(item.id));
}

function buildRequestText() {
  const items = getSelectedItems();
  if (!items.length) return "";

  const lines = [
    "Medical supply request:",
    "",
    ...items.map((item, index) =>
      `${index + 1}. ${item.name}\n   Quantity: ${item.quantity}\n   Details: ${item.details}\n   Location: ${item.location}`
    ),
    "",
    "Please let me know what is available."
  ];

  return lines.join("\n");
}

function updateActions() {
  const items = getSelectedItems();
  itemCount.textContent = String(items.length);

  if (!items.length) {
    selectionSummary.textContent = "No items selected.";
    emailButton.href = "#";
    smsButton.href = "#";
    emailButton.classList.add("disabled");
    smsButton.classList.add("disabled");
    emailButton.setAttribute("aria-disabled", "true");
    smsButton.setAttribute("aria-disabled", "true");
    return;
  }

  selectionSummary.textContent = `${items.length} item${items.length === 1 ? "" : "s"} selected.`;
  const body = buildRequestText();
  const subject = `Medical supply request - ${items.length} item${items.length === 1 ? "" : "s"}`;

  emailButton.href = `mailto:${REQUEST_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  smsButton.href = `sms:${REQUEST_PHONE}?&body=${encodeURIComponent(body)}`;

  emailButton.classList.remove("disabled");
  smsButton.classList.remove("disabled");
  emailButton.setAttribute("aria-disabled", "false");
  smsButton.setAttribute("aria-disabled", "false");
}

copyButton.addEventListener("click", async () => {
  const text = buildRequestText();
  if (!text) {
    copyButton.textContent = "Select items first";
    setTimeout(() => copyButton.textContent = "Copy request", 1200);
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Copied";
  } catch (error) {
    copyButton.textContent = "Copy failed";
  }

  setTimeout(() => copyButton.textContent = "Copy request", 1200);
});

clearSelection.addEventListener("click", () => {
  selectedIds.clear();
  render();
});

searchInput.addEventListener("input", render);
categoryFilter.addEventListener("change", render);

initCategories();
render();
