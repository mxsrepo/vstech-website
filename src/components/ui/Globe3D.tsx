import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const PROJECT_PINS = [
  { name: 'Delhi International Airport', lat: 28.5665, lon: 77.1031, color: '#22d3ee', category: 'Aviation', desc: 'Terminal 2, T3 & Cargo Complex' },
  { name: 'Mega Mixed-Use, Mohali', lat: 30.7046, lon: 76.7179, color: '#f59e0b', category: 'Mixed-Use', desc: '1.9M+ sq ft delivered' },
  { name: 'DMRC IT Park, Delhi', lat: 28.6139, lon: 77.209, color: '#22d3ee', category: 'Infrastructure', desc: 'Delivered 18 months early' },
  { name: 'Al Graffa Interchange, Qatar', lat: 25.2854, lon: 51.531, color: '#3b82f6', category: 'Infrastructure', desc: 'QR 200M+ project' },
  { name: 'ARAMCO Roads, Saudi Arabia', lat: 26.2994, lon: 50.2083, color: '#f59e0b', category: 'Industrial', desc: '300KM road network' },
  { name: 'Waraba Center, Dubai', lat: 25.2048, lon: 55.2708, color: '#f59e0b', category: 'Mixed-Use', desc: 'Turnkey delivery' },
  { name: 'Kuala Lumpur Airport', lat: 2.7456, lon: 101.7072, color: '#22d3ee', category: 'Aviation', desc: 'DMRC Collaboration' },
];

