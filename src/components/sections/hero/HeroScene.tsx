"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34,1,.1,100);
    camera.position.set(0,0,7);
    const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:"low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.5));
    renderer.setSize(host.clientWidth,host.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    host.appendChild(renderer.domElement);

    const sculpture = new THREE.Group();
    scene.add(sculpture);
    const main = new THREE.Group();
    sculpture.add(main);

    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color:0xe96a3c, metalness:.38, roughness:.22, clearcoat:1, clearcoatRoughness:.12
    });
    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.02,.34,180,24,2,3),
      knotMaterial
    );
    main.add(knot);

    const orbMaterial = new THREE.MeshPhysicalMaterial({
      color:0x3158e8, metalness:.12, roughness:.08, transmission:.35, thickness:1.5, clearcoat:1, clearcoatRoughness:.08
    });
    const glassOrb = new THREE.Mesh(
      new THREE.SphereGeometry(.57,48,48),
      orbMaterial
    );
    glassOrb.position.set(.12,.05,.05);
    main.add(glassOrb);

    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(1.78,.035,12,180),new THREE.MeshStandardMaterial({color:0x244de0,metalness:.7,roughness:.25}));
    orbitA.rotation.set(1.05,.3,.25);
    sculpture.add(orbitA);
    const orbitB = new THREE.Mesh(new THREE.TorusGeometry(2.02,.018,8,180),new THREE.MeshStandardMaterial({color:0x9b9d91,metalness:.55,roughness:.4}));
    orbitB.rotation.set(.35,-.75,.8);
    sculpture.add(orbitB);

    const slab = new THREE.Mesh(new THREE.BoxGeometry(.62,.62,.12),new THREE.MeshStandardMaterial({color:0xc6e45b,metalness:.12,roughness:.42}));
    slab.position.set(-1.65,.95,-.6);
    slab.rotation.set(.35,.4,.5);
    sculpture.add(slab);
    const smallOrb = new THREE.Mesh(new THREE.SphereGeometry(.18,32,32),new THREE.MeshStandardMaterial({color:0x244de0,metalness:.45,roughness:.2}));
    smallOrb.position.set(1.75,-.9,.45);
    sculpture.add(smallOrb);

    const ringDots = new THREE.Group();
    for(let i=0;i<24;i++){
      const dot = new THREE.Mesh(new THREE.SphereGeometry(.025,8,8),new THREE.MeshBasicMaterial({color:i%3===0?0xf06b3d:0x244de0}));
      const angle=(i/24)*Math.PI*2;
      dot.position.set(Math.cos(angle)*2.42,Math.sin(angle)*1.55,Math.sin(angle*2)*.25);
      ringDots.add(dot);
    }
    sculpture.add(ringDots);

    scene.add(new THREE.HemisphereLight(0xffffff,0xaaa49a,2.1));
    const key = new THREE.DirectionalLight(0xffffff,3.2);
    key.position.set(3,4,5); scene.add(key);
    const fill = new THREE.PointLight(0x526ff5,35,10);
    fill.position.set(-3,-2,3); scene.add(fill);
    const warm = new THREE.PointLight(0xff9a69,28,8);
    warm.position.set(2,-3,-2); scene.add(warm);

    // Keep the sculpture vivid against both paper and dark backgrounds.
    const applyTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      knotMaterial.color.set(dark ? 0xff8254 : 0xe96a3c);
      knotMaterial.emissive.set(dark ? 0x431607 : 0x000000);
      knotMaterial.emissiveIntensity = dark ? .16 : 0;
      orbMaterial.color.set(dark ? 0x6480ff : 0x3158e8);
      orbMaterial.emissive.set(dark ? 0x101b58 : 0x000000);
      orbMaterial.emissiveIntensity = dark ? .13 : 0;
      fill.color.set(dark ? 0x7890ff : 0x526ff5);
      warm.color.set(dark ? 0xffad7f : 0xff9a69);
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement,{attributes:true,attributeFilter:["class"]});

    const count=190, positions=new Float32Array(count*3);
    for(let i=0;i<count;i++){
      positions[i*3]=(Math.random()-.5)*7;
      positions[i*3+1]=(Math.random()-.5)*5;
      positions[i*3+2]=(Math.random()-.5)*3;
    }
    const pointsGeometry=new THREE.BufferGeometry();
    pointsGeometry.setAttribute("position",new THREE.BufferAttribute(positions,3));
    const pointsMaterial=new THREE.PointsMaterial({color:0x6d78a0,size:.018,transparent:true,opacity:.48});
    const points=new THREE.Points(pointsGeometry,pointsMaterial);
    scene.add(points);

    let frame=0, visible=true, px=0,py=0,tx=0,ty=0;
    const onPointer=(event:PointerEvent)=>{
      const rect=host.getBoundingClientRect();
      px=((event.clientX-rect.left)/rect.width-.5)*.7;
      py=((event.clientY-rect.top)/rect.height-.5)*.55;
    };
    const onLeave=()=>{px=0;py=0;};
    host.addEventListener("pointermove",onPointer,{passive:true});
    host.addEventListener("pointerleave",onLeave);
    const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;});
    intersection.observe(host);
    const resizeObserver=new ResizeObserver(()=>{
      const width=Math.max(1,host.clientWidth),height=Math.max(1,host.clientHeight);
      camera.aspect=width/height;camera.updateProjectionMatrix();renderer.setSize(width,height);
    });
    resizeObserver.observe(host);
    const clock=new THREE.Clock();
    const animate=()=>{
      frame=requestAnimationFrame(animate);
      if(!visible)return;
      const t=clock.getElapsedTime();
      tx+=(py-tx)*.035;ty+=(px-ty)*.035;
      if(!reduced){
        sculpture.rotation.x=tx+Math.sin(t*.3)*.035;
        sculpture.rotation.y=ty+t*.095;
        main.rotation.x=t*.12;main.rotation.y=t*.18;
        orbitA.rotation.z+=.0015;orbitB.rotation.y-=.001;
        slab.rotation.y+=.003;smallOrb.position.y=-.9+Math.sin(t)*.08;
        points.rotation.y+=.00012;
      }
      renderer.render(scene,camera);
    };
    animate();
    return ()=>{
      cancelAnimationFrame(frame);intersection.disconnect();resizeObserver.disconnect();themeObserver.disconnect();
      host.removeEventListener("pointermove",onPointer);host.removeEventListener("pointerleave",onLeave);
      scene.traverse((object)=>{
        if(object instanceof THREE.Mesh||object instanceof THREE.Points){
          object.geometry.dispose();
          const materials=Array.isArray(object.material)?object.material:[object.material];
          materials.forEach((material)=>material.dispose());
        }
      });
      pointsGeometry.dispose();pointsMaterial.dispose();renderer.dispose();renderer.domElement.remove();
    };
  },[]);
  return <div ref={hostRef} className="hero-scene" role="img" aria-label="Interactive 3D abstract sculpture. Move pointer to rotate." />;
}