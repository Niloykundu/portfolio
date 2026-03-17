export default function Footer({ profile }) {
  return (
    <footer className="footer">
      <div className="footer-left">
        <span>© {new Date().getFullYear()} {profile?.name || "EditorPort"}. All rights reserved.</span>
      </div>
      <div className="footer-links">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
      </div>
      <div className="footer-note">Made with passion for motion</div>
    </footer>
  );
}
