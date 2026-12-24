"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { getSupabase } from "@/lib/supabase";
import RoomPhotoRedesign from "@/components/RoomPhotoRedesign";

type Space = "Living room" | "Bedroom" | "Kitchen" | "Bathroom" | "Dining room" | "Garden" | "Porch" | "Terrace";
type SavedRoomDesign = { id: string; name: string; space: Space; style: string; wall: string; floor: string; furniture: string; lighting: boolean; accent: string; material: string; roomWidth: number; roomDepth: number; showPlants: boolean; showRug: boolean; showCeiling: boolean; savedAt: string };

const spaces: Space[] = ["Living room", "Bedroom", "Kitchen", "Bathroom", "Dining room", "Garden", "Porch", "Terrace"];
const styles = ["Modern", "Warm minimal", "Contemporary", "Classic", "Luxury"];
const wallColours = [{ name: "Ivory", value: "#e8dfd0" }, { name: "Warm white", value: "#f4f0e8" }, { name: "Sage", value: "#aab7a0" }, { name: "Dusty blue", value: "#9eafbd" }, { name: "Soft beige", value: "#c9b79e" }, { name: "Charcoal", value: "#55545a" }];
const floorColours = [{ name: "Oak", value: "#a77b52" }, { name: "Light stone", value: "#c9c5bb" }, { name: "Walnut", value: "#684a38" }, { name: "Marble", value: "#e4e1da" }, { name: "Outdoor stone", value: "#aaa79d" }];
const furnitureOptions = ["Balanced", "Sofa & lounge", "Bed & side tables", "Kitchen island", "Dining set", "Plants & seating", "Minimal"];
const materialOptions = ["Natural wood", "Polished marble", "Concrete", "Soft fabric"];

