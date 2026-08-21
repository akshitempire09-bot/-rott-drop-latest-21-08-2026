import { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const mouse = { x: 0, y: 0 };

function scrollProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, window.scrollY / max) : 0;
}

function RotBlob() {
  const group = useRef();
  const ring1 = useRef();
  const ring2 = useRef();

  useFrame((state, delta) => {
    const p = scrollProgress();
    const t = state.clock.elapsedTime;
    const vw = state.viewport.width;
    const maxX = Math.max(0, vw / 2 - 1.4);

    const g = group.current;
    g.position.x += (Math.cos(p * Math.PI) * Math.min(2.4, maxX) - g.position.x) * 0.06;
    g.position.y += (Math.sin(p * Math.PI * 2) * 0.7 + Math.sin(t * 0.6) * 0.15 - g.position.y) * 0.06;
    g.rotation.y = t * 0.18 + p * 5;
    g.rotation.z = p * 1.6;
    const s = 1 + Math.sin(p * Math.PI) * 0.25;
    g.scale.setScalar(s);

    ring1.current.rotation.x = t * 0.4 + p * 3;
    ring1.current.rotation.y = t * 0.2;
    ring2.current.rotation.x = -t * 0.3 + 1.2;
    ring2.current.rotation.z = t * 0.25 + p * 2;
  });

  return (
    <group ref={group} position={[2.4, 0, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.45, 24]} />
        <MeshDistortMaterial
          color="#1a1a1a"
          metalness={0.96}
          roughness={0.08}
          distort={0.45}
          speed={2.4}
          emissive="#2d004d"
          emissiveIntensity={0.2}
        />
      </mesh>
      <mesh ref={ring1}>
        <torusGeometry args={[2.25, 0.012, 8, 140]} />
        <meshBasicMaterial color="#9D00FF" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2}>
        <torusGeometry args={[2.6, 0.008, 8, 140]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

function Particles({ count = 800 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi) - 3;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    const p = scrollProgress();
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x = p * 1.2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#9D00FF"
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Rig() {
  useFrame((state) => {
    const cam = state.camera;
    cam.position.x += (mouse.x * 0.7 - cam.position.x) * 0.04;
    cam.position.y += (-mouse.y * 0.45 - cam.position.y) * 0.04;
    cam.lookAt(0, 0, 0);
  });
  return null;
}

export default function Scene3D() {
  useEffect(() => {
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" data-testid="scene-3d">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 4, 5]} intensity={60} color="#9D00FF" />
        <pointLight position={[-5, -3, 4]} intensity={25} color="#ffffff" />
        <pointLight position={[0, -5, -3]} intensity={40} color="#5900b3" />
        <RotBlob />
        <Particles />
        <Rig />
        <Environment resolution={128}>
          <Lightformer intensity={5} position={[0, 3, 2]} scale={[7, 3, 1]} color="#9D00FF" />
          <Lightformer intensity={7} position={[-4, 0, 3]} scale={[3, 9, 1]} color="#ffffff" />
          <Lightformer intensity={4} position={[4, -2, -2]} scale={[5, 3, 1]} color="#5900b3" />
          <Lightformer intensity={2} position={[0, -4, 1]} scale={[9, 2, 1]} color="#ff4dff" />
        </Environment>
      </Canvas>
    </div>
  );
}
