import React, { useState, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Sphere, Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { ReactLenis, useLenis } from 'lenis/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import 'lenis/dist/lenis.css';
import { 
  ChevronRight,
  Sparkles,
  Monitor,
  MousePointer,
  Keyboard,
  Eye,
  Bot,
  Layers,
  Activity,
  Users,
  Brain,
  Zap,
  Target,
  TrendingUp,
  Shield,
  Settings,
  PencilIcon,
  FileText,
  Menu,
  X,
  ArrowRight,
  Check,
  Star,
  Globe,
  Cpu,
  Network,
  Play,
  Download,
  ChevronDown,
  Send,
  Command
} from "lucide-react";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Enhanced Lenis Provider Component
const LenisProvider = ({ children }) => {
  const lenisRef = useRef();

  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000);
    }

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, []);

  // Lenis scroll event handler
  const lenis = useLenis(({ scroll, limit, velocity, direction, progress }) => {
    // Update ScrollTrigger
    ScrollTrigger.update();
  });

  return (
    <ReactLenis 
      ref={lenisRef}
      root 
      options={{ 
        lerp: 0.1,
        duration: 1.2,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        autoRaf: false
      }}
    >
      {children}
    </ReactLenis>
  );
};

// Scroll Progress Indicator
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 z-50 origin-left"
      style={{ scaleX }}
    />
  );
};

