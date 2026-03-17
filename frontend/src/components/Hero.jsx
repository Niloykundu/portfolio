import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Environment } from "@react-three/drei";
import { useMemo, useRef } from "react";

function OrbitalCore() {
  const mesh = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (mesh.current) {
      mesh.current.rotation.x = t * 0.2;
      mesh.current.rotation.y = t * 0.4;
      mesh.current.position.y = Math.sin(t) * 0.15;
    }
  });
  return (
    <Float speed={2} rotationIntensity={1.2} floatIntensity={1.4}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1.1, 0.35, 180, 16]} />
        <meshStandardMaterial color="#f97316" metalness={0.6} roughness={0.2} />
      </mesh>
    </Float>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 45 }}>
      <color attach="background" args={["#0b0f1a"]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 4]} intensity={1.1} />
      <Environment preset="warehouse" />
      <OrbitalCore />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.5} />
    </Canvas>
  );
}

export default function Hero({ profile, works, heroVideo }) {
  const stats = useMemo(
    () => [
      { label: "Projects", value: works.length },
      { label: "Specialty", value: "Story-driven edits" },
      { label: "Delivery", value: "48-72h" }
    ],
    [works.length]
  );

  return (
    <header className="hero">
      <div className="hero-copy" data-aos="fade-up">
        <p className="eyebrow">Cinematic Video Editor</p>
        <h1>{profile?.name || "Video Editor"} shaping stories into motion.</h1>
        <p className="lead">
          {profile?.bio ||
            "I craft cinematic edits, motion-driven reels, and branded narratives that keep audiences watching."}
        </p>
        <div className="hero-actions">
          <a className="btn" href="#contact">Book a project</a>
          <a className="btn ghost" href="#work">View work</a>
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
        <div className="hero-video">
          {heroVideo ? (
            <video src={heroVideo.mediaUrl} controls playsInline />
          ) : (
            <div className="video-placeholder">
              Upload a featured video from the admin panel to show here.
            </div>
          )}
        </div>
        <div className="hero-canvas">
          <Scene />
          <div className="glow" />
        </div>
      </div>
    </header>
  );
}