function latLon(lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

export default function Globe3D({ dark = true }) {
  const mountRef = useRef(null);
  const stateRef = useRef({});
  const [tooltip, setTooltip] = useState(null);
  const [clickedPin, setClickedPin] = useState(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const w = mount.clientWidth, h = mount.clientHeight;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 1000);
    camera.position.z = 3.2;

    // Globe
    const geoG = new THREE.SphereGeometry(1, 64, 64);
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 2048; texCanvas.height = 1024;
    const ctx = texCanvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 2048, 1024);
    if (dark) { 
      grad.addColorStop(0, '#0a1628'); 
      grad.addColorStop(1, '#051020'); 
    } else { 
      grad.addColorStop(0, '#c8dff5'); 
      grad.addColorStop(1, '#a0c4e8'); 
    }
    ctx.fillStyle = grad; 
    ctx.fillRect(0, 0, 2048, 1024);

    // Grid lines
    ctx.strokeStyle = dark ? 'rgba(34,211,238,0.06)' : 'rgba(15,80,150,0.08)';
    ctx.lineWidth = 0.8;
    for (let i = 0; i <= 36; i++) { 
      ctx.beginPath(); 
      ctx.moveTo(i * (2048/36), 0); 
      ctx.lineTo(i * (2048/36), 1024); 
      ctx.stroke(); 
    }
    for (let i = 0; i <= 18; i++) { 
      ctx.beginPath(); 
      ctx.moveTo(0, i * (1024/18)); 
      ctx.lineTo(2048, i * (1024/18)); 
      ctx.stroke(); 
    }

    // Simplified land masses (scaled to 2048x1024)
    ctx.fillStyle = dark ? '#1a3a5c' : '#8db87a';
    const lands = [
      [[350,100],[490,100],[530,170],[545,220],[530,260],[500,280],[450,270],[400,230],[360,170]],
      [[460,290],[530,290],[545,380],[530,470],[505,510],[480,510],[455,460],[445,360]],
      [[860,100],[1000,90],[1060,130],[1080,180],[1060,210],[1020,200],[960,180],[880,160]],
      [[870,180],[1010,180],[1060,240],[1060,380],[1020,480],[980,510],[940,510],[880,450],[860,360],[860,220]],
      [[980,90],[1270,80],[1390,130],[1430,170],[1400,230],[1320,250],[1200,220],[1100,200],[990,170]],
      [[1200,390],[1350,380],[1410,430],[1420,490],[1390,540],[1350,560],[1290,560],[1240,510],[1210,450]],
    ];
    lands.forEach(pts => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      pts.slice(1).forEach(([x,y]) => ctx.lineTo(x, y));
      ctx.closePath(); ctx.fill();
    });

    const tex = new THREE.CanvasTexture(texCanvas);
    const mat = new THREE.MeshPhongMaterial({ map: tex, transparent: true, opacity: 0.97, shininess: 30 });
    const globe = new THREE.Mesh(geoG, mat);
    scene.add(globe);

    // Atmosphere glow
    const atmoG = new THREE.SphereGeometry(1.04, 64, 64);
    const atmoM = new THREE.MeshPhongMaterial({ color: dark ? 0x0088bb : 0x3388cc, transparent: true, opacity: 0.07, side: THREE.FrontSide });
    scene.add(new THREE.Mesh(atmoG, atmoM));

    // Outer atmosphere
    const outerG = new THREE.SphereGeometry(1.08, 64, 64);
    const outerM = new THREE.MeshPhongMaterial({ color: dark ? 0x004466 : 0x2266aa, transparent: true, opacity: 0.03, side: THREE.FrontSide });
    scene.add(new THREE.Mesh(outerG, outerM));

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, dark ? 0.5 : 0.7));
    const dir = new THREE.DirectionalLight(0xffffff, dark ? 0.9 : 1.1);
    dir.position.set(5, 3, 5); 
    scene.add(dir);
    const rim = new THREE.DirectionalLight(dark ? 0x22d3ee : 0x3b82f6, 0.4);
    rim.position.set(-5, -2, -3); 
    scene.add(rim);

    // Pins group (rotate with globe)
    const pinsGroup = new THREE.Group();
    scene.add(pinsGroup);

    const pins = PROJECT_PINS.map(pin => {
      const pos = latLon(pin.lat, pin.lon, 1.015);
      const col = new THREE.Color(pin.color);

      const dotG = new THREE.SphereGeometry(0.022, 12, 12);
      const dotM = new THREE.MeshBasicMaterial({ color: col });
      const dot = new THREE.Mesh(dotG, dotM);
      dot.position.copy(pos);
      dot.userData = pin;
      pinsGroup.add(dot);

      const ringG = new THREE.RingGeometry(0.03, 0.042, 24);
      const ringM = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(ringG, ringM);
      ring.position.copy(pos);
      ring.lookAt(new THREE.Vector3(0, 0, 0).add(pos.clone().normalize()));
      pinsGroup.add(ring);

      return { dot, ring, pin, phase: Math.random() * Math.PI * 2 };
    });

    // Drag state
    let isDragging = false, prevX = 0, prevY = 0;
    let velX = 0, velY = 0;
    let autoRotate = true;

    const onMouseDown = e => {
      isDragging = true; 
      prevX = e.clientX; 
      prevY = e.clientY;
      velX = 0; 
      velY = 0; 
      autoRotate = false;
      mount.style.cursor = 'grabbing';
    };
    const onMouseUp = () => {
      isDragging = false;
      mount.style.cursor = 'grab';
      setTimeout(() => { autoRotate = true; }, 2000);
    };
    const onMouseMove = e => {
      if (isDragging) {
        const dx = e.clientX - prevX, dy = e.clientY - prevY;
        velX = dx * 0.005; velY = dy * 0.005;
        globe.rotation.y += velX;
        globe.rotation.x += velY;
        globe.rotation.x = Math.max(-1.2, Math.min(1.2, globe.rotation.x));
        pinsGroup.rotation.y = globe.rotation.y;
        pinsGroup.rotation.x = globe.rotation.x;
        prevX = e.clientX; prevY = e.clientY;
      }

      // Tooltip
      const rect = mount.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      const ray = new THREE.Raycaster();
      ray.setFromCamera(mouse, camera);
      const hits = ray.intersectObjects(pins.map(p => p.dot));
      if (hits.length > 0) {
        setTooltip({ ...hits[0].object.userData, x: e.clientX - rect.left, y: e.clientY - rect.top });
        mount.style.cursor = isDragging ? 'grabbing' : 'pointer';
      } else {
        setTooltip(null);
        if (!isDragging) mount.style.cursor = 'grab';
      }
    };
    const onClick = e => {
      const rect = mount.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      const ray = new THREE.Raycaster();
      ray.setFromCamera(mouse, camera);
      const hits = ray.intersectObjects(pins.map(p => p.dot));
      if (hits.length > 0) {
        setClickedPin(hits[0].object.userData);
        // Scale animation
        const hit = pins.find(p => p.pin === hits[0].object.userData);
        if (hit) {
          hit.dot.scale.setScalar(2.5);
          setTimeout(() => hit.dot.scale.setScalar(1), 300);
        }
      }
    };

    mount.addEventListener('mousemove', onMouseMove);
    mount.addEventListener('mousedown', onMouseDown);
    mount.addEventListener('mouseup', onMouseUp);
    mount.addEventListener('mouseleave', onMouseUp);
    mount.addEventListener('click', onClick);
    mount.style.cursor = 'grab';

    let t = 0;
    const animate = () => {
      stateRef.current.raf = requestAnimationFrame(animate);
      t += 0.012;
      if (autoRotate) {
        globe.rotation.y += 0.0018;
        pinsGroup.rotation.y = globe.rotation.y;
        pinsGroup.rotation.x = globe.rotation.x;
      } else if (!isDragging) {
        velX *= 0.95; velY *= 0.95;
        globe.rotation.y += velX;
        globe.rotation.x += velY;
        pinsGroup.rotation.y = globe.rotation.y;
        pinsGroup.rotation.x = globe.rotation.x;
      }
      pins.forEach(({ dot, ring, phase }) => {
        const pulse = 1 + 0.35 * Math.sin(t * 2 + phase);
        dot.scale.setScalar(pulse);
        ring.material.opacity = 0.25 + 0.35 * Math.sin(t * 2 + phase);
        ring.scale.setScalar(1 + 0.6 * Math.abs(Math.sin(t + phase)));
      });
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      const w2 = mount.clientWidth, h2 = mount.clientHeight;
      camera.aspect = w2 / h2;
      camera.updateProjectionMatrix();
      renderer.setSize(w2, h2);
    };
    window.addEventListener('resize', onResize);

    return () => {
      if (stateRef.current.raf) cancelAnimationFrame(stateRef.current.raf);
      mount.removeEventListener('mousemove', onMouseMove);
      mount.removeEventListener('mousedown', onMouseDown);
      mount.removeEventListener('mouseup', onMouseUp);
      mount.removeEventListener('mouseleave', onMouseUp);
      mount.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (mount && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [dark]);

  return (
    <div className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
      <div ref={mountRef} className="w-full h-full" />
      
      {tooltip && (
        <div
          className="absolute pointer-events-none z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white/60 dark:border-slate-700/60 rounded-2xl shadow-2xl px-4 py-3 text-sm max-w-[220px] transition-all"
          style={{ left: `${Math.min(tooltip.x + 16, 300)}px`, top: `${Math.max(tooltip.y - 60, 10)}px` }}
        >
          <div className="font-bold text-slate-900 dark:text-white text-xs leading-snug mb-1">{tooltip.name}</div>
          <div className="text-cyan-600 dark:text-cyan-400 text-[9px] font-mono uppercase tracking-wider mb-1.5">{tooltip.category}</div>
          <div className="text-slate-500 dark:text-slate-400 text-[11px]">{tooltip.desc}</div>
          <div className="text-[9px] text-slate-400 mt-1.5 font-mono">Click to expand</div>
        </div>
      )}

      {clickedPin && (
        <div className="absolute inset-x-4 bottom-4 z-20">
          <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-white/60 dark:border-cyan-900/40 rounded-2xl shadow-2xl p-5 max-w-md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-[9px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-1">{clickedPin.category}</div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">{clickedPin.name}</div>
                <div className="text-slate-500 dark:text-slate-400 text-xs mt-1">{clickedPin.desc}</div>
              </div>
              <button 
                onClick={() => setClickedPin(null)} 
                className="text-slate-400 hover:text-slate-600 text-lg leading-none mt-0.5 p-1 -mr-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute top-3 left-3 text-[9px] font-mono text-slate-400 dark:text-slate-600 uppercase tracking-widest bg-white/40 dark:bg-black/20 backdrop-blur-sm px-2 py-1 rounded-lg border border-white/30 dark:border-slate-800/50">
        {PROJECT_PINS.length} Global Projects · Drag to Rotate · Click Pins
      </div>
    </div>
  );
}
