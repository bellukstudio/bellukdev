"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7.4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);
    const core = new THREE.Group();
    world.add(core);

    const coreGeometry = new THREE.IcosahedronGeometry(1.12, 2);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0e7490, metalness: 0.82, roughness: 0.19,
      transmission: 0.16, thickness: 0.8, clearcoat: 1, clearcoatRoughness: 0.12,
      emissive: 0x082f49, emissiveIntensity: 0.7, flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    core.add(coreMesh);

    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.145, 2),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9, wireframe: true, transparent: true, opacity: 0.55 })
    );
    core.add(wire);

    const inner = new THREE.Mesh(
      new THREE.OctahedronGeometry(.72, 1),
      new THREE.MeshPhysicalMaterial({ color: 0x8b5cf6, metalness: .75, roughness: .2, emissive: 0x4c1d95, emissiveIntensity: .45, wireframe: false })
    );
    core.add(inner);

    const ringMaterials = [
      new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: .78 }),
      new THREE.MeshBasicMaterial({ color: 0xa78bfa, transparent: true, opacity: .55 }),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .32 }),
    ];
    const rings = ringMaterials.map((material, index) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.72 + index * .22, index === 0 ? .012 : .007, 8, 180), material);
      ring.rotation.set(.85 + index * .38, .2 + index * .55, index * .45);
      world.add(ring);
      return ring;
    });

    const satellites: THREE.Mesh[] = [];
    const satelliteGeometry = new THREE.OctahedronGeometry(.13, 0);
    for (let i = 0; i < 7; i++) {
      const satellite = new THREE.Mesh(
        satelliteGeometry,
        new THREE.MeshStandardMaterial({ color: i % 2 ? 0xa78bfa : 0x67e8f9, metalness: .7, roughness: .22, emissive: i % 2 ? 0x4c1d95 : 0x164e63, emissiveIntensity: .6 })
      );
      const angle = (i / 7) * Math.PI * 2;
      satellite.position.set(Math.cos(angle) * (2.1 + (i % 2) * .28), Math.sin(angle) * (1.35 + (i % 3) * .22), (i % 3 - 1) * .42);
      satellite.rotation.set(angle, angle * .7, angle * .4);
      world.add(satellite);
      satellites.push(satellite);
    }

    const cubeGeometry = new THREE.BoxGeometry(.24, .24, .24);
    const cubes: THREE.Mesh[] = [];
    for (let i = 0; i < 5; i++) {
      const cube = new THREE.Mesh(cubeGeometry, new THREE.MeshStandardMaterial({ color: 0x334155, metalness: .8, roughness: .25, wireframe: true }));
      cube.position.set(Math.cos(i * 1.25) * 2.55, Math.sin(i * 1.25) * 1.8, -0.7 - (i % 2) * .5);
      cube.rotation.set(i, i * .7, i * .3);
      world.add(cube);
      cubes.push(cube);
    }

    scene.add(new THREE.AmbientLight(0x9bdcf4, 1.1));
    const cyanLight = new THREE.PointLight(0x22d3ee, 42, 12);
    cyanLight.position.set(3, 3, 4);
    scene.add(cyanLight);
    const violetLight = new THREE.PointLight(0x8b5cf6, 34, 10);
    violetLight.position.set(-3, -2, 2);
    scene.add(violetLight);

    const particleCount = 360;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - .5) * 8;
      particlePositions[i * 3 + 1] = (Math.random() - .5) * 6;
      particlePositions[i * 3 + 2] = (Math.random() - .5) * 4;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMaterial = new THREE.PointsMaterial({ color: 0x9be7f5, size: .018, transparent: true, opacity: .65, sizeAttenuation: true });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    let frame = 0;
    let visible = true;
    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
    const onPointer = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - .5) * .8;
      pointerY = ((event.clientY - rect.top) / rect.height - .5) * .55;
    };
    const onLeave = () => { pointerX = 0; pointerY = 0; };
    host.addEventListener("pointermove", onPointer, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    intersection.observe(host);
    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const clock = new THREE.Clock();
    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible) return;
      const elapsed = clock.getElapsedTime();
      targetX += (pointerY - targetX) * .035;
      targetY += (pointerX - targetY) * .035;
      if (!reducedMotion) {
        world.rotation.x = targetX + Math.sin(elapsed * .18) * .045;
        world.rotation.y = targetY + elapsed * .075;
        core.rotation.x = elapsed * .11;
        core.rotation.y = elapsed * .16;
        rings[0].rotation.z += .0018;
        rings[1].rotation.x += .0011;
        rings[2].rotation.y -= .0013;
        satellites.forEach((item, index) => {
          item.rotation.x += .008 + index * .0005;
          item.rotation.y += .01;
          item.position.y = Math.sin((index / 7) * Math.PI * 2) * (1.35 + (index % 3) * .22) + Math.sin(elapsed * .8 + index) * .055;
        });
        cubes.forEach((item, index) => { item.rotation.x += .002 + index * .0002; item.rotation.y += .003; });
        particles.rotation.y += .00022;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      intersection.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointer);
      host.removeEventListener("pointerleave", onLeave);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} aria-label="Interactive 3D portfolio scene. Move your pointer to rotate the scene." role="img" className="hero-scene" />;
}