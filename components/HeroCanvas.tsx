"use client";

import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center, Float, Sparkles, Stars, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const HAS_CUSTOM_MODEL = true; // flip to true once public/models/core.glb exists

class ModelErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}

function useReducedMotionPreference() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  return reduced;
}

function CameraRig({ reduced }: { reduced: boolean }) {
  const { camera, pointer } = useThree();

  useFrame(() => {
    if (reduced) {
      return;
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.x * 0.55, 0.045, 1);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, pointer.y * 0.32, 0.045, 1);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function ReactorCore({ reduced }: { reduced: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (reduced) {
      return;
    }

    const time = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.18;
      groupRef.current.rotation.x = Math.sin(time * 0.4) * 0.08;
    }

    if (innerRef.current) {
      const scale = 1 + Math.sin(time * 2.2) * 0.04;
      innerRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={reduced ? 0 : 0.32} floatIntensity={reduced ? 0 : 0.38}>
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[1.05, 2]} />
          <meshStandardMaterial color="#15112d" emissive="#6C63FF" emissiveIntensity={1.4} roughness={0.25} metalness={0.82} />
        </mesh>
        <mesh scale={1.32}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial color="#00FFCC" transparent opacity={0.12} wireframe />
        </mesh>
      </Float>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.012, 12, 180]} />
        <meshBasicMaterial color="#00FFCC" transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[1.08, 0.18, 0.55]}>
        <torusGeometry args={[2.24, 0.01, 12, 180]} />
        <meshBasicMaterial color="#6C63FF" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[0.42, 1.15, 0.28]}>
        <torusGeometry args={[2.85, 0.008, 12, 180]} />
        <meshBasicMaterial color="#FF4D6D" transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

function CoreModel({ reduced }: { reduced: boolean }) {
  const { scene } = useGLTF("/models/core.glb");
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh && child.material) {
        const mat = child.material as THREE.MeshStandardMaterial;
        if ("emissive" in mat) {
          mat.emissiveIntensity = Math.max(mat.emissiveIntensity ?? 1, 1.2);
        }
      }
    });
  }, [scene]);

  useFrame((state) => {
    if (reduced || !groupRef.current) {
      return;
    }

    const time = state.clock.elapsedTime;
    groupRef.current.rotation.y = time * 0.18;
    groupRef.current.rotation.x = Math.sin(time * 0.4) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={reduced ? 0 : 0.32} floatIntensity={reduced ? 0 : 0.38}>
        <Center>
          <primitive object={scene} scale={1.4} />
        </Center>
      </Float>
    </group>
  );
}

if (HAS_CUSTOM_MODEL) {
  useGLTF.preload("/models/core.glb");
}

function HeroCore({ reduced }: { reduced: boolean }) {
  if (!HAS_CUSTOM_MODEL) {
    return <ReactorCore reduced={reduced} />;
  }

  return (
    <ModelErrorBoundary fallback={<ReactorCore reduced={reduced} />}>
      <Suspense fallback={<ReactorCore reduced={reduced} />}>
        <CoreModel reduced={reduced} />
      </Suspense>
    </ModelErrorBoundary>
  );
}

function ShardField({ reduced }: { reduced: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const shards = useMemo(
    () =>
      Array.from({ length: 68 }, (_, index) => {
        const radius = 3.2 + Math.random() * 4.4;
        const angle = (index / 68) * Math.PI * 2 + Math.random() * 0.65;
        const y = (Math.random() - 0.5) * 4.2;

        return {
          position: new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius),
          rotation: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
          scale: 0.12 + Math.random() * 0.32,
          speed: 0.04 + Math.random() * 0.07
        };
      }),
    []
  );

  useEffect(() => {
    const mesh = meshRef.current;

    if (!mesh) {
      return;
    }

    shards.forEach((shard, index) => {
      dummy.position.copy(shard.position);
      dummy.rotation.copy(shard.rotation);
      dummy.scale.setScalar(shard.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
  }, [dummy, shards]);

  useFrame((state) => {
    const mesh = meshRef.current;

    if (!mesh || reduced) {
      return;
    }

    const time = state.clock.elapsedTime;

    shards.forEach((shard, index) => {
      const angle = Math.atan2(shard.position.z, shard.position.x) + time * shard.speed;
      const radius = Math.hypot(shard.position.x, shard.position.z);
      dummy.position.set(Math.cos(angle) * radius, shard.position.y + Math.sin(time + index) * 0.05, Math.sin(angle) * radius);
      dummy.rotation.set(shard.rotation.x + time * 0.13, shard.rotation.y + time * 0.19, shard.rotation.z);
      dummy.scale.setScalar(shard.scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, shards.length]}>
      <tetrahedronGeometry args={[0.58, 0]} />
      <meshStandardMaterial color="#F0EEE6" emissive="#6C63FF" emissiveIntensity={0.45} roughness={0.42} metalness={0.7} />
    </instancedMesh>
  );
}

function Scene() {
  const reduced = useReducedMotionPreference();

  return (
    <>
      <color attach="background" args={["#04040A"]} />
      <fog attach="fog" args={["#04040A", 7, 16]} />
      <ambientLight intensity={0.58} />
      <pointLight position={[2.6, 2.2, 3.4]} intensity={3.4} color="#6C63FF" />
      <pointLight position={[-3.2, -1.6, 2.4]} intensity={2.4} color="#00FFCC" />
      <pointLight position={[0, 3.4, -3.5]} intensity={1.8} color="#FF4D6D" />
      <CameraRig reduced={reduced} />
      <group position={[1.65, -0.18, 0]} rotation={[0.08, -0.28, 0]}>
        <HeroCore reduced={reduced} />
        <ShardField reduced={reduced} />
      </group>
      {!reduced ? (
        <>
          <Sparkles count={140} size={1.1} scale={[9, 5, 7]} speed={0.32} opacity={0.45} color="#00FFCC" />
          <Stars radius={55} depth={28} count={900} factor={3} saturation={0.5} fade speed={0.35} />
        </>
      ) : null}
    </>
  );
}

export default function HeroCanvas() {
  return (
    <Canvas camera={{ position: [0, 0.25, 7.2], fov: 44 }} dpr={[1, 1.7]} gl={{ antialias: true, alpha: false }}>
      <Scene />
    </Canvas>
  );
}
