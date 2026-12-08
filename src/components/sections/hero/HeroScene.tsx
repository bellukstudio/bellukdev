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
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const geometry = new THREE.IcosahedronGeometry(1.22, 2);
    const material = new THREE.MeshStandardMaterial({
      color: 0x42d9ed,
      metalness: 0.72,
      roughness: 0.22,
      wireframe: true,
      transparent: true,
      opacity: 0.82,
    });
    const core = new THREE.Mesh(geometry, material);
    group.add(core);

    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.05, 1),
      new THREE.MeshBasicMaterial({ color: 0x9b8cff, wireframe: true, transparent: true, opacity: 0.18 })
    );
    group.add(shell);

    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x4de5f2, transparent: true, opacity: 0.62 });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.008, 8, 180), ringMaterial);
    ringA.rotation.x = 1.05;
    ringA.rotation.y = 0.3;
    group.add(ringA);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.006, 8, 180), new THREE.MeshBasicMaterial({ color: 0x9b8cff, transparent: true, opacity: 0.42 }));
    ringB.rotation.x = 0.35;
    ringB.rotation.y = -0.65;
    group.add(ringB);

    scene.add(new THREE.AmbientLight(0xffffff, 1.3));
    const light = new THREE.PointLight(0x67e8f9, 18, 12);
    light.position.set(3, 3, 4);
    scene.add(light);

    const particlesGeometry = new THREE.BufferGeometry();
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particlesGeometry, new THREE.PointsMaterial({ color: 0x8be9f5, size: 0.018, transparent: true, opacity: 0.65 }));
    scene.add(particles);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let visible = true;
    const onPointer = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };
    host.addEventListener("pointermove", onPointer, { passive: true });

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(host);

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);

    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (!visible) return;
      if (!reducedMotion) {
        targetX += (pointerY - targetX) * 0.035;
        targetY += (pointerX - targetY) * 0.035;
        group.rotation.x = targetX + performance.now() * 0.00008;
        group.rotation.y = targetY + performance.now() * 0.00012;
        particles.rotation.y += 0.00015;
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener("pointermove", onPointer);
      geometry.dispose(); material.dispose(); ringMaterial.dispose();
      shell.geometry.dispose(); (shell.material as THREE.Material).dispose();
      ringA.geometry.dispose(); ringB.geometry.dispose(); (ringB.material as THREE.Material).dispose();
      particlesGeometry.dispose(); (particles.material as THREE.Material).dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className="hero-scene" />;
}