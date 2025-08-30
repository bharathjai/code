
"use client";

import { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useFBX } from '@react-three/drei';
import dynamic from 'next/dynamic';

function Model() {
  const fbx = useFBX('/model.fbx');
  const modelRef = useRef<THREE.Group>(null!);

  useFrame(() => {
    if (modelRef.current) {
        modelRef.current.rotation.y += 0.005;
    }
  });

  return <primitive object={fbx} ref={modelRef} scale={0.01} />;
}

function SceneComponent() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  if (!isClient) {
    return null;
  }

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

// Even though the dynamic import with ssr:false should handle this,
// the error persists. We will make the component itself client-side safe.
const Scene = dynamic(() => Promise.resolve(SceneComponent), {
    ssr: false,
});

export default Scene;
