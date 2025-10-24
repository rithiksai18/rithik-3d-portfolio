// src/App.jsx

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import './App.css';

// This is your spinning cube component
function SpinningCube() {
  // useRef lets us access the 3D object directly
  const cubeRef = useRef();

  // useFrame runs on every single frame (60 times per second)
  useFrame((state, delta) => {
    // This line makes the cube spin
    cubeRef.current.rotation.x += delta * 0.5;
    cubeRef.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh ref={cubeRef}>
      <boxGeometry args={[2, 2, 2]} />
      <meshStandardMaterial color="#8e44ad" />
    </mesh>
  );
}

// This is your main App component
export default function App() {
  return (
    <Canvas>
      {/* This gives a soft white light to the whole scene */}
      <ambientLight intensity={1.5} />

      {/* This is like a spotlight */}
      <pointLight position={[10, 10, 10]} />

      {/* This is the spinning cube we made */}
      <SpinningCube />

      {/* This is the text from your "Level 1" content */}
      <Text
        position={[0, 2.5, 0]} // Position it just above the cube
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        I am Kona Rithik Sai Kumar...
      </Text>

      {/* These controls let you orbit around the scene with your mouse */}
      <OrbitControls />
    </Canvas>
  );
}