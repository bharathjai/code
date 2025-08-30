"use client";

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useFbx } from '@react-three/drei';

function Model() {
  const fbx = useFbx('/model.fbx');
  const modelRef = useRef<THREE.Group>(null!);

  useFrame(() => {
    if (modelRef.current) {
        modelRef.current.rotation.y += 0.005;
    }
  });

  return <primitive object={fbx} ref={modelRef} scale={0.01} />;
}

export default function Scene() {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-0">
        <Canvas>
        <Suspense fallback={null}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[0, 10, 5]} intensity={2} />
            <Model />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
        </Canvas>
    </div>
  );
}
