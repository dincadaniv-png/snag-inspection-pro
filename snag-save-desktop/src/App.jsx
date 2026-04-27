import { useEffect, useMemo, useRef, useState } from "react";
import { jsPDF } from "jspdf";
import "./App.css";

const STORAGE_KEY = "nhqb_multi_project_PRO_191_v1";

const INTERNAL_SECTIONS = [
  {
    "title": "Walls and Ceilings",
    "items": [
      "Plastering and dry lining - joints not visible, reasonably uniform, free from shrinkage, popped screws, imperfections, visibly flat and plumb. Jointing tape fully covered.",
      "Walls and ceilings - minor imperfections and textural differences may be present, especially around lights and other fittings; acceptable within tolerance.",
      "Finishes - paint evenly applied and free from runs or prominent brush marks. No paint splashes visible on switches, sockets, etc."
    ]
  },
  {
    "title": "Floors",
    "items": [
      "Floors flat and free from excessive noise/creaks when walking on them. Floor patterns and joints reasonably square with the walls.",
      "Tiled/timber/laminate finishes square to walls, except by design, with consistent spacing.",
      "Carpets free from defects, fault lines, ripples, lumps and bumps, neatly fitted with door threshold bars where required."
    ]
  },
  {
    "title": "Loft",
    "items": [
      "Loft hatch operating freely, undamaged, securely fixed.",
      "Loft ladder, if fitted, stable and properly fixed.",
      "Loft felt even and free from damage. Overlapped and fixed around junctions and valleys.",
      "Loft ducting complete runs fixed at both ends, free from excessive loops and folds.",
      "Loft insulation evenly laid.",
      "Loft cables and wires properly secured.",
      "Loft timbers evenly spaced and securely fixed, undamaged and free from cracks, twisting or distortion with visible bracing."
    ]
  },
  {
    "title": "Windows and Glazing",
    "items": [
      "Handles, stays and catches operate and are fitted square. Windows open/close without fouling.",
      "Windows and glazing undamaged and with a consistent, even finish.",
      "Glazing free from obtrusive or bunched bubbles, particles, blisters and other optical defects when viewed at minimum 2m and not in direct sunlight.",
      "Window reveals square with even heads and sills.",
      "Frames undistorted and plumb.",
      "Seal around perimeter complete.",
      "Keys present."
    ]
  },
  {
    "title": "Joinery",
    "items": [
      "Skirting has uniform finish with consistent gap to floors, maximum 5mm. Joints present continuous surface, allowing for normal shrinkage.",
      "Stairs strings have consistent fit and finish, free from protrusions. Quadrant, if fitted, secure and consistent.",
      "Stairs treads and risers even and securely fixed with no movement or excessive noise/creaks, free from nails.",
      "Newels and handrails have minimum 25mm between handrail and wall, secure and reasonably plumb, smooth finish without unusual projections."
    ]
  },
  {
    "title": "Doors",
    "items": [
      "Locks, handles, door furniture and catches operating, undamaged and fitted square. Doors open/close without fouling.",
      "Doors undamaged and with consistent, even finish. Reveals square with even heads and sills. Frames undistorted and plumb. Suitable seal around perimeter. Draft excluders fitted as required and keys present.",
      "Any fire doors within the property inspected in accordance with BSEN16034.",
      "Fire door gaps around head and sides between 2–4mm, and gaps at base no more than 4mm.",
      "Fire door self-closing mechanism fitted where applicable.",
      "Fire door kite-marked ironmongery and hinges fitted in accordance with BSEN1935.",
      "Fire door intumescent strips inspected and secured without damage.",
      "Fire door ID plate present on the header of the door."
    ]
  },
  {
    "title": "Fitted Joinery",
    "items": [
      "Cupboards securely fixed, visually aligned and level with uniform gaps which allow for floor covering. Open/close without fouling.",
      "Cupboards - locks, handles, door furniture and catches operating, undamaged and fitted square. Matching finish and free from obvious abrasions and scratches when viewed from 0.5m. Shelves fitted and secure where applicable.",
      "Wardrobes securely fixed, visually aligned and level with uniform gaps which allow for floor covering. Open/close without fouling.",
      "Wardrobes - locks, handles, door furniture and catches operating, undamaged and fitted square. Matching finish and free from obvious abrasions and scratches when viewed from 0.5m. Shelves fitted and secure where applicable.",
      "Drawers securely fixed, visually aligned and level with uniform gaps. Open/close without fouling and soft close where applicable.",
      "Drawers - locks, handles and drawer furniture operating, undamaged and fitted square.",
      "Drawers - matching finish and free from obvious abrasions and scratches when viewed from 0.5m. Dividers/liners fitted and secure where applicable.",
      "Plinths securely fixed, visually aligned and level with uniform gaps.",
      "Plinths - matching finish and free from obvious abrasions and scratches when viewed from 0.5m. Illuminations working where applicable.",
      "Kitchen fittings securely fixed, visually aligned and level with uniform gaps which allow for floor covering where applicable. Open/close without fouling.",
      "Kitchen fittings - locks, handles, door furniture and catches operating, undamaged and fitted square. Matching finish and free from obvious abrasions and scratches when viewed from 0.5m. Shelves fitted, secure and operating where articulated.",
      "Kitchen fittings - drawer dividers/liners fitted and secure where applicable.",
      "Kitchen fittings - illuminations working where applicable."
    ]
  },
  {
    "title": "Tiles",
    "items": [
      "Tiles complete and free from cracks and scratches. Joints consistent, straight and in alignment unless by design. Joints and patterns square to walls, floors and ceilings unless by design. Grout lines well filled with no voids. Mastic sealant to wet areas neat, tidy and consistent."
    ]
  },
  {
    "title": "Sanitary Ware - Baths",
    "items": [
      "Bath fittings securely fixed with pipes hidden and free from obvious damage, except by design.",
      "Bath checked for normal operation, adequate water flow, hot and cold operation the right way round, free from unusual noise.",
      "Bath visibly aligned and level/plumb.",
      "Bath wet junctions, where accessible by design, have complete seals and consistent, compact, neat and tidy finish. All wet joints visibly free from leaks.",
      "Over-bath shower screens clean and securely fixed with neat silicone sealant in place.",
      "Bath filled to overflow, free from movement and unusual noises.",
      "Bath drainage effective and free from gurgling or back-up.",
      "Bath fittings free from obvious abrasions, scratches and chips.",
      "Bath plugs and chains operating correctly."
    ]
  },
  {
    "title": "Sanitary Ware - Shower Trays / Cubicles / Wet Rooms",
    "items": [
      "Shower trays free from obvious abrasions, scratches and chips.",
      "Shower trays securely fixed with neat silicone sealant in place.",
      "Shower run to check overflow, free from movement and unusual noises.",
      "Shower tray drainage effective and free from gurgling or back-up.",
      "Cubicles/wet rooms - screens clean and securely fixed with neat silicone sealant in place.",
      "Cubicles/wet rooms - drainage effective and free from gurgling or back-up.",
      "Cubicles/wet rooms - fittings free from conspicuous abrasions, scratches and chips."
    ]
  },
  {
    "title": "Sanitary Ware - Basins",
    "items": [
      "Basins - fittings securely fixed with pipes hidden and free from obvious damage, except by design.",
      "Basins checked for normal operation, adequate water flow, hot and cold operation the right way round. Note any pipe noise.",
      "Basins visibly aligned, level and plumb.",
      "Basins wet junctions, where accessible by design, have complete seals and a consistent, compact, neat and tidy finish. All wet joints visibly free from leaks.",
      "Basins filled to overflow, free from movement and unusual noises.",
      "Basins drainage effective and free from gurgling or back-up.",
      "Basins fittings free from obvious abrasions, scratches and chips.",
      "Basins plugs and chains operating correctly."
    ]
  },
  {
    "title": "Sanitary Ware - Taps and Controls",
    "items": [
      "Taps and controls securely fixed with pipes hidden and free from obvious damage, except by design.",
      "Taps and controls checked for normal operation, adequate water flow, hot and cold operation the right way round. Note any pipe noise.",
      "Taps and controls visibly aligned.",
      "Taps and controls wet junctions, where accessible by design, have complete seals and consistent, compact, neat and tidy finish. All wet joints visibly free from leaks.",
      "Taps and controls securely fixed with neat seals in place.",
      "Taps and controls fittings free from conspicuous abrasions, scratches and chips.",
      "Taps and controls plugs and chains operating correctly where applicable."
    ]
  },
  {
    "title": "Sanitary Ware - Pedestals / Toilets / Other Bathroom Items",
    "items": [
      "Pedestals securely fixed with pipes hidden and free from obvious damage.",
      "Pedestals visibly aligned, level and plumb.",
      "Pedestals neat seals/sealant in place.",
      "Pedestals fittings free from conspicuous abrasions, scratches and chips.",
      "Toilets and seats securely fixed with pipes hidden and free from obvious damage.",
      "Toilets and seats visibly aligned, level and plumb.",
      "Toilets and seats neat seals/sealant in place.",
      "Toilets and seats fittings free from conspicuous abrasions, scratches and chips.",
      "Toilet seat securely fitted with functioning soft close where appropriate.",
      "Shaving points securely fixed and free from obvious abrasions, scratches and chips.",
      "Shaving points visibly aligned, level and square.",
      "Shaving points neat seals/sealant in place.",
      "Shaving points evidence of power supply.",
      "Towel rail wet junctions, where accessible by design, have complete seals, a consistent, compact, neat and tidy finish, and are free from obvious damage. All wet joints visibly free from leaks.",
      "Towel rail securely fixed and free from obvious abrasions, scratches and chips.",
      "Towel rail visibly aligned, level and square.",
      "Finished decorations behind towel rail."
    ]
  },
  {
    "title": "Services",
    "items": [
      "Lighting - bulbs present and working. Lamps and switches flush, securely fixed, clean and level unless by design.",
      "Sockets - level and flush with the wall, and all sockets tested with a plug tester.",
      "Wiring neat and secure where visible.",
      "Consumer unit level, clean and labelled with blanks in place and no obvious gaps.",
      "Consumer unit safety stickers and next test due date stickers fitted.",
      "Ventilation system operating when the light is switched on and ensuring it is switched on at the spur. Grilles flush and secure.",
      "Heating operating and free from undue noise.",
      "Boiler working, casing undamaged, pipework tidy and concealed, free from unusual noise, flue sealed and labelled with signature confirmation of correct installation.",
      "Air source heat pump, where included in the sale, has been installed. The unit is external and the controls are internal.",
      "Air source heat pump installed on a flat, solid surface outside the home.",
      "Air source heat pump access available for maintenance and airflow around the unit.",
      "Radiators operational, undamaged, level, finished decorations behind and free from leaks.",
      "Hot water tank free from leaks, installer signed the label, and it is working.",
      "Hot water tank isolation valve present and working.",
      "Cold water tank free from leaks, lid present and insulation present.",
      "Smoke/heat/CO detectors present, power light on, check operation.",
      "Security alarm present where specified; operation to be shown at home demonstration.",
      "Doorbell present where specified, check operation."
    ]
  },
  {
    "title": "Appliances",
    "items": [
      "Hob/cooker - check operation. Isolation switches correctly labelled where applicable.",
      "Fridge/freezer - check operation. Isolation switches correctly labelled where applicable.",
      "Dishwasher - check operation and drains correctly. Isolation switches correctly labelled where applicable.",
      "Washing machine - check operation, travel bar removed and drains are correct. Isolation switches correctly labelled where applicable.",
      "Other appliance(s) - check operation and list details in comments."
    ]
  }
];