function makeBox(parent: THREE.Group, material: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

export default function DesignYourRoomStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [space, setSpace] = useState<Space>("Living room");
  const [style, setStyle] = useState("Warm minimal");
  const [wall, setWall] = useState("#e8dfd0");
  const [floor, setFloor] = useState("#a77b52");
  const [furniture, setFurniture] = useState("Balanced");
  const [saved, setSaved] = useState<SavedRoomDesign[]>([]);
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);
  const [designName, setDesignName] = useState("My Monarch space");
  const [lighting, setLighting] = useState(true);
  const [accent, setAccent] = useState("#a78b70");
  const [material, setMaterial] = useState("Natural wood");
  const [roomWidth, setRoomWidth] = useState(7);
  const [roomDepth, setRoomDepth] = useState(6);
  const [showPlants, setShowPlants] = useState(true);
  const [showRug, setShowRug] = useState(true);
  const [showCeiling, setShowCeiling] = useState(false);
  const [renderBusy, setRenderBusy] = useState(false);
  const [renderResult, setRenderResult] = useState("");
  const [renderMessage, setRenderMessage] = useState("");

  const design = useMemo(() => ({ space, style, wall, floor, furniture, lighting, accent, material, roomWidth, roomDepth, showPlants, showRug, showCeiling }), [space, style, wall, floor, furniture, lighting, accent, material, roomWidth, roomDepth, showPlants, showRug, showCeiling]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("monarch-room-studio-v1");
      if (raw) setSaved(JSON.parse(raw) as SavedRoomDesign[]);
    } catch { setSaved([]); }
  }, []);

  useEffect(() => {
    let active = true;
    const loadAccountDesigns = async () => {
      const supabase = getSupabase();
      if (!supabase) return;
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) return;
      const { data, error } = await supabase.from("home_designs").select("id,name,design,updated_at").eq("user_id", auth.user.id).order("updated_at", { ascending: false }).limit(50);
      if (!active || error || !data) return;
      const remote = data.map((row) => ({ ...(row.design as SavedRoomDesign), id: row.id, name: row.name, savedAt: row.updated_at }));
      setSaved((current) => {
        const merged = [...remote, ...current.filter((local) => !remote.some((item) => item.id === local.id))].slice(0, 50);
        try { localStorage.setItem("monarch-room-studio-v1", JSON.stringify(merged)); } catch { /* browser storage may be unavailable */ }
        return merged;
      });
    };
    void loadAccountDesigns();
    window.addEventListener("monarch-auth-changed", loadAccountDesigns);
    return () => { active = false; window.removeEventListener("monarch-auth-changed", loadAccountDesigns); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    } catch {
      setNotice("Your browser could not start the 3D preview. Try a modern browser with WebGL enabled.");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(space === "Garden" || space === "Porch" || space === "Terrace" ? "#dce5df" : "#eeeae3");
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(7.4, 5.8, 8.8);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 1.1, 0);
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 5;
    controls.maxDistance = 16;

    scene.add(new THREE.HemisphereLight(0xffffff, 0x8c8175, lighting ? 2.1 : 1.1));
    const sun = new THREE.DirectionalLight(0xffffff, lighting ? 2.2 : 0.65);
    sun.position.set(-4, 8, 5);
    sun.castShadow = true;
    scene.add(sun);

    const group = new THREE.Group();
    scene.add(group);
    const wallMat = new THREE.MeshStandardMaterial({ color: wall, roughness: 0.88 });
    const floorMat = new THREE.MeshStandardMaterial({ color: floor, roughness: 0.82 });
    const trimMat = new THREE.MeshStandardMaterial({ color: "#f7f3eb", roughness: 0.7 });
    const materialRoughness = material === "Polished marble" ? 0.22 : material === "Concrete" ? 0.94 : material === "Soft fabric" ? 1 : 0.7;
    const woodMat = new THREE.MeshStandardMaterial({ color: accent || (furniture === "Minimal" ? "#b9b1a5" : style === "Luxury" ? "#654b3d" : "#987252"), roughness: materialRoughness });
    const fabricMat = new THREE.MeshStandardMaterial({ color: furniture === "Plants & seating" ? "#9ca88f" : furniture === "Minimal" ? "#e5e1d8" : style === "Classic" ? "#b9a58b" : "#c7b9a5", roughness: 1 });
    const darkMat = new THREE.MeshStandardMaterial({ color: "#45464a", roughness: 0.65 });
    const greenMat = new THREE.MeshStandardMaterial({ color: "#567b58", roughness: 0.9 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: "#e9e5dc", roughness: 0.45 });

    const outdoor = space === "Garden" || space === "Porch" || space === "Terrace";
    makeBox(group, floorMat, 0, -0.12, 0, 7, 0.24, 6);
    if (!outdoor) {
      makeBox(group, wallMat, 0, 1.7, -3, 7, 3.4, 0.16);
      makeBox(group, wallMat, -3.5, 1.7, 0, 0.16, 3.4, 6);
      makeBox(group, wallMat, 3.5, 1.7, 0, 0.16, 3.4, 6);
      makeBox(group, trimMat, 0, 0.12, -2.88, 6.8, 0.12, 0.06);
      makeBox(group, trimMat, -3.38, 0.12, 0, 0.06, 0.12, 5.8);
      // A broad window gives the room a readable architectural focal point.
      const glass = new THREE.MeshStandardMaterial({ color: "#a9c5d2", roughness: 0.18, metalness: 0.05 });
      makeBox(group, glass, 1.45, 2.05, -2.89, 2.2, 1.55, 0.035);
      makeBox(group, trimMat, 1.45, 2.05, -2.84, 0.08, 1.7, 0.08);
      makeBox(group, trimMat, 1.45, 2.05, -2.84, 2.35, 0.08, 0.08);
    } else {
      makeBox(group, wallMat, 0, 1.6, -3, 7, 3.2, 0.16);
      if (space !== "Garden") {
        makeBox(group, wallMat, -3.5, 1.5, 0, 0.16, 3, 6);
        makeBox(group, wallMat, 3.5, 1.5, 0, 0.16, 3, 6);
        makeBox(group, woodMat, 0, 3.15, 0, 7.1, 0.18, 6.1);
        for (let i = -2; i <= 2; i++) makeBox(group, woodMat, i * 1.35, 2.65, 0, 0.08, 1, 5.8);
      }
    }

    const addPlant = (x: number, z: number, scale = 1) => {
      if (!showPlants) return;
      makeBox(group, woodMat, x, 0.25 * scale, z, 0.48 * scale, 0.5 * scale, 0.48 * scale);
      const leaves = new THREE.Mesh(new THREE.IcosahedronGeometry(0.48 * scale, 1), greenMat);
      leaves.position.set(x, 0.9 * scale, z);
      leaves.castShadow = true;
      group.add(leaves);
    };
    const addSofa = (x: number, z: number) => {
      makeBox(group, fabricMat, x, 0.48, z, 2.5, 0.55, 0.92);
      makeBox(group, fabricMat, x, 0.95, z - 0.38, 2.5, 0.75, 0.2);
      for (const dx of [-1, 1]) makeBox(group, fabricMat, x + dx * 1.18, 0.75, z, 0.18, 0.55, 0.9);
      makeBox(group, woodMat, x, 0.18, z + 0.08, 2.25, 0.18, 0.75);
    };
    const addBed = () => {
      makeBox(group, woodMat, 0, 0.28, -0.65, 2.35, 0.36, 3.05);
      makeBox(group, fabricMat, 0, 0.55, -0.65, 2.2, 0.2, 2.85);
      makeBox(group, whiteMat, -0.62, 0.72, -1.65, 0.85, 0.18, 0.55);
      makeBox(group, whiteMat, 0.62, 0.72, -1.65, 0.85, 0.18, 0.55);
      makeBox(group, woodMat, -1.55, 0.35, -1.65, 0.55, 0.65, 0.55);
      makeBox(group, woodMat, 1.55, 0.35, -1.65, 0.55, 0.65, 0.55);
    };
    const addTable = (x: number, z: number, w = 1.6, d = 0.9) => {
      makeBox(group, woodMat, x, 0.78, z, w, 0.14, d);
      for (const dx of [-1, 1]) for (const dz of [-1, 1]) makeBox(group, darkMat, x + dx * (w * 0.42), 0.38, z + dz * (d * 0.38), 0.09, 0.75, 0.09);
    };

    if (furniture !== "Minimal" && space === "Living room") {
      addSofa(0, 0.7); addTable(0, -0.85, 1.5, 0.8); addPlant(-2.55, -2.05); addPlant(2.65, 1.8);
      makeBox(group, darkMat, 0, 1.1, -2.72, 2.1, 1.15, 0.12);
    } else if (furniture !== "Minimal" && space === "Bedroom") {
      addBed(); addPlant(2.55, -2.1);
      makeBox(group, woodMat, 2.4, 0.55, 0.2, 0.75, 1.1, 0.65);
    } else if (furniture !== "Minimal" && space === "Kitchen") {
      makeBox(group, whiteMat, -1.55, 0.95, -2.35, 3.7, 1.8, 0.65);
      makeBox(group, woodMat, 0.4, 0.62, 0.25, 2.4, 0.16, 1.25);
      makeBox(group, whiteMat, 0.4, 0.32, 0.25, 2.2, 0.55, 1.05);
      addPlant(2.65, -2.1);
    } else if (furniture !== "Minimal" && space === "Bathroom") {
      makeBox(group, whiteMat, -1.75, 0.48, -1.65, 1.5, 0.82, 1.9);
      makeBox(group, whiteMat, 1.6, 0.48, -2.15, 1.3, 0.85, 1.1);
      makeBox(group, darkMat, 1.55, 1.05, -2.15, 1.38, 0.08, 1.18);
      makeBox(group, whiteMat, 0, 0.55, 1.85, 0.75, 1.05, 0.75);
      addPlant(2.65, 1.7, 0.8);
    } else if (furniture !== "Minimal" && space === "Dining room") {
      addTable(0, -0.25, 2.5, 1.25);
      for (const x of [-1.8, 1.8]) for (const z of [-0.25, 0.6]) makeBox(group, fabricMat, x, 0.48, z, 0.62, 0.85, 0.62);
      addPlant(2.6, -2.1);
    } else if (furniture !== "Minimal") {
      if (space === "Garden") {
        const grass = new THREE.MeshStandardMaterial({ color: "#8ea17d", roughness: 1 });
        makeBox(group, grass, 0, 0.015, 0, 7, 0.05, 6);
        for (const [x, z] of [[-2.5, -1.8], [2.55, -1.8], [-2.55, 1.8], [2.55, 1.8]] as number[][]) addPlant(x, z, 1.2);
        makeBox(group, woodMat, 0, 0.24, 0, 2.8, 0.28, 1.2);
        makeBox(group, fabricMat, 0, 0.7, 0, 2.8, 0.65, 0.22);
      } else {
        addSofa(0, 0.6); addTable(0, -0.95, 1.6, 0.8); addPlant(-2.6, -2.0);
        if (space === "Terrace") makeBox(group, trimMat, 0, 1.1, -2.8, 6.8, 2.2, 0.12);
        else {
          makeBox(group, woodMat, 0, 2.9, 0, 7, 0.16, 6);
          for (let x = -2.6; x <= 2.6; x += 1.3) makeBox(group, woodMat, x, 1.5, 0, 0.12, 2.8, 0.12);
        }
      }
    }

    if (showPlants && (furniture === "Plants & seating" || outdoor || furniture !== "Minimal")) { addPlant(-2.5, 2.1, 0.85); addPlant(2.6, -2.1, 0.85); }
    if (showRug && !outdoor) {
      const rug = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.035, 2.2), new THREE.MeshStandardMaterial({ color: accent, roughness: 1 }));
      rug.position.set(0, 0.035, 0.65); rug.receiveShadow = true; group.add(rug);
    }
    if (showCeiling && !outdoor) makeBox(group, trimMat, 0, 3.42, 0, 7, 0.12, 6);
    group.scale.set(roomWidth / 7, 1, roomDepth / 6);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ color: outdoor ? "#dce5df" : "#e8e4dc", roughness: 1 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.27;
    scene.add(ground);

    const resize = () => {
      const width = Math.max(canvas.clientWidth, 280);
      const height = Math.max(canvas.clientHeight, 320);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    let frame = 0;
    let active = true;
    const animate = () => {
      if (!active) return;
      frame = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
    };
  }, [space, wall, floor, style, furniture, lighting, accent, material, roomWidth, roomDepth, showPlants, showRug, showCeiling]);

  async function renderStudioConcept() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    setRenderBusy(true);
    setRenderMessage("");
    setRenderResult("");
    try {
      const supabase = getSupabase();
      if (!supabase) throw new Error("The secure rendering service is not connected yet.");
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) throw new Error("Please sign in to create a rendered concept.");
      const image = canvas.toDataURL("image/png");
      const { data, error } = await supabase.functions.invoke("renderthink-render", {
        body: { image, room: space, style, brief: "Use the selected studio palette, room dimensions and furniture direction shown in this 3D concept." },
      });
      if (error) throw error;
      if (!data?.image) throw new Error(data?.error || "The rendering service did not return an image.");
      setRenderResult(data.image);
      setRenderMessage(data.testMode ? "Free test mode is connected. This is a sample preview; paid photorealistic rendering remains disabled." : "Rendered concept is ready.");
    } catch (error) {
      setRenderMessage(error instanceof Error ? error.message : "Could not render this concept. Please try again.");
    } finally {
      setRenderBusy(false);
    }
  }

  async function saveDesign() {
    setSaving(true);
    setNotice("");
    const item: SavedRoomDesign = { id: crypto.randomUUID(), name: designName.trim() || "My Monarch space", ...design, savedAt: new Date().toISOString() };
    const next = [item, ...saved.filter((entry) => entry.name !== item.name)];
    try { localStorage.setItem("monarch-room-studio-v1", JSON.stringify(next)); } catch { /* browser storage may be disabled */ }
    setSaved(next);
    const supabase = getSupabase();
    if (supabase) {
      const { data } = await supabase.auth.getUser();
      if (data.user) {
        const { error } = await supabase.from("home_designs").insert({ id: item.id, user_id: data.user.id, name: item.name, design: item, updated_at: item.savedAt });
        setNotice(error ? "Saved on this device. Account sync was unavailable." : "Saved to this device and your Monarch account.");
      } else setNotice("Saved on this device. Sign in to keep designs with your account.");
    } else setNotice("Saved on this device. Sign in when account saving is available.");
    setSaving(false);
  }

  function useDesignInEnquiry() {
    const summary = [`Interior studio design: ${designName || space}`, `Space: ${space}`, `Style: ${style}`, `Wall colour: ${wallColours.find((item) => item.value === wall)?.name ?? wall}`, `Floor: ${floorColours.find((item) => item.value === floor)?.name ?? floor}`, `Furniture: ${furniture}`, `Accent: ${accent}`, `Surface: ${material}`, `Room size: ${roomWidth}m × ${roomDepth}m`, `Plants: ${showPlants ? "Yes" : "No"}`, `Rug: ${showRug ? "Yes" : "No"}`, `Ceiling: ${showCeiling ? "Yes" : "No"}`].join("\n");
    try { sessionStorage.setItem("monarch-interior-design-enquiry", summary); } catch { /* ignore */ }
    window.dispatchEvent(new Event("monarch-design-selected"));
    document.getElementById("interior-consultation")?.scrollIntoView({ behavior: "smooth" });
    setNotice("Your design details are ready to include in the consultation enquiry.");
  }

  return (
    <section id="design-your-room" style={{ background: "#f5f3ee", padding: "clamp(58px,8vw,92px) 0", scrollMarginTop: 24 }}>
      <div className="container">
        <div style={{ maxWidth: 760, marginBottom: 30 }}>
          <div className="eyebrow">YOUR SPACE · YOUR STYLE · YOUR CHOICES</div>
          <h2 className="serif" style={{ color: "var(--navy)", fontSize: "clamp(34px,4.6vw,54px)", fontWeight: 500, lineHeight: 1.12, margin: "13px 0" }}>Design your room — and the spaces around it.</h2>
          <p className="muted" style={{ fontSize: 13, lineHeight: 1.9 }}>Choose a room, bathroom, garden, porch or terrace. Try a palette and furniture direction, then explore your concept in a live 3D preview. This is a visual concept tool, not a construction drawing or photorealistic render.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))", gap: 22, alignItems: "start" }}>
          <div style={{ background: "#fff", border: "1px solid #e4dfd6", padding: "clamp(18px,3vw,28px)" }}>
            <label style={{ display: "block", color: "var(--navy)", fontSize: 12, marginBottom: 8 }}>01 · Choose your space</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 8, marginBottom: 22 }}>
              {spaces.map((item) => <button key={item} type="button" onClick={() => setSpace(item)} aria-pressed={space === item} style={{ padding: "11px 9px", border: space === item ? "1px solid #26394f" : "1px solid #e4dfd6", background: space === item ? "#26394f" : "#faf9f6", color: space === item ? "#fff" : "#344354", cursor: "pointer", textAlign: "left", fontSize: 12 }}>{item}</button>)}
            </div>
            <label htmlFor="monarch-style" style={{ display: "block", color: "var(--navy)", fontSize: 12, marginBottom: 8 }}>02 · Design style</label>
            <select id="monarch-style" value={style} onChange={(event) => setStyle(event.target.value)} style={selectStyle}>{styles.map((item) => <option key={item}>{item}</option>)}</select>
            <label htmlFor="monarch-wall" style={{ display: "block", color: "var(--navy)", fontSize: 12, margin: "18px 0 8px" }}>03 · Wall / backdrop colour</label>
            <select id="monarch-wall" value={wall} onChange={(event) => setWall(event.target.value)} style={selectStyle}>{wallColours.map((item) => <option key={item.value} value={item.value}>{item.name}</option>)}</select>
            <label htmlFor="monarch-floor" style={{ display: "block", color: "var(--navy)", fontSize: 12, margin: "18px 0 8px" }}>04 · Flooring / ground finish</label>
            <select id="monarch-floor" value={floor} onChange={(event) => setFloor(event.target.value)} style={selectStyle}>{floorColours.map((item) => <option key={item.value} value={item.value}>{item.name}</option>)}</select>
            <label htmlFor="monarch-furniture" style={{ display: "block", color: "var(--navy)", fontSize: 12, margin: "18px 0 8px" }}>05 · Furniture & decor direction</label>
            <select id="monarch-furniture" value={furniture} onChange={(event) => setFurniture(event.target.value)} style={selectStyle}>{furnitureOptions.map((item) => <option key={item}>{item}</option>)}</select>
            <label htmlFor="monarch-material" style={{ display: "block", color: "var(--navy)", fontSize: 12, margin: "18px 0 8px" }}>06 · Surface material</label>
            <select id="monarch-material" value={material} onChange={(event) => setMaterial(event.target.value)} style={selectStyle}>{materialOptions.map((item) => <option key={item}>{item}</option>)}</select>
            <label htmlFor="monarch-accent" style={{ display: "block", color: "var(--navy)", fontSize: 12, margin: "18px 0 8px" }}>07 · Accent colour</label>
            <input id="monarch-accent" aria-label="Accent colour" type="color" value={accent} onChange={(event) => setAccent(event.target.value)} style={{ width: 60, height: 40, border: "1px solid #ded9d0", background: "#fff", padding: 3 }} />
            <label style={{ display: "block", color: "var(--navy)", fontSize: 12, margin: "18px 0 8px" }}>08 · Room width: {roomWidth} metres</label>
            <input aria-label="Room width in metres" type="range" min="4" max="12" step="0.5" value={roomWidth} onChange={(event) => setRoomWidth(Number(event.target.value))} style={{ width: "100%" }} />
            <label style={{ display: "block", color: "var(--navy)", fontSize: 12, margin: "18px 0 8px" }}>09 · Room depth: {roomDepth} metres</label>
            <input aria-label="Room depth in metres" type="range" min="4" max="12" step="0.5" value={roomDepth} onChange={(event) => setRoomDepth(Number(event.target.value))} style={{ width: "100%" }} />
            <div style={{ display: "grid", gap: 9, marginTop: 18 }}>
              <label style={{ display: "flex", gap: 9, alignItems: "center", color: "var(--navy)", fontSize: 12 }}><input type="checkbox" checked={lighting} onChange={(event) => setLighting(event.target.checked)} /> Bright natural lighting</label>
              <label style={{ display: "flex", gap: 9, alignItems: "center", color: "var(--navy)", fontSize: 12 }}><input type="checkbox" checked={showPlants} onChange={(event) => setShowPlants(event.target.checked)} /> Include plants / greenery</label>
              <label style={{ display: "flex", gap: 9, alignItems: "center", color: "var(--navy)", fontSize: 12 }}><input type="checkbox" checked={showRug} onChange={(event) => setShowRug(event.target.checked)} /> Include rug / feature mat</label>
              <label style={{ display: "flex", gap: 9, alignItems: "center", color: "var(--navy)", fontSize: 12 }}><input type="checkbox" checked={showCeiling} onChange={(event) => setShowCeiling(event.target.checked)} /> Show ceiling plane</label>
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ background: "#e8e5df", border: "1px solid #ded9d0", overflow: "hidden" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", padding: "13px 16px", background: "#26394f", color: "#fff" }}>
                <div><div style={{ fontSize: 9, letterSpacing: 2, opacity: .75 }}>LIVE 3D CONCEPT</div><strong style={{ fontSize: 14, fontWeight: 500 }}>{space}</strong></div>
                <span style={{ fontSize: 10, opacity: .8 }}>Drag to rotate · Scroll to zoom</span>
              </div>
              <canvas ref={canvasRef} aria-label={`Interactive 3D concept preview of a ${space.toLowerCase()}`} style={{ display: "block", width: "100%", height: 440, touchAction: "pan-y" }} />
            </div>
            <div style={{ background: "#fff", border: "1px solid #e4dfd6", borderTop: 0, padding: 16 }}>
              <button type="button" disabled={renderBusy} onClick={renderStudioConcept} className="btn" style={{ background: "#26394f", color: "#fff", borderColor: "#26394f", opacity: renderBusy ? .6 : 1, cursor: renderBusy ? "wait" : "pointer" }}>{renderBusy ? "Preparing free test render…" : "Generate photorealistic render · Free test"}</button>
              <p className="muted" style={{ fontSize: 10, lineHeight: 1.6, margin: "9px 0 0" }}>Sends a snapshot of this 3D concept to RenderThink. Free test mode returns a sample image; paid rendering stays disabled until approved.</p>
              {renderMessage && <p role="status" style={{ color: renderResult ? "#526b58" : "#765b39", fontSize: 11, lineHeight: 1.7 }}>{renderMessage}</p>}
              {renderResult && <div style={{ marginTop: 12 }}>
                <img src={renderResult} alt="RenderThink test rendering of your room concept" style={{ width: "100%", display: "block", background: "#eee" }} />
                <a href={renderResult} target="_blank" rel="noreferrer" style={{ display: "inline-block", marginTop: 8, color: "#526b83", fontSize: 11, textDecoration: "underline" }}>Open rendered preview</a>
              </div>}
            </div>
            <div style={{ background: "#fff", border: "1px solid #e4dfd6", borderTop: 0, padding: 18 }}>
              <label htmlFor="monarch-design-name" style={{ display: "block", color: "var(--navy)", fontSize: 11, marginBottom: 7 }}>Name your design</label>
              <input id="monarch-design-name" value={designName} onChange={(event) => setDesignName(event.target.value)} maxLength={70} style={inputStyle} />
              <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginTop: 13 }}>
                <button type="button" disabled={saving} onClick={saveDesign} className="btn" style={{ background: "#26394f", color: "#fff", borderColor: "#26394f", cursor: saving ? "wait" : "pointer" }}>{saving ? "Saving…" : "Save this design"}</button>
                <button type="button" onClick={useDesignInEnquiry} className="btn btn-outline">Use in consultation enquiry ↓</button>
              </div>
              {notice && <p role="status" style={{ color: "#526b58", fontSize: 12, lineHeight: 1.7, margin: "12px 0 0" }}>{notice}</p>}
            </div>
          </div>
        </div>

        <RoomPhotoRedesign />

        <div style={{ marginTop: 24, background: "#fff", border: "1px solid #e4dfd6", padding: "20px clamp(18px,3vw,28px)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
            <h3 className="serif" style={{ color: "var(--navy)", fontSize: 25, fontWeight: 500, margin: 0 }}>My saved designs</h3>
            <span className="muted" style={{ fontSize: 11 }}>Stored in this browser; signed-in account sync is attempted when available.</span>
          </div>
          {saved.length === 0 ? <p className="muted" style={{ fontSize: 12, marginBottom: 0 }}>Your saved room and outdoor concepts will appear here.</p> : <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,210px),1fr))", gap: 10, marginTop: 16 }}>{saved.map((item) => <article key={item.id} style={{ padding: 14, border: "1px solid #e8e3da", background: "#faf9f6" }}><strong style={{ display: "block", color: "var(--navy)", fontSize: 13 }}>{item.name}</strong><span className="muted" style={{ display: "block", fontSize: 11, marginTop: 5 }}>{item.space} · {item.style}</span><button type="button" onClick={() => { setSpace(item.space); setStyle(item.style); setWall(item.wall); setFloor(item.floor); setFurniture(item.furniture); setDesignName(item.name); setLighting(item.lighting ?? true); setAccent(item.accent ?? "#a78b70"); setMaterial(item.material ?? "Natural wood"); setRoomWidth(item.roomWidth ?? 7); setRoomDepth(item.roomDepth ?? 6); setShowPlants(item.showPlants ?? true); setShowRug(item.showRug ?? true); setShowCeiling(item.showCeiling ?? false); }} style={{ marginTop: 10, border: 0, background: "transparent", color: "#526b83", padding: 0, fontSize: 11, cursor: "pointer", textDecoration: "underline" }}>Load this design</button></article>)}</div>}
        </div>
      </div>
    </section>
  );
}

const selectStyle: React.CSSProperties = { width: "100%", padding: "12px 13px", border: "1px solid #ded9d0", background: "#faf9f6", color: "#26394f", fontSize: 12 };
const inputStyle: React.CSSProperties = { width: "100%", padding: "12px 13px", border: "1px solid #ded9d0", background: "#faf9f6", color: "#26394f", fontSize: 12 };
