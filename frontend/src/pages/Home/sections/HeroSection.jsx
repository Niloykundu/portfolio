import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Environment } from "@react-three/drei";
import { useMemo, useRef } from "react";

function OrbitalCore() {
  const mesh = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.18;
      mesh.current.rotation.y = t * 0.32;
      mesh.current.position.y = Math.sin(t) * 0.12;
    }
  });
  return (
    <Float speed={1.6} rotationIntensity={1} floatIntensity={1.2}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1.08, 0.32, 160, 16]} />
        <meshStandardMaterial color="#7c3aed" metalness={0.7} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
      <color attach="background" args={["#120a1f"]} />
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} />
      <Environment preset="warehouse" />
      <OrbitalCore />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.9} />
    </Canvas>
  );
}

export default function HeroSection({ profile, works }) {
  const stats = useMemo(
    () => [
      { label: "Years Experience", value: profile?.experience || "10+" },
      { label: "Projects Delivered", value: works.length ? `${works.length}+` : "200+" }
    ],
    [profile?.experience, works.length]
  );

  return (
    <header className="hero">
      <div className="hero-copy" data-aos="fade-up">
        <div className="badge">Available for projects</div>
        <h1 className="hero-title">
          I craft <span>stories</span>
          <br />
          through motion
        </h1>
        <p className="lead">
          {profile?.bio ||
            "Transforming raw footage into cinematic experiences for global brands and independent creators."}
        </p>
        <div className="hero-actions">
          <a className="btn" href="#work">View Work ?</a>
          <a className="btn secondary" href="#contact">Contact Me</a>
        </div>
        <div className="stats">
          {stats.map((item) => (
            <div key={item.label} className="stat">
              <div className="stat-value">{item.value}</div>
              <div className="stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-visual" data-aos="fade-left">
        <div className="hero-panel">
          <div className="hero-panel-bar">
            <span />
            <span />
            <span />
          </div>
          <div className="hero-video">
            <div className="video-placeholder">Featured reel preview</div>
          </div>
        </div>
        <div className="hero-canvas">
          <Scene />
          <div className="glow" />
        </div>
      </div>
      <div className="scroll-hint" data-aos="fade-up" data-aos-delay="300">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </header>
  );
}
