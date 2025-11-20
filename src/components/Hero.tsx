import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Calendar, AlertCircle, ArrowRight } from 'lucide-react';
import * as THREE from 'three';

// 3D X-Ray Bin Component
const XRayBin = () => {
  const meshRef = useRef<THREE.Group>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useFrame((state) => {
    if (meshRef.current) {
      // Smooth rotation based on time
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      
      // Tilt based on mouse position
      meshRef.current.rotation.x = mousePosition.y * 0.3;
      meshRef.current.rotation.z = mousePosition.x * 0.2;
    }
  });

  // Handle mouse move for interaction
  if (typeof window !== 'undefined') {
    window.addEventListener('mousemove', (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      });
    });
  }

  return (
    <group ref={meshRef}>
      {/* Main Bin Container */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.8, 3, 32]} />
        <meshStandardMaterial
          color="#00a88b"
          transparent
          opacity={0.3}
          metalness={0.8}
          roughness={0.2}
          wireframe={false}
        />
      </mesh>

      {/* Inner recyclables - bottles */}
      <mesh position={[-0.5, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 1.5, 16]} />
        <meshStandardMaterial color="#4dcab5" metalness={0.6} roughness={0.4} />
      </mesh>

      <mesh position={[0.5, -0.3, 0.3]}>
        <cylinderGeometry args={[0.12, 0.12, 1.2, 16]} />
        <meshStandardMaterial color="#1abba0" metalness={0.6} roughness={0.4} />
      </mesh>

      <mesh position={[0, 0.5, -0.4]}>
        <cylinderGeometry args={[0.18, 0.18, 1.8, 16]} />
        <meshStandardMaterial color="#80d9ca" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Recyclable items - cans */}
      <mesh position={[0.3, -0.5, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.6, 16]} />
        <meshStandardMaterial color="#b3e8df" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Outline/wireframe effect */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.5, 1.8, 3, 32]} />
        <meshBasicMaterial color="#00a88b" wireframe opacity={0.5} transparent />
      </mesh>

      {/* Floating particles */}
      {[...Array(20)].map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 3,
            (Math.random() - 0.5) * 3,
            (Math.random() - 0.5) * 3,
          ]}
        >
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial
            color="#4dcab5"
            emissive="#4dcab5"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#00a88b" />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#1abba0" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            color="#4dcab5"
          />
          <XRayBin />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 z-10" />

      {/* Content */}
      <div className="relative z-20 h-full flex items-center justify-center px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-gradient glow-effect">Disposal You Can Verify.</span>
              <br />
              <span className="text-white">Trust You Can See.</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Every disposal recorded. Every step tracked. Complete transparency in waste management.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <a
                href="#contact"
                className="group relative px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-2xl shadow-primary-500/50 flex items-center space-x-2"
              >
                <Calendar size={24} />
                <span>Schedule Pickup</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="tel:+1234567890"
                className="group px-8 py-4 bg-accent-500 hover:bg-accent-600 text-white rounded-full font-semibold text-lg transition-all hover:scale-105 shadow-2xl shadow-accent-500/50 flex items-center space-x-2 animate-pulse-slow"
              >
                <AlertCircle size={24} />
                <span>Emergency Service</span>
              </a>
            </motion.div>

            {/* Trust Indicator */}
            <motion.div
              className="mt-16 flex items-center justify-center space-x-8 text-sm text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse" />
                <span>ISO Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse" />
                <span>Video Verified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse" />
                <span>24/7 Service</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
      >
        <div className="w-6 h-10 border-2 border-primary-500 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary-500 rounded-full animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
