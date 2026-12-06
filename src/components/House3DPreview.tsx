'use client';

import { useDeferredValue, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

type Room = { id: number; name: string; x: number; y: number; w: number; h: number };
type Props = { rooms: Room[]; floors: string; style: string; finish: string };

export default function House3DPreview({ rooms, floors, style, finish }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const floorCount = floors === 'Custom' ? 2 : Math.max(1, Math.min(3, Number(floors) || 1));
  const deferredRooms = useDeferredValue(rooms);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f2f0ea');
    const camera = new THREE.PerspectiveCamera(38, element.clientWidth / 360, 0.1, 100);
    camera.position.set(15, 13, 17);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(element.clientWidth, 360);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.replaceChildren(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minDistance = 10;
    controls.maxDistance = 34;
    controls.target.set(0, floorCount * 1.1, 0);

    scene.add(new THREE.HemisphereLight('#ffffff', '#a8a39a', 2.1));
    const sun = new THREE.DirectionalLight('#fff5df', 3.2);
    sun.position.set(9, 16, 11);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    scene.add(sun);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(28, 22),
      new THREE.MeshStandardMaterial({ color: '#e5e1d8', roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.16;
    ground.receiveShadow = true;
    scene.add(ground);
    const grid = new THREE.GridHelper(22, 22, '#c7c1b5', '#ded9cf');
    grid.position.y = -0.14;
    scene.add(grid);

    const palette = finish === 'Natural wood'
      ? { floor: '#b58c62', wall: '#eee2d1', accent: '#8b6747' }
      : finish === 'Cool minimal'
        ? { floor: '#b9c6cb', wall: '#f4f6f5', accent: '#718a99' }
        : finish === 'Dark contemporary'
          ? { floor: '#777a7d', wall: '#d6d5d0', accent: '#485665' }
          : finish === 'Classic ivory'
            ? { floor: '#d9cfbd', wall: '#f8f2e8', accent: '#a78c68' }
            : { floor: '#c9b79e', wall: '#f1e9dc', accent: '#9b846b' };

    const wallColor = style === 'Classic' ? '#e9dfce' : style === 'Minimalist' ? '#f7f7f4' : '#e8e8e3';
    const floorMaterial = new THREE.MeshStandardMaterial({ color: palette.floor, roughness: 0.82 });
    const wallMaterial = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.9 });
    const glassMaterial = new THREE.MeshPhysicalMaterial({ color: '#8fc4dc', roughness: 0.18, metalness: 0.1, transparent: true, opacity: 0.82 });
    const trimMaterial = new THREE.MeshStandardMaterial({ color: palette.accent, roughness: 0.65 });

    function block(parent: THREE.Object3D, width: number, height: number, depth: number, x: number, y: number, z: number, material: THREE.Material) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    }

    const house = new THREE.Group();
    scene.add(house);
    for (let level = 0; level < floorCount; level += 1) {
      const baseY = level * 3;
      const floor = new THREE.Group();
      floor.position.y = baseY;
      house.add(floor);
      block(floor, 12.4, 0.22, 8.4, 0, 0, 0, trimMaterial);
      block(floor, 12, 0.08, 8, 0, 0.15, 0, floorMaterial);

      // Outer shell is intentionally open at the top so the room layout remains visible.
      block(floor, 12.2, 2.45, 0.18, 0, 1.35, -4, wallMaterial);
      block(floor, 12.2, 2.45, 0.18, 0, 1.35, 4, wallMaterial);
      block(floor, 0.18, 2.45, 8.2, -6, 1.35, 0, wallMaterial);
      block(floor, 0.18, 2.45, 8.2, 6, 1.35, 0, wallMaterial);

      // Blue glazing and a front entry suggest a residential facade.
      block(floor, 1.45, 1.05, 0.08, -3.7, 1.45, -4.12, glassMaterial);
      block(floor, 1.45, 1.05, 0.08, 2.8, 1.45, -4.12, glassMaterial);
      block(floor, 1.1, 2.0, 0.12, 0, 1.18, -4.12, trimMaterial);

      deferredRooms.forEach((room) => {
        const x = -6 + (room.x / 100) * 12;
        const z = -4 + (room.y / 100) * 8;
        const width = Math.max(0.7, (room.w / 100) * 12);
        const depth = Math.max(0.7, (room.h / 100) * 8);
        const centerX = x + width / 2;
        const centerZ = z + depth / 2;
        block(floor, width, 0.045, depth, centerX, 0.22, centerZ, floorMaterial);
        const partition = Math.min(1.25, 2.25);
        block(floor, width, partition, 0.1, centerX, 0.22 + partition / 2, z, wallMaterial);
        block(floor, width, partition, 0.1, centerX, 0.22 + partition / 2, z + depth, wallMaterial);
        block(floor, 0.1, partition, depth, x, 0.22 + partition / 2, centerZ, wallMaterial);
        block(floor, 0.1, partition, depth, x + width, 0.22 + partition / 2, centerZ, wallMaterial);

        const label = room.name.toLowerCase();
        if (label.includes('bed')) {
          block(floor, Math.min(1.7, width * 0.48), 0.35, Math.min(2.1, depth * 0.42), centerX, 0.48, centerZ, new THREE.MeshStandardMaterial({ color: '#e8e0d5', roughness: 0.9 }));
        } else if (label.includes('living')) {
          block(floor, Math.min(2.2, width * 0.5), 0.55, Math.min(0.85, depth * 0.3), centerX, 0.58, centerZ, trimMaterial);
        } else if (label.includes('kitchen')) {
          block(floor, Math.min(2.1, width * 0.6), 0.9, 0.55, centerX, 0.68, z + 0.55, wallMaterial);
        }
      });
    }

    const roofTrim = new THREE.Mesh(
      new THREE.BoxGeometry(12.5, 0.16, 8.5),
      new THREE.MeshStandardMaterial({ color: style === 'Classic' ? '#80684f' : '#536a7d', roughness: 0.75 }),
    );
    roofTrim.position.set(0, floorCount * 3 + 0.04, 0);
    roofTrim.castShadow = true;
    roofTrim.visible = false;
    house.add(roofTrim);

    let frame = 0;
    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const resize = () => {
      if (!host.current) return;
      const width = host.current.clientWidth;
      camera.aspect = width / 360;
      camera.updateProjectionMatrix();
      renderer.setSize(width, 360);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      element.replaceChildren();
    };
  }, [deferredRooms, floorCount, style, finish]);

  return (
    <div>
      <div ref={host} className="house-3d-canvas" aria-label="Interactive 3D house concept. Drag to rotate and scroll to zoom." />
      <p className="muted" style={{ fontSize: 10, margin: '8px 0 0' }}>Drag to rotate · Scroll to zoom · Concept model only, not to scale</p>
    </div>
  );
}