const ROOM_BY_ROOM = [
  "Porch",
  "Hallway",
  "Living room",
  "Dining room",
  "Study",
  "Kitchen",
  "Utility",
  "WC",
  "Main bedroom",
  "Bedroom 2",
  "Bedroom 3",
  "Bedroom 4",
  "Bedroom 5",
  "Ensuite 1",
  "Ensuite 2",
  "Bathroom 1",
  "Bathroom 2",
  "Airing cupboard"
];

const EXTERIOR_SECTIONS = [
  {
    "title": "General",
    "items": [
      "Health and safety - no open excavations, potholes, discarded materials or trip hazards within the home and surrounding area.",
      "Scaffolding removed from home.",
      "Roads and footpaths - base layer installed minimum. Street lighting, where specified, in place. No trip hazards.",
      "Tidiness - external areas tidy, free from debris and cleared of surplus building materials, though some minor finishing works may still be ongoing.",
      "Bricks and mortar - consistent in texture, finish, colour and excessive colour banding. Free from chips and marks greater than 15mm in diameter except by design. Plumb, straight on plan and in section. Bed joints straight horizontally and vertically except by design.",
      "Render - consistent texture, finish and colour, flat and free from crazing. Maximum 0.2mm width cracking permitted.",
      "Cladding consistent in finish and colour.",
      "Tile hanging consistent in finish and colour.",
      "Expansion joints filled, tidy and clean, full height.",
      "Weeps consistently installed, clean.",
      "Airbricks correctly installed, clean and undamaged.",
      "DPC level. Minimum 150mm above finished ground level where visible and applicable.",
      "Flashing properly sealed and tidy finish."
    ]
  },
  {
    "title": "Chimneys",
    "items": [
      "Chimneys - bricks and mortar consistent in texture, finish, colour and excessive colour banding. Free from chips and marks greater than 15mm except by design. Plumb, straight on plan and in section. Bed joints straight horizontally and vertically except by design.",
      "Chimneys - render consistent texture, finish and colour, flat and free from crazing.",
      "Chimneys - posts/terminals straight and secure.",
      "Chimneys - flashings properly sealed and tidy finish."
    ]
  },
  {
    "title": "Roof",
    "items": [
      "Roof tiles/ridges uniform in texture, finish and colour and free from excessive colour banding except by design. Free from cracked or slipped tiles/slates.",
      "Flat roof smooth and uniform in colour, texture and finish. Joints sealed.",
      "Leadwork properly sealed and tidy finish."
    ]
  },
  {
    "title": "Joinery",
    "items": [
      "Facias, soffits and bargeboards uniform in texture, finish, colour and excessive colour banding except by design and in place with clips."
    ]
  },
  {
    "title": "Gutters",
    "items": [
      "Gutters securely fixed and free from kinks, dips, gaps and leaks. Note leaks cannot be checked in dry weather.",
      "Downpipes securely fixed and free from damage, kinks, dips, gaps and leaks. Note leaks cannot be checked in dry weather.",
      "Butts securely fixed and free from kinks, dips, gaps and leaks. Note leaks cannot be checked in dry weather."
    ]
  },
  {
    "title": "Balconies / Porches / Conservatories",
    "items": [
      "Balconies, where applicable - clean. Railings securely fitted and with consistent finish.",
      "Porches - correctly tied/sealed to main walls. Doors and windows operating, lockable and scratch free with ironmongery intact. Assess as for other internal and external elements.",
      "Conservatories - correctly tied/sealed to main walls. Doors and windows operating, lockable and scratch free with ironmongery intact. Assess as for other internal and external elements."
    ]
  },
  {
    "title": "Garages",
    "items": [
      "Garage walls consistent in texture, finish, colour and excessive colour banding. Free from chips and marks greater than 15mm in diameter except by design. Plumb and straight on plan and in section. Bed joints straight horizontally and vertically except by design.",
      "Garage floors reasonably level, except by design.",
      "Garage roofs uniform in texture, finish and colour, except by design.",
      "Garage doors operating, lockable, dent and scratch free with ironmongery/security chain intact. Frame secure and undamaged. Prevents rain penetration at base. Threshold seal on personnel doors.",
      "Garage windows undamaged and with consistent, even finish. Reveals square with even heads and sills. Frames undistorted and plumb. Suitable seal around perimeter. Sill end caps present. Stone sills free from chips, abrasions and stains.",
      "Garage services, where applicable - light fittings, switches and sockets clean, level and in working order. Any conduit level and clean. Exposed cables clipped and level, giving tidy finish."
    ]
  },
  {
    "title": "Surfaces / Drains / Vents",
    "items": [
      "Paths and driveways reasonably level and stable, except by design. Complete, even surface finish for texture and colour, except by design. Appropriate drainage away from property.",
      "Edgings and kerbs free from trip hazards. Securely fixed and level according to design.",
      "Lawns/landscaping free from dead areas and visible flooding. Free from rubbish and debris.",
      "Steps - rises even and as design.",
      "Inspection chambers level, fixings in place, free from mortar or other surface coating debris. Lift and inspect internally for spoil and damage, flush water through.",
      "Extractors securely fixed, tidy and sealed.",
      "Flues securely fixed, tidy and sealed."
    ]
  },
  {
    "title": "Exterior Windows and Doors",
    "items": [
      "Exterior windows undamaged and with consistent, even finish. Reveals square with even heads and sills. Frames undistorted and plumb. Suitable seal around perimeter. Sill end caps present. Stone sills free from chips, abrasions and stains.",
      "Exterior doors - door furniture operating and fitted square. Opens/closes without fouling. Undamaged and with consistent, even finish. Reveals square with even heads and sills. Frames undistorted and plumb. Suitable seal around perimeter. Keys present."
    ]
  },
  {
    "title": "Exterior Services / Stores / Boundaries / Other",
    "items": [
      "Exterior taps securely fixed, operating and with acceptable flow.",
      "Exterior lights - bulbs present and working. Lamps and switches flush, securely fixed, clean and level unless by design.",
      "Meter boxes securely fixed, level, clean, pipework sealed at entry points.",
      "Pipes securely fixed.",
      "Sheds consistent and even finish. Doors and windows open/close without fouling. Roof coverings complete and with consistent finish free from holes and leaks.",
      "Greenhouses consistent and even finish. Doors and windows open/close without fouling. Roof coverings complete and with consistent finish free from holes and leaks.",
      "Bin stores consistent and even finish. Doors and windows open/close without fouling. Roof coverings complete and with consistent finish free from holes and leaks.",
      "Bike stores consistent and even finish. Doors and windows open/close without fouling. Roof coverings complete and with consistent finish free from holes and leaks.",
      "Fences consistent and even finish, free from damage, with timbers treated where applicable.",
      "Boundary walls consistent and even finish, free from damage.",
      "Gates consistent and even finish, free from damage, with timbers treated where applicable. Gates square and aligned, open and close freely. Hinges, catches and locks operate smoothly.",
      "Air source heat pumps, where included within the sale, check that they have been installed. Unit external, controls internal.",
      "Air source heat pump unit installed on a flat, solid surface outside the home.",
      "Air source heat pump access available for maintenance and airflow around the unit.",
      "Solar PV panels, where included within the sale, check they have been installed."
    ]
  }
];

