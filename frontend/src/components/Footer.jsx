export default function Footer({ profile }) {
  return (
    <footer className="footer">
      <span>© {new Date().getFullYear()} {profile?.name || "Video Editor"}</span>
      <span>Built with React + Three.js</span>
    </footer>
  );
}