// Interactive Particle Sphere Component
const ParticleField = ({ mouse }) => {
  const mesh = useRef();
  const [particles, setParticles] = useState(null);
  const originalPositions = useRef(null);
  const mouseInfluence = useRef({ x: 0, y: 0, strength: 0 });

  useEffect(() => {
    const particleCount = 1800; // Reduced from 2500
    const positions = new Float32Array(particleCount * 3);
    const originalPos = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    // Create perfect sphere distribution using fibonacci spiral
    const radius = 2.2; // Reduced from 3
    const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // Golden angle in radians

    for (let i = 0; i < particleCount; i++) {
      // Fibonacci sphere distribution for even particle placement
      const y = 1 - (i / (particleCount - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      const x = Math.cos(theta) * radiusAtY * radius;
      const z = Math.sin(theta) * radiusAtY * radius;
      const yPos = y * radius;

      // Store both current and original positions
      positions[i * 3] = x;
      positions[i * 3 + 1] = yPos;
      positions[i * 3 + 2] = z;

      originalPos[i * 3] = x;
      originalPos[i * 3 + 1] = yPos;
      originalPos[i * 3 + 2] = z;

      // Enhanced color gradient (deep purple to bright blue to pink)
      const normalizedY = (y + 1) / 2; // Normalize y to 0-1
      const hue = 0.7 - normalizedY * 0.4; // Purple to blue to pink
      const saturation = 0.8 + normalizedY * 0.2;
      const lightness = 0.5 + normalizedY * 0.3;
      
      const color = new THREE.Color().setHSL(hue, saturation, lightness);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Vary particle sizes for depth effect
      sizes[i] = 0.8 + Math.random() * 0.4; // Size between 0.8 and 1.2
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    originalPositions.current = originalPos;
    setParticles(geometry);
  }, []);

  useFrame((state) => {
    if (mesh.current && particles && originalPositions.current) {
      // Enhanced mouse influence interpolation
      const targetMouseX = mouse.x * 4;
      const targetMouseY = mouse.y * 4;
      const mouseActivity = Math.abs(mouse.x) + Math.abs(mouse.y);
      
      mouseInfluence.current.x += (targetMouseX - mouseInfluence.current.x) * 0.15;
      mouseInfluence.current.y += (targetMouseY - mouseInfluence.current.y) * 0.15;
      mouseInfluence.current.strength += (mouseActivity > 0.05 ? 1 : 0 - mouseInfluence.current.strength) * 0.08;

      // Enhanced sphere rotation
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.2;
      mesh.current.rotation.y += 0.008;
      mesh.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.1) * 0.1;

      const positions = particles.attributes.position.array;
      const colors = particles.attributes.color.array;
      const sizes = particles.attributes.size.array;
      const originalPos = originalPositions.current;

      for (let i = 0; i < positions.length; i += 3) {
        const originalX = originalPos[i];
        const originalY = originalPos[i + 1];
        const originalZ = originalPos[i + 2];

        // Calculate distance from mouse influence point
        const mouseDistance = Math.sqrt(
          Math.pow(originalX - mouseInfluence.current.x, 2) + 
          Math.pow(originalY - mouseInfluence.current.y, 2) + 
          Math.pow(originalZ, 2)
        );

        // Enhanced mouse interaction with stronger effect
        const maxInfluenceDistance = 4;
        const influence = Math.max(0, 1 - mouseDistance / maxInfluenceDistance) * mouseInfluence.current.strength;
        
        // Stronger deformation effect
        const pushStrength = influence * 2.5;
        const directionX = originalX - mouseInfluence.current.x;
        const directionY = originalY - mouseInfluence.current.y;
        const directionZ = originalZ;
        const directionLength = Math.sqrt(directionX * directionX + directionY * directionY + directionZ * directionZ);
        
        let deformX = 0, deformY = 0, deformZ = 0;
        if (directionLength > 0) {
          deformX = (directionX / directionLength) * pushStrength;
          deformY = (directionY / directionLength) * pushStrength;
          deformZ = (directionZ / directionLength) * pushStrength * 0.7;
        }

        // Enhanced floating animation
        const timeOffset = i * 0.01;
        const floatX = Math.sin(state.clock.elapsedTime * 0.3 + timeOffset) * 0.04;
        const floatY = Math.cos(state.clock.elapsedTime * 0.2 + timeOffset) * 0.04;
        const floatZ = Math.sin(state.clock.elapsedTime * 0.25 + timeOffset * 1.5) * 0.04;

        // Improved spring back to original position
        const springStrength = 0.12;
        const targetX = originalX + deformX + floatX;
        const targetY = originalY + deformY + floatY;
        const targetZ = originalZ + deformZ + floatZ;

        positions[i] += (targetX - positions[i]) * springStrength;
        positions[i + 1] += (targetY - positions[i + 1]) * springStrength;
        positions[i + 2] += (targetZ - positions[i + 2]) * springStrength;

        // Enhanced color animation with more vibrant interactions
        const normalizedY = (originalY + 3) / 6;
        let baseHue;
        if (normalizedY < 0.3) {
          baseHue = 0.8; // Purple
        } else if (normalizedY < 0.7) {
          baseHue = 0.6; // Blue
        } else {
          baseHue = 0.9; // Pink
        }
        
        const interactionHue = baseHue + influence * 0.3 + Math.sin(state.clock.elapsedTime + timeOffset) * 0.1;
        const color = new THREE.Color().setHSL(
          interactionHue, 
          0.8 + influence * 0.2, 
          0.5 + influence * 0.4 + Math.sin(state.clock.elapsedTime * 0.5 + timeOffset) * 0.1
        );
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;

        // Enhanced size animation
        const baseSize = 0.2 + Math.sin(state.clock.elapsedTime * 0.4 + timeOffset) * 0.15;
        const interactionSize = influence * 0.8;
        sizes[i / 3] = baseSize + interactionSize;
      }

      particles.attributes.position.needsUpdate = true;
      particles.attributes.color.needsUpdate = true;
      particles.attributes.size.needsUpdate = true;
    }
  });

  if (!particles) return null;

  return (
    <points ref={mesh}>
      <bufferGeometry attach="geometry" {...particles} />
      <pointsMaterial
        attach="material"
        vertexColors
        size={0.04}
        sizeAttenuation={true}
        transparent={true}
        opacity={0.95}
        blending={THREE.AdditiveBlending}
        alphaTest={0.001}
        depthWrite={false}
      />
    </points>
  );
};

// Enhanced Interactive Sphere Component
const InteractiveSphere = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const containerRef = useRef();
  const isInteracting = useRef(false);

  useEffect(() => {
    const handleMouseMove = (event) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
        
        setMouse({ x, y });
        isInteracting.current = true;
      }
    };

    const handleTouchMove = (event) => {
      if (containerRef.current && event.touches[0]) {
        event.preventDefault();
        const rect = containerRef.current.getBoundingClientRect();
        const touch = event.touches[0];
        const x = ((touch.clientX - rect.left) / rect.width) * 2 - 1;
        const y = -((touch.clientY - rect.top) / rect.height) * 2 + 1;
        
        setMouse({ x, y });
        isInteracting.current = true;
      }
    };

    const handleMouseEnter = () => {
      isInteracting.current = true;
    };

    const handleMouseLeave = () => {
      setMouse({ x: 0, y: 0 });
      isInteracting.current = false;
    };

    const handleTouchEnd = () => {
      setMouse({ x: 0, y: 0 });
      isInteracting.current = false;
    };

    const container = containerRef.current;
    if (container) {
      // Mouse events
      container.addEventListener('mousemove', handleMouseMove, { passive: true });
      container.addEventListener('mouseenter', handleMouseEnter, { passive: true });
      container.addEventListener('mouseleave', handleMouseLeave, { passive: true });
      
      // Touch events
      container.addEventListener('touchmove', handleTouchMove, { passive: false });
      container.addEventListener('touchstart', handleMouseEnter, { passive: true });
      container.addEventListener('touchend', handleTouchEnd, { passive: true });
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
        container.removeEventListener('touchmove', handleTouchMove);
        container.removeEventListener('touchstart', handleMouseEnter);
        container.removeEventListener('touchend', handleTouchEnd);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full cursor-none"
      style={{ touchAction: 'none' }}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        style={{ background: 'transparent' }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true,
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <Suspense fallback={null}>
          <ParticleField mouse={mouse} />
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
};

// Magnetic Button Component
const MagneticButton = ({ children, className = "", ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * 0.15;
      const deltaY = (e.clientY - centerY) * 0.15;
      
      setPosition({ x: deltaX, y: deltaY });
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    const element = ref.current;
    if (element) {
      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (element) {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <motion.button
      ref={ref}
      className={className}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

// Enhanced Premium Navbar with Floating Design
const PremiumNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  // Use Lenis scroll event
  useLenis(({ scroll }) => {
    setIsScrolled(scroll > 100);
  });

  useEffect(() => {
    // GSAP animation for header
    gsap.fromTo(headerRef.current, 
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power2.out" }
    );
  }, []);

  return (
    <>
      {/* Premium Gradient Line */}
      <div className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent z-50"></div>
      
      <motion.header 
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ease-out ${
          isScrolled 
            ? "pt-4" 
            : "pt-0"
        }`}
      >
        <motion.nav 
          className={`transition-all duration-700 ease-out ${
            isScrolled 
              ? "max-w-4xl mx-auto px-6 py-3 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-purple-500/10" 
              : "max-w-7xl mx-auto px-6 py-4 bg-black/90 backdrop-blur-lg"
          }`}
          animate={{
            scale: isScrolled ? 0.95 : 1,
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <MagneticButton className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg blur opacity-30"></div>
              </div>
              <span className="text-white font-semibold text-lg">Oven AI</span>
            </MagneticButton>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {['Features', 'Pricing', 'Docs', 'Blog', 'Company'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-lg hover:bg-white/10 transition-all duration-200 relative overflow-hidden group"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10">{item}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <MagneticButton className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors relative group">
                <span className="relative z-10">Sign in</span>
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
              </MagneticButton>
              <MagneticButton className="relative px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-medium rounded-lg overflow-hidden group">
                <span className="relative z-10">
                  <a href="https://app.useoven.com" target="_blank" rel="noopener noreferrer">
                Try for free
                  </a>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </MagneticButton>
            </div>

            {/* Mobile Menu Button */}
            <MagneticButton
              className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </MagneticButton>
          </div>
        </motion.nav>

        {/* Enhanced Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className={`md:hidden mt-4 ${
                isScrolled 
                  ? "max-w-4xl mx-auto px-6" 
                  : "max-w-7xl mx-auto px-6"
              }`}
            >
              <div className="bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
                <div className="space-y-4">
                  {['Features', 'Pricing', 'Docs', 'Blog', 'Company'].map((item, index) => (
                    <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                      className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
                    onClick={() => setIsMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                  >
                    {item}
                    </motion.a>
                ))}
                  <div className="pt-4 space-y-3 border-t border-white/10">
                    <button className="w-full px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200">
                    Sign in
                  </button>
                    <button className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                    Try for free
                  </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};

// Animated Text Component
const AnimatedText = ({ text, className = "", delay = 0 }) => {
  const words = text.split(" ");
  
  return (
    <motion.div className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          className="inline-block mr-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: delay + index * 0.1,
            ease: "easeOut"
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

// Enhanced Premium Hero Section with Interactive Sphere
const PremiumHero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    // GSAP animations for floating elements
    gsap.to(".floating-icon", {
      y: "random(-20, 20)",
      rotation: "random(-10, 10)",
      duration: "random(3, 5)",
      repeat: -1,
      yoyo: true,
      ease: "power2.inOut",
      stagger: 0.3
    });
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden hero-section">
      {/* Premium Background */}
      <div className="absolute inset-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20"></div>
        
        {/* Interactive Particle Sphere Background */}
        <div className="absolute inset-0 opacity-60">
          <InteractiveSphere />
        </div>
        
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cdefs%3E%3Cpattern%20id=%22grid%22%20width=%2260%22%20height=%2260%22%20patternUnits=%22userSpaceOnUse%22%3E%3Cpath%20d=%22M%2060%200%20L%200%200%200%2060%22%20fill=%22none%22%20stroke=%22rgba(255,255,255,0.03)%22%20stroke-width=%221%22/%3E%3C/pattern%3E%3C/defs%3E%3Crect%20width=%22100%25%22%20height=%22100%25%22%20fill=%22url(%23grid)%22/%3E%3C/svg%3E')] opacity-50"></div>
        
        {/* Floating Computer Use Icons */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="floating-icon absolute top-1/4 left-1/4 text-purple-400 opacity-20">
            <Monitor className="w-16 h-16" />
          </div>
          <div className="floating-icon absolute top-1/3 right-1/4 text-blue-400 opacity-20">
            <MousePointer className="w-12 h-12" />
          </div>
          <div className="floating-icon absolute bottom-1/3 left-1/5 text-pink-400 opacity-20">
            <Keyboard className="w-14 h-14" />
          </div>
        </div>
        
        {/* Floating Orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 10
          }}
        />
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 max-w-6xl mx-auto px-6 text-center"
        style={{ y, opacity }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full mb-8 group"
        >
          {/* H Logo */}
          <motion.div 
            className="relative w-6 h-6 flex items-center justify-center"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded blur-sm opacity-50"></div>
            <div className="relative bg-gradient-to-br from-green-400 to-emerald-600 rounded px-1.5 py-0.5">
              <span className="text-black font-bold text-xs">H</span>
            </div>
          </motion.div>
          <span className="text-sm text-gray-300">Powered by Heuris Labs</span>
        </motion.div>

        {/* Main Headline */}
        <AnimatedText
          text="Self-Evolving AI Agents"
          className="text-5xl md:text-7xl font-bold text-white mb-6"
          delay={0.2}
        />

        {/* Gradient Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-6"
        >
          Build Your AI Workforce in Minutes
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-12"
        >
          Deploy specialized AI agents that see, click, and type like humans. 
          Automate any task across any application without APIs or integrations.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
            <MagneticButton className="gradient-button group px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium rounded-xl hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-300 flex items-center space-x-2">
              <a href="https://app.useoven.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
            <span>Start Building</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </MagneticButton>
            <MagneticButton className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300 flex items-center space-x-2">
            <Play className="w-5 h-5" />
            <span>Watch Demo</span>
            </MagneticButton>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="mt-16 flex items-center justify-center space-x-8 text-gray-500"
        >
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="ml-2 text-sm">5.0 from 1000+ teams</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-gray-400"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Custom Cursor Component
const CustomCursor = () => {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [cursorVariant, setCursorVariant] = useState('default');
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    
    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.closest('button') ||
        target.closest('a') ||
        window.getComputedStyle(target).cursor === 'pointer';
      
      setIsPointer(isInteractive);
      
      // Check for specific elements to apply special cursor styles
      if (target.closest('.gradient-button')) {
        setCursorVariant('gradient');
      } else if (target.closest('.tool-example')) {
        setCursorVariant('tool');
      } else if (target.closest('.glass-input')) {
        setCursorVariant('text');
      } else if (target.closest('.hero-section')) {
        setCursorVariant('hero');
      } else if (target.closest('.chat-section')) {
        setCursorVariant('chat');
      } else if (target.closest('.features-section')) {
        setCursorVariant('features');
      } else if (target.closest('.cta-section')) {
        setCursorVariant('cta');
      } else if (target.closest('.footer-section')) {
        setCursorVariant('footer');
      } else {
        setCursorVariant('default');
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);
  
  return (
    <>
      {/* Custom Pointer Cursor */}
      <motion.div
        className="fixed pointer-events-none z-[100]"
        animate={{
          x: cursorPos.x,
          y: cursorPos.y,
          scale: isClicking ? 0.9 : 1,
          rotate: isPointer ? -5 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 800,
          damping: 30,
          mass: 0.2,
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          style={{ 
            transform: 'translate(-2px, -2px)',
            filter: cursorVariant === 'gradient' ? 'drop-shadow(0 0 6px rgba(147, 51, 234, 0.5))' :
                    cursorVariant === 'tool' ? 'drop-shadow(0 0 6px rgba(34, 197, 94, 0.5))' :
                    cursorVariant === 'hero' ? 'drop-shadow(0 0 6px rgba(168, 85, 247, 0.5))' :
                    cursorVariant === 'chat' ? 'drop-shadow(0 0 6px rgba(34, 211, 238, 0.5))' :
                    cursorVariant === 'features' ? 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.5))' :
                    cursorVariant === 'cta' ? 'drop-shadow(0 0 6px rgba(236, 72, 153, 0.5))' :
                    cursorVariant === 'footer' ? 'drop-shadow(0 0 6px rgba(107, 114, 128, 0.5))' :
                    'drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))'
          }}
        >
          <defs>
            <linearGradient id="pointer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={
                cursorVariant === 'gradient' ? '#9333ea' :
                cursorVariant === 'tool' ? '#22c55e' :
                cursorVariant === 'text' ? '#3b82f6' :
                cursorVariant === 'hero' ? '#a855f7' :
                cursorVariant === 'chat' ? '#22d3ee' :
                cursorVariant === 'features' ? '#10b981' :
                cursorVariant === 'cta' ? '#ec4899' :
                cursorVariant === 'footer' ? '#6b7280' :
                '#ffffff'
              } />
              <stop offset="100%" stopColor={
                cursorVariant === 'gradient' ? '#3b82f6' :
                cursorVariant === 'tool' ? '#10b981' :
                cursorVariant === 'text' ? '#06b6d4' :
                cursorVariant === 'hero' ? '#6366f1' :
                cursorVariant === 'chat' ? '#0ea5e9' :
                cursorVariant === 'features' ? '#34d399' :
                cursorVariant === 'cta' ? '#f97316' :
                cursorVariant === 'footer' ? '#4b5563' :
                '#e5e5e5'
              } />
            </linearGradient>
            <linearGradient id="pointer-gradient-dark" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={
                cursorVariant === 'gradient' ? '#7c3aed' :
                cursorVariant === 'tool' ? '#16a34a' :
                cursorVariant === 'text' ? '#2563eb' :
                cursorVariant === 'hero' ? '#6366f1' :
                cursorVariant === 'chat' ? '#0ea5e9' :
                cursorVariant === 'features' ? '#34d399' :
                cursorVariant === 'cta' ? '#f97316' :
                cursorVariant === 'footer' ? '#4b5563' :
                '#a3a3a3'
              } />
              <stop offset="100%" stopColor={
                cursorVariant === 'gradient' ? '#2563eb' :
                cursorVariant === 'tool' ? '#059669' :
                cursorVariant === 'text' ? '#0891b2' :
                cursorVariant === 'hero' ? '#6366f1' :
                cursorVariant === 'chat' ? '#0ea5e9' :
                cursorVariant === 'features' ? '#34d399' :
                cursorVariant === 'cta' ? '#f97316' :
                cursorVariant === 'footer' ? '#4b5563' :
                '#737373'
              } />
            </linearGradient>
          </defs>
          
          {/* Pointer Shape */}
          <path
            d="M5.5 3.5L19 12L12 14L8.5 20.5L5.5 3.5Z"
            fill="url(#pointer-gradient)"
            stroke="url(#pointer-gradient-dark)"
            strokeWidth="1"
            strokeLinejoin="round"
            opacity={isPointer ? 1 : 0.9}
          />
          
          {/* Inner highlight for depth */}
          <path
            d="M7 5L15 11L11 12.5L9 16L7 5Z"
            fill="white"
            opacity={0.3}
          />
        </svg>
        
        {/* Click ripple effect */}
        <motion.div
          className="absolute top-4 left-4"
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: isClicking ? [0, 2.5] : 0,
            opacity: isClicking ? [0.5, 0] : 0,
          }}
          transition={{ duration: 0.4 }}
        >
          <div className={`w-3 h-3 rounded-full ${
            cursorVariant === 'gradient' ? 'bg-purple-400' :
            cursorVariant === 'tool' ? 'bg-green-400' :
            cursorVariant === 'text' ? 'bg-blue-400' :
            cursorVariant === 'hero' ? 'bg-indigo-400' :
            cursorVariant === 'chat' ? 'bg-sky-400' :
            cursorVariant === 'features' ? 'bg-emerald-400' :
            cursorVariant === 'cta' ? 'bg-orange-400' :
            cursorVariant === 'footer' ? 'bg-gray-400' :
            'bg-white'
          }`} />
        </motion.div>
      </motion.div>
      
      {/* Trailing effect for movement */}
      <motion.div
        className="fixed pointer-events-none z-[99]"
        animate={{
          x: cursorPos.x,
          y: cursorPos.y,
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
          mass: 0.5,
        }}
      >
        <div 
          className={`w-1 h-1 rounded-full opacity-30 ${
            cursorVariant === 'gradient' ? 'bg-purple-400' :
            cursorVariant === 'tool' ? 'bg-green-400' :
            cursorVariant === 'text' ? 'bg-blue-400' :
            cursorVariant === 'hero' ? 'bg-indigo-400' :
            cursorVariant === 'chat' ? 'bg-sky-400' :
            cursorVariant === 'features' ? 'bg-emerald-400' :
            cursorVariant === 'cta' ? 'bg-orange-400' :
            cursorVariant === 'footer' ? 'bg-gray-400' :
            'bg-white'
          }`}
          style={{ transform: 'translate(8px, 8px)' }}
        />
      </motion.div>
    </>
  );
};

// Interactive Chatbox Section
const InteractiveChatbox = () => {
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedExample, setSelectedExample] = useState(null);
  const inputRef = useRef(null);
  const sectionRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.8]);
  
  const examples = [
    {
      icon: Globe,
      text: "Use @playwright tool to automate web testing across all browsers",
      color: "from-purple-500 to-pink-500",
      tool: "@playwright",
      shimmer: true
    },
    {
      icon: Brain,
      text: "Use @sequential-thinking to solve complex multi-step problems",
      color: "from-blue-500 to-cyan-500",
      tool: "@sequential-thinking",
      pulse: true
    },
    {
      icon: Monitor,
      text: "Use @computer-use tool to control any desktop application",
      color: "from-green-500 to-emerald-500",
      tool: "@computer-use",
      glow: true
    },
    {
      icon: Zap,
      text: "Use @api-integration to connect and sync data between services",
      color: "from-orange-500 to-red-500",
      tool: "@api-integration",
      spark: true
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      window.location.href = 'https://app.useoven.com';
    }
  };

  const handleExampleClick = (example) => {
    if (isTyping) return;
    
    setSelectedExample(example);
    setInputValue("");
    setIsTyping(true);
    
    // Clear any existing typing
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    
    // Simulate typing effect with variable speed
    let currentIndex = 0;
    const typeChar = () => {
      if (currentIndex <= example.text.length) {
        setInputValue(example.text.substring(0, currentIndex));
        currentIndex++;
        
        // Variable typing speed for more natural effect
        const nextDelay = example.text[currentIndex - 1] === ' ' ? 50 : 20 + Math.random() * 30;
        setTimeout(typeChar, nextDelay);
      } else {
        setIsTyping(false);
        inputRef.current?.focus();
      }
    };
    
    setTimeout(typeChar, 100);
  };

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden chat-section">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <motion.div 
        className="relative z-10 max-w-4xl mx-auto px-6"
        style={{ opacity, scale }}
      >
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Try It Now
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-xl text-gray-400"
          >
            Describe any task and see the magic happen
          </motion.p>
        </div>

        {/* Liquid Glass Chatbox */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative group"
        >
          {/* Liquid Glass Effect Container */}
          <motion.div 
            className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity duration-500"
            animate={{
              background: [
                "linear-gradient(to right, #9333ea, #3b82f6, #9333ea)",
                "linear-gradient(to right, #3b82f6, #9333ea, #3b82f6)",
                "linear-gradient(to right, #9333ea, #3b82f6, #9333ea)"
              ]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          
          <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl overflow-hidden">
            {/* Shimmer effect */}
            <motion.div
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent"
              animate={{ translateX: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            />
            {/* Input Form */}
            <form onSubmit={handleSubmit} className="relative">
              <motion.div 
                className="relative"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="What would you like to automate?"
                  className="glass-input w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-white/30 transition-all duration-300 pr-16"
                  disabled={isTyping}
                />
                <motion.button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 disabled:opacity-50 hover:brightness-110"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  disabled={!inputValue.trim() || isTyping}
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </motion.div>
            </form>

            {/* Example Prompts */}
            <div className="mt-6 space-y-3">
              <p className="text-sm text-gray-400 mb-4 flex items-center gap-2">
                <Command className="w-4 h-4" />
                Try these examples:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {examples.map((example, index) => {
                  const Icon = example.icon;
                  return (
                    <motion.button
                      key={index}
                      onClick={() => handleExampleClick(example)}
                      className={`tool-example group relative p-4 bg-white/5 border border-white/10 rounded-lg text-left hover:border-white/20 transition-all duration-300 overflow-hidden ${
                        selectedExample === example ? 'border-white/30 bg-white/10' : ''
                      }`}
                      initial={{ opacity: 0, x: -20, rotateX: -15 }}
                      whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
                      transition={{ 
                        duration: 0.6, 
                        delay: 0.3 + index * 0.1,
                        type: "spring",
                        stiffness: 100
                      }}
                      viewport={{ once: true }}
                      whileHover={{ 
                        scale: 1.02,
                        y: -2,
                        transition: { duration: 0.2 }
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Multiple gradient layers for depth */}
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-r ${example.color} opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                        whileHover={{
                          opacity: [0.1, 0.2, 0.1],
                          transition: { duration: 2, repeat: Infinity }
                        }}
                      />
                      
                      {/* Shimmer effect for selected */}
                      {selectedExample === example && (
                        <motion.div
                          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          animate={{ translateX: ['-100%', '100%'] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        />
                      )}
                      
                      {/* Glow effect */}
                      {example.glow && (
                        <motion.div
                          className="absolute inset-0 bg-green-500/20 rounded-lg blur-xl"
                          animate={{ opacity: [0, 0.3, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                      
                      {/* Pulse effect */}
                      {example.pulse && (
                        <motion.div
                          className="absolute inset-0 border-2 border-blue-500/30 rounded-lg"
                          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                      
                      <div className="relative flex items-start gap-3">
                        <motion.div 
                          className={`relative p-2 bg-gradient-to-r ${example.color} rounded-lg`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          {/* Icon background animation */}
                          {example.spark && (
                            <motion.div
                              className="absolute inset-0 bg-orange-400/30 rounded-lg blur"
                              animate={{ scale: [1, 1.2, 1] }}
                              transition={{ duration: 1, repeat: Infinity }}
                            />
                          )}
                          <Icon className="w-4 h-4 text-white relative z-10" />
                        </motion.div>
                        <div className="flex-1">
                          <motion.span 
                            className="text-sm text-gray-300 group-hover:text-white transition-colors duration-300 block"
                            initial={{ opacity: 0.8 }}
                            whileHover={{ opacity: 1 }}
                          >
                            Use <span className={`font-mono font-semibold bg-gradient-to-r ${example.color} bg-clip-text text-transparent`}>
                              {example.tool}
                            </span> {example.text.split(example.tool)[1]}
                          </motion.span>
                          
                          {/* Typing indicator when selected */}
                          {selectedExample === example && isTyping && (
                            <motion.div className="flex gap-1 mt-1">
                              {[0, 1, 2].map((i) => (
                                <motion.div
                                  key={i}
                                  className="w-1 h-1 bg-white/50 rounded-full"
                                  animate={{ opacity: [0.3, 1, 0.3] }}
                                  transition={{ 
                                    duration: 1.4, 
                                    repeat: Infinity, 
                                    delay: i * 0.2 
                                  }}
                                />
                              ))}
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Press Enter Hint */}
            <motion.div 
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.5 }}
            >
              <p className="text-sm text-gray-400">
                Press <kbd className="px-2 py-1 bg-white/10 border border-white/20 rounded text-xs text-white">Enter</kbd> to launch Oven AI
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute -top-10 -left-10 w-20 h-20 bg-purple-600/20 rounded-full blur-2xl"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-10 -right-10 w-24 h-24 bg-blue-600/20 rounded-full blur-2xl"
          animate={{
            y: [0, 20, 0],
            x: [0, -10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </motion.div>
    </section>
  );
};

// Enhanced Feature Card Component with GSAP
const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const element = cardRef.current;
    if (!element) return;

    gsap.fromTo(element, 
      { 
        opacity: 0, 
        y: 50,
        scale: 0.9
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className="group relative"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300">
        <MagneticButton className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-7 h-7 text-white" />
          </MagneticButton>
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

// Enhanced Premium Features Section
const PremiumFeatures = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    gsap.fromTo(element.querySelectorAll('.feature-header'), 
      { 
        opacity: 0, 
        y: 50 
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  const features = [
    {
      icon: Eye,
      title: "Computer Vision",
      description: "AI that sees and understands any interface, just like a human would."
    },
    {
      icon: MousePointer,
      title: "Precise Control",
      description: "Click, drag, type, and navigate with pixel-perfect accuracy."
    },
    {
      icon: Brain,
      title: "Intelligent Agents",
      description: "Self-learning AI that improves with every interaction."
    },
    {
      icon: Layers,
      title: "Multi-App Workflows",
      description: "Orchestrate complex tasks across multiple applications seamlessly."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption and compliance for your peace of mind."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Execute tasks 10x faster than manual processes."
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 relative features-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            className="feature-header text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Built for the Future of Work
          </motion.h2>
          <motion.p
            className="feature-header text-xl text-gray-400 max-w-3xl mx-auto"
          >
            Revolutionary technology that transforms how businesses operate
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              {...feature}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Enhanced Premium CTA Section
const PremiumCTA = () => {
  const ctaRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  useEffect(() => {
    const element = ctaRef.current;
    if (!element) return;

    gsap.fromTo(element.querySelectorAll('.cta-content'), 
      { 
        opacity: 0, 
        y: 50 
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, []);

  return (
    <section ref={ctaRef} className="py-24 relative cta-section">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
      <motion.div className="relative z-10 max-w-4xl mx-auto px-6 text-center" style={{ y }}>
        <motion.h2
          className="cta-content text-4xl md:text-5xl font-bold text-white mb-6"
        >
          Ready to Transform Your Business?
        </motion.h2>
        <motion.p
          className="cta-content text-xl text-gray-400 mb-12"
        >
          Join thousands of teams already using Oven AI to scale their operations
        </motion.p>
        <motion.div
          className="cta-content flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton className="group px-8 py-4 bg-white text-gray-900 font-medium rounded-xl hover:shadow-2xl hover:shadow-white/20 transition-all duration-300 flex items-center space-x-2">
            <a href="https://app.useoven.com" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2">
            <span>Get Started Free</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </MagneticButton>
          <MagneticButton className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-all duration-300">
            Schedule Demo
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Enhanced Premium Footer
const PremiumFooter = () => {
  return (
    <footer className="py-16 border-t border-white/10 footer-section">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and mission */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-semibold text-xl">Oven AI</span>
            </div>
            <p className="text-gray-400 text-sm">Self-Evolving AI Agents to automate any task.</p>
          </div>

          {/* Links */}
          <div className="md:col-span-3 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Integrations</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Changelog</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">About Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Documentation</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">API Status</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-3">
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Privacy Policy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white text-sm transition">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Oven AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

// Main Enhanced Component
const PremiumLandingPage = () => {
  return (
    <LenisProvider>
      <div className="min-h-screen bg-black text-white cursor-none">
        <ScrollProgress />
        <CustomCursor />
        <PremiumNavbar />
        <PremiumHero />
        <InteractiveChatbox />
        <PremiumFeatures />
        <PremiumCTA />
        <PremiumFooter />
      </div>
    </LenisProvider>
  );
};

export default PremiumLandingPage;