function createChecklistItems(sections, prefix) {
  let counter = 1;
  return sections.flatMap((section) =>
    section.items.map((label) => ({
      id: `${prefix}-${counter++}`,
      section: section.title,
      label,
      status: "",
      comments: "",
      photos: [],
    }))
  );
}

function createRoomItems() {
  return ROOM_BY_ROOM.map((room, index) => ({
    id: `room-${index + 1}`,
    room,
    status: "",
    comments: "",
    photos: [],
  }));
}

function createNewProject(projectNumber = 1) {
  const now = new Date();
  const id = `project-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    savedAt: now.toISOString(),
    companyName: "SNAG & SAVE LTD",
    projectName: `Inspection Project ${projectNumber}`,
    inspectorName: "",
    inspectorAssociation: "",
    inspectorContact: "",
    clientName: "",
    developerName: "",
    plotNumber: "",
    inspectionDate: "",
    propertyAddress: "",
    propertyDescription: "",
    roomLocationNotes: "",
    inspectionLimitations: "",
    otherNotes: "",
    coverPhoto: "",
    headerLogo: "",
    footerLogoLeft: "",
    footerLogoRight: "",
    pdfBackground: true,
    inspectorSignature: "",
    clientSignature: "",
    internalItems: createChecklistItems(INTERNAL_SECTIONS, "int"),
    roomItems: createRoomItems(),
    exteriorItems: createChecklistItems(EXTERIOR_SECTIONS, "ext"),
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const first = createNewProject(1);
      return { projects: [first], currentProjectId: first.id };
    }

    const parsed = JSON.parse(raw);
    if (!parsed?.projects?.length) {
      const first = createNewProject(1);
      return { projects: [first], currentProjectId: first.id };
    }

    return parsed;
  } catch {
    const first = createNewProject(1);
    return { projects: [first], currentProjectId: first.id };
  }
}

function SignaturePad({ title, value, onChange }) {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ratio = window.devicePixelRatio || 1;
    const width = wrapper.clientWidth || 500;
    const height = 180;

    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    if (value) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, width, height);
      img.src = value;
    }
  }, [value]);

  const getPoint = (event) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    if (event.touches?.[0]) {
      return {
        x: event.touches[0].clientX - rect.left,
        y: event.touches[0].clientY - rect.top,
      };
    }

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const startDrawing = (event) => {
    drawingRef.current = true;
    lastPointRef.current = getPoint(event);
  };

  const draw = (event) => {
    if (!drawingRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const point = getPoint(event);

    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();

    lastPointRef.current = point;
  };

  const stopDrawing = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    onChange(canvasRef.current.toDataURL("image/png"));
  };

  return (
    <div className="signature-card">
      <div className="signature-title">{title}</div>
      <div ref={wrapperRef} className="signature-canvas-wrap">
        <canvas
          ref={canvasRef}
          className="signature-canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>
      <div className="signature-actions">
        <button type="button" onClick={() => onChange("")}>
          Clear
        </button>
      </div>
    </div>
  );
}

function ScoreCard({ title, score }) {
  return (
    <div className="score-card">
      <div className="score-card-title">{title}</div>
      <div className="score-line">YES: {score.yesCount}</div>
      <div className="score-line">NO: {score.noCount}</div>
      <div className="score-line">
        Answered: {score.answered}/{score.total}
      </div>
      <div className="score-pill">{score.percent}% compliance</div>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", full = false }) {
  return (
    <div className={`field ${full ? "full-span" : ""}`}>
      <label>{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function TextAreaField({ label, value, onChange, placeholder }) {
  return (
    <div className="field full-span">
      <label>{label}</label>
      <textarea
        className="long-text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

function LogoUploadField({ label, onChange }) {
  return (
    <div className="field">
      <label>{label}</label>
      <input type="file" accept="image/*" onChange={(e) => onChange(e.target.files)} />
    </div>
  );
}

function LogoPreview({ title, src, large = false }) {
  return (
    <div className={`logo-preview-card ${large ? "large" : ""}`}>
      <div className="logo-preview-title">{title}</div>
      {src ? (
        <img src={src} alt={title} className="logo-preview-image" />
      ) : (
        <div className="logo-preview-empty">No image selected</div>
      )}
    </div>
  );
}

function ChecklistCard({
  item,
  title,
  collection,
  updateItem,
  addPhotos,
  removePhoto,
  showSection,
}) {
  return (
    <div className="check-card">
      {showSection && item.section && <div className="small-tag">{item.section}</div>}

      <div className="check-title">{title}</div>

      <div className="standard-line">
        <span className="standard-label">STANDARD MET:</span>

        <button
          className={`yn-btn ${item.status === "yes" ? "active yes" : ""}`}
          onClick={() => updateItem(collection, item.id, { status: "yes" })}
          type="button"
        >
          YES
        </button>

        <button
          className={`yn-btn ${item.status === "no" ? "active no" : ""}`}
          onClick={() => updateItem(collection, item.id, { status: "no" })}
          type="button"
        >
          NO
        </button>
      </div>

      <div className="status-line">
        Selected: <strong>{item.status ? item.status.toUpperCase() : "-"}</strong>
      </div>

      <label className="field-label">Comments / actions required</label>
      <textarea
        className="comment-box"
        value={item.comments}
        onChange={(e) => updateItem(collection, item.id, { comments: e.target.value })}
        placeholder="Write the details of the defect / action required here."
      />

      <label className="field-label">Photos (multiple allowed)</label>
      <input
        className="file-input"
        type="file"
        multiple
        accept="image/*"
        onChange={(e) => addPhotos(collection, item.id, e.target.files)}
      />

      {item.photos.length > 0 && (
        <div className="photo-grid">
          {item.photos.map((photo) => (
            <div key={photo.id} className="photo-card">
              <img src={photo.dataUrl} alt={photo.name} />
              <div className="photo-name">{photo.name}</div>
              <button type="button" onClick={() => removePhoto(collection, item.id, photo.id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ChecklistSection({
  title,
  items,
  collection,
  updateItem,
  addPhotos,
  removePhoto,
}) {
  return (
    <div className="section-block">
      <h3>{title}</h3>
      <div className="checklist-grid">
        {items.map((item) => (
          <ChecklistCard
            key={item.id}
            item={item}
            title={item.label}
            collection={collection}
            updateItem={updateItem}
            addPhotos={addPhotos}
            removePhoto={removePhoto}
            showSection={false}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [store, setStore] = useState(loadStore);
  const [search, setSearch] = useState("");
  const [showBrandingSettings, setShowBrandingSettings] = useState(false);
  const importFileRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [store]);

  const currentProject =
    store.projects.find((p) => p.id === store.currentProjectId) || store.projects[0];

  const updateProject = (patch) => {
    setStore((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === prev.currentProjectId
          ? { ...project, ...patch, savedAt: new Date().toISOString() }
          : project
      ),
    }));
  };

  const updateProjectItem = (collection, id, patch) => {
    setStore((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === prev.currentProjectId
          ? {
              ...project,
              savedAt: new Date().toISOString(),
              [collection]: project[collection].map((item) =>
                item.id === id ? { ...item, ...patch } : item
              ),
            }
          : project
      ),
    }));
  };

  const createProject = () => {
    setStore((prev) => {
      const project = createNewProject(prev.projects.length + 1);
      return {
        projects: [...prev.projects, project],
        currentProjectId: project.id,
      };
    });
    setSearch("");
  };

  const duplicateProject = () => {
    if (!currentProject) return;
    setStore((prev) => {
      const copy = {
        ...structuredClone(currentProject),
        id: `project-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        projectName: `${currentProject.projectName} Copy`,
        savedAt: new Date().toISOString(),
      };
      return {
        projects: [...prev.projects, copy],
        currentProjectId: copy.id,
      };
    });
  };

  const deleteCurrentProject = () => {
    if (!currentProject) return;
    if (store.projects.length === 1) {
      alert("You must keep at least one project.");
      return;
    }

    if (!window.confirm(`Delete project "${currentProject.projectName}"?`)) return;

    setStore((prev) => {
      const remaining = prev.projects.filter((p) => p.id !== prev.currentProjectId);
      return {
        projects: remaining,
        currentProjectId: remaining[0].id,
      };
    });
    setSearch("");
  };

  const resetCurrentProject = () => {
    if (!currentProject) return;
    if (!window.confirm("Reset current project?")) return;

    const fresh = createNewProject(1);
    updateProject({
      companyName: fresh.companyName,
      projectName: currentProject.projectName,
      inspectorName: "",
      inspectorAssociation: "",
      inspectorContact: "",
      clientName: "",
      developerName: "",
      plotNumber: "",
      inspectionDate: "",
      propertyAddress: "",
      propertyDescription: "",
      roomLocationNotes: "",
      inspectionLimitations: "",
      otherNotes: "",
      coverPhoto: "",
      headerLogo: "",
      footerLogoLeft: "",
      footerLogoRight: "",
      pdfBackground: true,
      inspectorSignature: "",
      clientSignature: "",
      internalItems: fresh.internalItems,
      roomItems: fresh.roomItems,
      exteriorItems: fresh.exteriorItems,
    });
  };

  const fileToBase64 = async (file) => {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () =>
        resolve({
          id: `${Date.now()}-${Math.random()}`,
          name: file.name,
          dataUrl: String(reader.result),
        });
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const singleFileToBase64 = async (file) => {
    return await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const setSingleImage = async (field, fileList) => {
    const file = fileList?.[0];
    if (!file) return;
    const base64 = await singleFileToBase64(file);
    updateProject({ [field]: base64 });
  };

  const addPhotos = async (collection, id, fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const photos = [];
    for (const file of files) {
      photos.push(await fileToBase64(file));
    }

    const source = currentProject[collection].find((item) => item.id === id);
    if (!source) return;

    updateProjectItem(collection, id, {
      photos: [...source.photos, ...photos],
    });
  };

  const removePhoto = (collection, id, photoId) => {
    const source = currentProject[collection].find((item) => item.id === id);
    if (!source) return;

    updateProjectItem(collection, id, {
      photos: source.photos.filter((photo) => photo.id !== photoId),
    });
  };

  const exportJsonBackup = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "snag-save-projects-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJsonBackup = async (file) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);

      if (!parsed?.projects?.length) {
        alert("Invalid backup file.");
        return;
      }

      setStore(parsed);
      alert("Backup imported successfully.");
    } catch {
      alert("Could not import backup file.");
    }
  };

  const projectStats = useMemo(() => {
    if (!currentProject) {
      return { yes: 0, no: 0, unanswered: 0, photos: 0, total: 0 };
    }

    const all = [
      ...currentProject.internalItems,
      ...currentProject.roomItems,
      ...currentProject.exteriorItems,
    ];

    return {
      yes: all.filter((x) => x.status === "yes").length,
      no: all.filter((x) => x.status === "no").length,
      unanswered: all.filter((x) => !x.status).length,
      photos: all.reduce((sum, item) => sum + item.photos.length, 0),
      total: all.length,
    };
  }, [currentProject]);

  const getSectionScore = (items) => {
    const answered = items.filter((i) => i.status === "yes" || i.status === "no");
    const yesCount = items.filter((i) => i.status === "yes").length;
    const noCount = items.filter((i) => i.status === "no").length;
    const percent = answered.length ? Math.round((yesCount / answered.length) * 100) : 0;

    return {
      total: items.length,
      yesCount,
      noCount,
      answered: answered.length,
      percent,
    };
  };

  const filterBySearch = (items, fields) => {
    const q = search.trim().toLowerCase();
    if (!q) return items;

    return items.filter((item) =>
      fields.some((field) =>
        String(item[field] || "")
          .toLowerCase()
          .includes(q)
      )
    );
  };

  const internalBySection = INTERNAL_SECTIONS.map((section) => {
    const sectionAllItems = currentProject.internalItems.filter(
      (item) => item.section === section.title
    );

    const items = filterBySearch(sectionAllItems, [
      "label",
      "section",
      "comments",
      "status",
    ]);

    return {
      ...section,
      items,
      score: getSectionScore(sectionAllItems),
    };
  }).filter((section) => section.items.length > 0);

  const exteriorBySection = EXTERIOR_SECTIONS.map((section) => {
    const sectionAllItems = currentProject.exteriorItems.filter(
      (item) => item.section === section.title
    );

    const items = filterBySearch(sectionAllItems, [
      "label",
      "section",
      "comments",
      "status",
    ]);

    return {
      ...section,
      items,
      score: getSectionScore(sectionAllItems),
    };
  }).filter((section) => section.items.length > 0);

  const filteredRooms = filterBySearch(currentProject.roomItems, [
    "room",
    "comments",
    "status",
  ]);

  const roomScore = getSectionScore(currentProject.roomItems);

  const defectSummary = useMemo(() => {
    if (!currentProject) return [];

    const internalDefects = currentProject.internalItems
      .filter((item) => item.status === "no")
      .map((item) => ({
        type: "Internal",
        area: item.section,
        title: item.label,
        comments: item.comments,
        photos: item.photos.length,
      }));

    const roomDefects = currentProject.roomItems
      .filter((item) => item.status === "no")
      .map((item) => ({
        type: "Room",
        area: item.room,
        title: item.room,
        comments: item.comments,
        photos: item.photos.length,
      }));

    const exteriorDefects = currentProject.exteriorItems
      .filter((item) => item.status === "no")
      .map((item) => ({
        type: "Exterior",
        area: item.section,
        title: item.label,
        comments: item.comments,
        photos: item.photos.length,
      }));

    return [...internalDefects, ...roomDefects, ...exteriorDefects];
  }, [currentProject]);

  const exportWord = () => {
    const allItems = [
      ...currentProject.internalItems,
      ...currentProject.roomItems,
      ...currentProject.exteriorItems,
    ];

    const html = `
      <html>
      <head>
        <meta charset="utf-8" />
        <title>${currentProject.projectName}</title>
        <style>
          body { font-family: Arial, sans-serif; color: #111827; }
          h1 { color: #0f172a; }
          h2 { border-bottom: 2px solid #d4af37; padding-bottom: 6px; color: #0f172a; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
          td, th { border: 1px solid #ccc; padding: 8px; vertical-align: top; }
          th { background: #f3f4f6; }
          .no { color: #991b1b; font-weight: bold; }
          .yes { color: #166534; font-weight: bold; }
        </style>
      </head>
      <body>
        <h1>${currentProject.companyName} - Inspection Report</h1>
        <p><strong>Project:</strong> ${currentProject.projectName}</p>
        <p><strong>Property:</strong> ${currentProject.propertyAddress || "-"}</p>
        <p><strong>Plot:</strong> ${currentProject.plotNumber || "-"}</p>
        <p><strong>Client:</strong> ${currentProject.clientName || "-"}</p>
        <p><strong>Developer:</strong> ${currentProject.developerName || "-"}</p>
        <p><strong>Inspector:</strong> ${currentProject.inspectorName || "-"}</p>
        <p><strong>Date:</strong> ${currentProject.inspectionDate || "-"}</p>

        <h2>Defect Summary</h2>
        ${
          defectSummary.length
            ? `<table><tr><th>No.</th><th>Type</th><th>Area</th><th>Item</th><th>Comments</th><th>Photos</th></tr>${defectSummary
                .map(
                  (d, i) =>
                    `<tr><td>${i + 1}</td><td>${d.type}</td><td>${d.area}</td><td>${d.title}</td><td>${d.comments || "-"}</td><td>${d.photos}</td></tr>`
                )
                .join("")}</table>`
            : "<p>No defects marked as NO.</p>"
        }

        <h2>Section Scores</h2>
        <table>
          <tr><th>Section</th><th>YES</th><th>NO</th><th>Answered</th><th>Compliance</th></tr>
          ${internalBySection
            .map(
              (s) =>
                `<tr><td>${s.title}</td><td>${s.score.yesCount}</td><td>${s.score.noCount}</td><td>${s.score.answered}/${s.score.total}</td><td>${s.score.percent}%</td></tr>`
            )
            .join("")}
          <tr><td>Room by room inspection</td><td>${roomScore.yesCount}</td><td>${roomScore.noCount}</td><td>${roomScore.answered}/${roomScore.total}</td><td>${roomScore.percent}%</td></tr>
          ${exteriorBySection
            .map(
              (s) =>
                `<tr><td>${s.title}</td><td>${s.score.yesCount}</td><td>${s.score.noCount}</td><td>${s.score.answered}/${s.score.total}</td><td>${s.score.percent}%</td></tr>`
            )
            .join("")}
        </table>

        <h2>Full Checklist</h2>
        <table>
          <tr><th>Section</th><th>Item</th><th>Standard Met</th><th>Comments</th><th>Photos</th></tr>
          ${allItems
            .map(
              (item) =>
                `<tr><td>${item.section || item.room || "-"}</td><td>${item.label || item.room}</td><td class="${item.status}">${item.status ? item.status.toUpperCase() : "-"}</td><td>${item.comments || "-"}</td><td>${item.photos.length}</td></tr>`
            )
            .join("")}
        </table>

        <h2>Other Notes</h2>
        <p>${currentProject.otherNotes || "-"}</p>
      </body>
      </html>
    `;

    const blob = new Blob(["﻿", html], { type: "application/msword" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(currentProject.projectName || "Inspection_Report")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "_")}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getImageDimensions = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.width, height: img.height });
      img.onerror = () => resolve({ width: 800, height: 600 });
      img.src = src;
    });

  const normalizeImageForPdf = async (dataUrl) => {
    return await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);

        resolve(canvas.toDataURL("image/jpeg", 0.92));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  };

  const addFittedImage = async (doc, dataUrl, x, y, maxW, maxH) => {
    const safeDataUrl = await normalizeImageForPdf(dataUrl);
    const dims = await getImageDimensions(safeDataUrl);
    const ratio = Math.min(maxW / dims.width, maxH / dims.height);
    const w = dims.width * ratio;
    const h = dims.height * ratio;
    doc.addImage(safeDataUrl, "JPEG", x, y, w, h);
    return { w, h };
  };

  const exportPremiumPdf = async () => {
    const doc = new jsPDF("p", "mm", "a4");
    const pageWidth = 210;
    const margin = 12;
    const contentWidth = pageWidth - margin * 2;
    let y = 18;
    let pageNumber = 1;

    const drawHeader = async () => {
      if (currentProject.pdfBackground) {
        doc.setFillColor(15, 23, 42);
        doc.rect(0, 0, pageWidth, 22, "F");
        doc.setFillColor(212, 175, 55);
        doc.rect(0, 0, pageWidth, 5, "F");
      }

      if (currentProject.headerLogo) {
        await addFittedImage(doc, currentProject.headerLogo, 12, 7, 24, 12);
      }

      if (currentProject.pdfBackground) {
        doc.setTextColor(255, 255, 255);
      } else {
        doc.setTextColor(20, 20, 20);
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.text(currentProject.companyName || "SNAG & SAVE LTD", 42, 11);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(currentProject.projectName || "Inspection Report", 42, 17);

      y = 30;
    };

    const drawFooter = async () => {
      const footerY = 282;
      doc.setDrawColor(212, 175, 55);
      doc.setLineWidth(0.4);
      doc.line(12, footerY - 4, 198, footerY - 4);

      if (currentProject.footerLogoLeft) {
        await addFittedImage(doc, currentProject.footerLogoLeft, 12, footerY, 22, 10);
      }

      if (currentProject.footerLogoRight) {
        await addFittedImage(doc, currentProject.footerLogoRight, 176, footerY, 22, 10);
      }

      doc.setTextColor(90, 90, 90);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(
        `${currentProject.companyName || "Company"} | ${currentProject.projectName || "Inspection Report"}`,
        105,
        286,
        { align: "center" }
      );
      doc.text(`Page ${pageNumber}`, 105, 290, { align: "center" });
    };

    const ensureSpace = async (needed) => {
      if (y + needed > 275) {
        await drawFooter();
        doc.addPage();
        pageNumber += 1;
        await drawHeader();
      }
    };

    const writeText = async (text, options = {}) => {
      const { size = 10, bold = false, color = [20, 20, 20], gap = 5 } = options;
      doc.setTextColor(...color);
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);

      const lines = doc.splitTextToSize(String(text || "-"), contentWidth);
      const lineHeight = size * 0.42 + 2;
      const blockHeight = lines.length * lineHeight;

      await ensureSpace(blockHeight + gap);
      doc.text(lines, margin, y);
      y += blockHeight + gap;
    };

    const writeLabelValue = async (label, value) => {
      await writeText(`${label}: ${value || "-"}`, { size: 10, gap: 3 });
    };

    const divider = async () => {
      await ensureSpace(8);
      doc.setDrawColor(220, 220, 220);
      doc.line(margin, y, 198, y);
      y += 5;
    };

    const writeChecklistSection = async (title, items, roomMode = false) => {
      if (!items.length) return;

      await writeText(title, {
        size: 14,
        bold: true,
        color: [15, 23, 42],
        gap: 4,
      });

      for (const item of items) {
        const label = roomMode ? item.room : item.label;
        await writeText(label, { size: 10.5, bold: true, gap: 2 });
        await writeLabelValue("STANDARD MET", item.status ? item.status.toUpperCase() : "-");
        await writeText(`Comments / actions required: ${item.comments || "-"}`, {
          size: 10,
          gap: 3,
        });

        if (item.photos.length > 0) {
          await writeText("Photos:", { size: 10, bold: true, gap: 3 });

          for (let i = 0; i < item.photos.length; i++) {
            await ensureSpace(62);
            const { h } = await addFittedImage(
              doc,
              item.photos[i].dataUrl,
              margin,
              y,
              80,
              55
            );
            y += h + 4;
          }
        }

        await divider();
      }
    };

    const writeDefectSummary = async () => {
      await writeText("Defect summary", {
        size: 16,
        bold: true,
        color: [15, 23, 42],
        gap: 6,
      });

      if (!defectSummary.length) {
        await writeText("No defects marked as NO.", { size: 10, gap: 4 });
        return;
      }

      for (let i = 0; i < defectSummary.length; i++) {
        const defect = defectSummary[i];
        await writeText(`${i + 1}. ${defect.title}`, {
          size: 10.5,
          bold: true,
          gap: 2,
        });
        await writeLabelValue("Type", defect.type);
        await writeLabelValue("Area", defect.area);
        await writeLabelValue("Comments", defect.comments || "-");
        await writeLabelValue("Photo count", String(defect.photos));
        await divider();
      }
    };

    const writeSignaturesPage = async () => {
      await writeText("Signatures", {
        size: 16,
        bold: true,
        color: [15, 23, 42],
        gap: 8,
      });

      await writeLabelValue("Inspector", currentProject.inspectorName || "-");
      if (currentProject.inspectorSignature) {
        await ensureSpace(40);
        await addFittedImage(doc, currentProject.inspectorSignature, 12, y, 70, 25);
        y += 30;
      } else {
        await writeText("Inspector signature: not provided", { size: 10, gap: 5 });
      }

      await divider();

      await writeLabelValue("Client", currentProject.clientName || "-");
      if (currentProject.clientSignature) {
        await ensureSpace(40);
        await addFittedImage(doc, currentProject.clientSignature, 12, y, 70, 25);
        y += 30;
      } else {
        await writeText("Client signature: not provided", { size: 10, gap: 5 });
      }
    };

    if (currentProject.pdfBackground) {
      doc.setFillColor(15, 23, 42);
      doc.rect(0, 0, pageWidth, 297, "F");
      doc.setFillColor(212, 175, 55);
      doc.rect(0, 0, pageWidth, 6, "F");
    }

    if (currentProject.coverPhoto) {
      await addFittedImage(doc, currentProject.coverPhoto, 0, 6, 210, 120);
    }

    doc.setFillColor(255, 255, 255);
    doc.roundedRect(12, 138, 186, 86, 4, 4, "F");

    doc.setTextColor(15, 23, 42);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text(currentProject.projectName || "Inspection Report", 18, 155);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Company: ${currentProject.companyName || "-"}`, 18, 168);
    doc.text(`Property address: ${currentProject.propertyAddress || "-"}`, 18, 176);
    doc.text(`Plot number: ${currentProject.plotNumber || "-"}`, 18, 184);
    doc.text(`Inspection date: ${currentProject.inspectionDate || "-"}`, 18, 192);
    doc.text(`Inspector: ${currentProject.inspectorName || "-"}`, 18, 200);

    await drawFooter();

    doc.addPage();
    pageNumber += 1;
    await drawHeader();

    await writeText("Inspection summary", {
      size: 18,
      bold: true,
      color: [15, 23, 42],
      gap: 6,
    });

    await writeLabelValue("YES", projectStats.yes);
    await writeLabelValue("NO", projectStats.no);
    await writeLabelValue("Unanswered", projectStats.unanswered);
    await writeLabelValue("Photo count", projectStats.photos);
    await writeLabelValue("Total checks", projectStats.total);

    await divider();

    await writeText("Inspector and property information", {
      size: 14,
      bold: true,
      color: [15, 23, 42],
      gap: 4,
    });

    await writeLabelValue("Inspector name", currentProject.inspectorName);
    await writeLabelValue("Professional association", currentProject.inspectorAssociation);
    await writeLabelValue("Inspector contact details", currentProject.inspectorContact);
    await writeLabelValue("Client name", currentProject.clientName);
    await writeLabelValue("Developer", currentProject.developerName);
    await writeLabelValue("Plot number", currentProject.plotNumber);
    await writeLabelValue("Inspection date", currentProject.inspectionDate);
    await writeLabelValue("Property address", currentProject.propertyAddress);
    await writeLabelValue("Property description", currentProject.propertyDescription);
    await writeLabelValue("Room location notes", currentProject.roomLocationNotes);
    await writeLabelValue("Inspection limitations", currentProject.inspectionLimitations);

    await divider();

    await writeText("Other notes", {
      size: 14,
      bold: true,
      color: [15, 23, 42],
      gap: 4,
    });
    await writeText(currentProject.otherNotes || "-", { size: 10, gap: 4 });

    doc.addPage();
    pageNumber += 1;
    await drawHeader();
    await writeDefectSummary();

    doc.addPage();
    pageNumber += 1;
    await drawHeader();
    await writeChecklistSection(
      "Internal requirements",
      internalBySection.flatMap((section) =>
        section.items.map((item, index) => ({
          ...item,
          label: index === 0 ? `${section.title} - ${item.label}` : item.label,
        }))
      )
    );

    doc.addPage();
    pageNumber += 1;
    await drawHeader();
    await writeChecklistSection("Room by room inspection", filteredRooms, true);

    doc.addPage();
    pageNumber += 1;
    await drawHeader();
    await writeChecklistSection(
      "Exterior requirements",
      exteriorBySection.flatMap((section) =>
        section.items.map((item, index) => ({
          ...item,
          label: index === 0 ? `${section.title} - ${item.label}` : item.label,
        }))
      )
    );

    doc.addPage();
    pageNumber += 1;
    await drawHeader();
    await writeSignaturesPage();

    await drawFooter();

    const fileName = `${(currentProject.projectName || "NHQB-Inspection")
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "_")}.pdf`;

    doc.save(fileName);
  };

  if (!currentProject) return null;

  return (
    <div className="app-shell">
      <input
        ref={importFileRef}
        type="file"
        accept=".json,application/json"
        style={{ display: "none" }}
        onChange={(e) => importJsonBackup(e.target.files?.[0])}
      />

      <div className="hero">
        <div className="hero-topline" />
        <div className="hero-content">
          <div>
            <div className="eyebrow">NHQB HOUSE CHECKLIST</div>
            <h1>{currentProject.projectName}</h1>
            <p>
              Digital inspection checklist with multiple projects, signatures, defect summary, PDF and Word export.
            </p>
          </div>

          <div className="hero-actions">
            <button onClick={createProject}>New project</button>
            <button onClick={duplicateProject}>Duplicate</button>
            <button onClick={deleteCurrentProject}>Delete</button>
            <button onClick={exportJsonBackup}>Backup JSON</button>
            <button onClick={() => importFileRef.current?.click()}>Import JSON</button>
            <button onClick={exportWord}>Export Word</button>
            <button onClick={exportPremiumPdf} className="primary">
              Export Premium PDF
            </button>
          </div>
        </div>
      </div>

      <section className="card">
        <h2>Projects</h2>
        <div className="form-grid">
          <div className="field">
            <label>Select project</label>
            <select
              value={store.currentProjectId}
              onChange={(e) =>
                setStore((prev) => ({
                  ...prev,
                  currentProjectId: e.target.value,
                }))
              }
            >
              {store.projects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.projectName}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Project name</label>
            <input
              value={currentProject.projectName}
              onChange={(e) => updateProject({ projectName: e.target.value })}
            />
          </div>

          <div className="field">
            <label>Last saved</label>
            <input
              value={
                currentProject.savedAt
                  ? new Date(currentProject.savedAt).toLocaleString()
                  : "-"
              }
              readOnly
            />
          </div>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard label="YES" value={projectStats.yes} />
        <StatCard label="NO" value={projectStats.no} />
        <StatCard label="Unanswered" value={projectStats.unanswered} />
        <StatCard label="Photos" value={projectStats.photos} />
        <StatCard label="Total checks" value={projectStats.total} />
      </div>

      <section className="card">
        <div className="settings-header">
          <div>
            <h2>Settings</h2>
            <p className="helper-text">
              Cover photo, logos and PDF options are stored per project.
            </p>
          </div>
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowBrandingSettings((prev) => !prev)}
          >
            {showBrandingSettings ? "Hide settings" : "Show settings"}
          </button>
        </div>

        {showBrandingSettings && (
          <>
            <div className="form-grid">
              <LogoUploadField
                label="Cover photo (PDF cover)"
                onChange={(files) => setSingleImage("coverPhoto", files)}
              />
              <LogoUploadField
                label="Header logo (PDF)"
                onChange={(files) => setSingleImage("headerLogo", files)}
              />
              <LogoUploadField
                label="Footer logo left (PDF)"
                onChange={(files) => setSingleImage("footerLogoLeft", files)}
              />
              <LogoUploadField
                label="Footer logo right (PDF)"
                onChange={(files) => setSingleImage("footerLogoRight", files)}
              />
              <div className="field">
                <label>PDF background</label>
                <select
                  value={currentProject.pdfBackground ? "on" : "off"}
                  onChange={(e) =>
                    updateProject({ pdfBackground: e.target.value === "on" })
                  }
                >
                  <option value="on">ON (premium)</option>
                  <option value="off">OFF (clean white)</option>
                </select>
              </div>
            </div>

            <div className="logo-preview-row">
              <LogoPreview title="Cover photo" src={currentProject.coverPhoto} large />
              <LogoPreview title="Header logo" src={currentProject.headerLogo} />
              <LogoPreview title="Footer left" src={currentProject.footerLogoLeft} />
              <LogoPreview title="Footer right" src={currentProject.footerLogoRight} />
            </div>
          </>
        )}
      </section>

      <section className="card">
        <h2>Inspection details</h2>
        <div className="form-grid">
          <Field label="Company name" value={currentProject.companyName} onChange={(v) => updateProject({ companyName: v })} />
          <Field label="Inspector name" value={currentProject.inspectorName} onChange={(v) => updateProject({ inspectorName: v })} />
          <Field label="Professional association" value={currentProject.inspectorAssociation} onChange={(v) => updateProject({ inspectorAssociation: v })} />
          <Field label="Inspector contact details" value={currentProject.inspectorContact} onChange={(v) => updateProject({ inspectorContact: v })} />
          <Field label="Client name" value={currentProject.clientName} onChange={(v) => updateProject({ clientName: v })} />
          <Field label="Developer" value={currentProject.developerName} onChange={(v) => updateProject({ developerName: v })} />
          <Field label="Plot number" value={currentProject.plotNumber} onChange={(v) => updateProject({ plotNumber: v })} />
          <Field type="date" label="Inspection date" value={currentProject.inspectionDate} onChange={(v) => updateProject({ inspectionDate: v })} />
          <Field label="Property address" value={currentProject.propertyAddress} onChange={(v) => updateProject({ propertyAddress: v })} full />
          <TextAreaField label="Property description" value={currentProject.propertyDescription} onChange={(v) => updateProject({ propertyDescription: v })} placeholder="Describe the property being inspected." />
          <TextAreaField label="Room location notes" value={currentProject.roomLocationNotes} onChange={(v) => updateProject({ roomLocationNotes: v })} placeholder="Explain where each room mentioned is located." />
          <TextAreaField label="Inspection limitations" value={currentProject.inspectionLimitations} onChange={(v) => updateProject({ inspectionLimitations: v })} placeholder="Record any limitations." />
        </div>
      </section>

      <section className="card">
        <h2>Section scores</h2>
        <div className="score-grid">
          {internalBySection.map((section) => (
            <ScoreCard key={`score-int-${section.title}`} title={section.title} score={section.score} />
          ))}
          <ScoreCard title="Room by room inspection" score={roomScore} />
          {exteriorBySection.map((section) => (
            <ScoreCard key={`score-ext-${section.title}`} title={section.title} score={section.score} />
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Defect summary page</h2>
        {defectSummary.length === 0 ? (
          <div className="empty-state">No defects marked as NO.</div>
        ) : (
          <div className="defect-summary-list">
            {defectSummary.map((defect, index) => (
              <div key={`${defect.type}-${defect.area}-${index}`} className="defect-summary-card">
                <div className="defect-summary-top">
                  <span className="small-tag">{defect.type}</span>
                  <span className="small-tag">{defect.area}</span>
                </div>
                <div className="check-title">{defect.title}</div>
                <div className="status-line">
                  Photos attached: <strong>{defect.photos}</strong>
                </div>
                <div className="comment-box readonly-box">
                  {defect.comments || "No comments added."}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="card">
        <h2>Search all checklist items</h2>
        <div className="section-head">
          <input
            className="search-box"
            placeholder="Search checks, rooms, comments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="card">
        <h2>Internal requirements</h2>
        {internalBySection.map((section) => (
          <ChecklistSection
            key={section.title}
            title={section.title}
            items={section.items}
            collection="internalItems"
            updateItem={updateProjectItem}
            addPhotos={addPhotos}
            removePhoto={removePhoto}
          />
        ))}
      </section>

      <section className="card">
        <h2>Room by room inspection</h2>
        <p className="helper-text">
          Use YES or NO for each room and write the problem details in the comments box.
        </p>

        <div className="room-grid">
          {filteredRooms.map((room) => (
            <ChecklistCard
              key={room.id}
              item={room}
              title={room.room}
              collection="roomItems"
              updateItem={updateProjectItem}
              addPhotos={addPhotos}
              removePhoto={removePhoto}
              showSection={false}
            />
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Exterior requirements</h2>
        {exteriorBySection.map((section) => (
          <ChecklistSection
            key={section.title}
            title={section.title}
            items={section.items}
            collection="exteriorItems"
            updateItem={updateProjectItem}
            addPhotos={addPhotos}
            removePhoto={removePhoto}
          />
        ))}
      </section>

      <section className="card">
        <h2>Signatures</h2>
        <div className="signature-grid">
          <SignaturePad
            title="Inspector signature"
            value={currentProject.inspectorSignature}
            onChange={(value) => updateProject({ inspectorSignature: value })}
          />
          <SignaturePad
            title="Client signature"
            value={currentProject.clientSignature}
            onChange={(value) => updateProject({ clientSignature: value })}
          />
        </div>
      </section>

      <section className="card">
        <h2>Other notes</h2>
        <textarea
          className="notes-box"
          value={currentProject.otherNotes}
          onChange={(e) => updateProject({ otherNotes: e.target.value })}
          placeholder="Additional notes / actions required."
        />
      </section>

      <section className="card">
        <button className="danger-btn" onClick={resetCurrentProject}>
          Reset current project
        </button>
      </section>
    </div>
  );
}
