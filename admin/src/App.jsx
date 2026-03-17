import { useEffect, useMemo, useState } from "react";
import api from "./api";
import { apiBase, getToken, setToken } from "./storage";

const emptyProfile = {
  name: "",
  title: "",
  bio: "",
  location: "",
  avatarUrl: "",
  socials: {
    instagram: "",
    youtube: "",
    behance: "",
    website: ""
  }
};

const emptyWorkForm = {
  title: "",
  description: "",
  tags: "",
  type: "video"
};

export default function App() {
  const [token, setTokenState] = useState(getToken());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState(emptyProfile);
  const [email, setEmail] = useState("");
  const [works, setWorks] = useState([]);
  const [workForm, setWorkForm] = useState(emptyWorkForm);
  const [editWorkId, setEditWorkId] = useState("");
  const [editFile, setEditFile] = useState(null);
  const [uploadFile, setUploadFile] = useState(null);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  const baseUrl = useMemo(() => apiBase(), []);

  useEffect(() => {
    if (token) {
      bootstrap();
    }
  }, [token]);

  async function bootstrap() {
    setError("");
    try {
      const [profileRes, worksRes] = await Promise.all([
        api.get("/profile"),
        api.get("/works")
      ]);
      setProfile(profileRes.data.profile || emptyProfile);
      setEmail(profileRes.data.email || "");
      setWorks(worksRes.data.works || []);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load data");
    }
  }

  async function onLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/login", loginForm);
      setToken(res.data.token);
      setTokenState(res.data.token);
    } catch (err) {
      setError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  function onLogout() {
    setToken("");
    setTokenState("");
    setProfile(emptyProfile);
    setWorks([]);
  }

  async function onProfileSave(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.put("/profile", profile);
      setProfile(res.data.profile || profile);
    } catch (err) {
      setError(err?.response?.data?.message || "Profile update failed");
    } finally {
      setLoading(false);
    }
  }

  function startEdit(work) {
    setEditWorkId(work._id);
    setWorkForm({
      title: work.title || "",
      description: work.description || "",
      tags: (work.tags || []).join(", "),
      type: work.type || "video"
    });
  }

  function cancelEdit() {
    setEditWorkId("");
    setWorkForm(emptyWorkForm);
    setEditFile(null);
  }

  async function onCreateWork(e) {
    e.preventDefault();
    if (!uploadFile) {
      setError("Please select a media file");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("title", workForm.title);
      form.append("description", workForm.description);
      form.append("tags", workForm.tags);
      form.append("type", workForm.type);
      form.append("media", uploadFile);
      const res = await api.post("/works", form, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setWorks([res.data.work, ...works]);
      setWorkForm(emptyWorkForm);
      setUploadFile(null);
    } catch (err) {
      setError(err?.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  }

  async function onUpdateWork(e) {
    e.preventDefault();
    if (!editWorkId) return;
    setLoading(true);
    setError("");
    try {
      const form = new FormData();
      form.append("title", workForm.title);
      form.append("description", workForm.description);
      form.append("tags", workForm.tags);
      form.append("type", workForm.type);
      if (editFile) form.append("media", editFile);
      const res = await api.put(`/works/${editWorkId}`, form, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setWorks(works.map(w => (w._id === editWorkId ? res.data.work : w)));
      cancelEdit();
    } catch (err) {
      setError(err?.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  }

  async function onDeleteWork(id) {
    if (!window.confirm("Delete this work?") ) return;
    setLoading(true);
    setError("");
    try {
      await api.delete(`/works/${id}`);
      setWorks(works.filter(w => w._id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || "Delete failed");
    } finally {
      setLoading(false);
    }
  }

  if (!token) {
    return (
      <div className="page login-page">
        <div className="noise" />
        <div className="card auth-card">
          <div className="brand">
            <span className="dot" />
            Portfolio Admin
          </div>
          <h1>Welcome back</h1>
          <p>Manage your works, profile, and inquiries in one place.</p>
          {error && <div className="alert">{error}</div>}
          <form onSubmit={onLogin} className="form">
            <label>
              Email
              <input
                type="email"
                placeholder="you@example.com"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                placeholder="Your password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                required
              />
            </label>
            <button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
          <div className="hint">API: {baseUrl}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="noise" />
      <header className="topbar">
        <div>
          <h2>Portfolio Admin</h2>
          <span className="sub">Signed in as {email}</span>
        </div>
        <button className="ghost" onClick={onLogout}>Logout</button>
      </header>

      {error && <div className="alert">{error}</div>}

      <section className="grid">
        <div className="panel">
          <h3>Profile</h3>
          <form onSubmit={onProfileSave} className="form">
            <div className="two">
              <label>
                Name
                <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </label>
              <label>
                Title
                <input value={profile.title} onChange={(e) => setProfile({ ...profile, title: e.target.value })} />
              </label>
            </div>
            <label>
              Bio
              <textarea rows="4" value={profile.bio} onChange={(e) => setProfile({ ...profile, bio: e.target.value })} />
            </label>
            <div className="two">
              <label>
                Location
                <input value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} />
              </label>
              <label>
                Avatar URL
                <input value={profile.avatarUrl} onChange={(e) => setProfile({ ...profile, avatarUrl: e.target.value })} />
              </label>
            </div>
            <div className="two">
              <label>
                Instagram
                <input value={profile.socials.instagram} onChange={(e) => setProfile({ ...profile, socials: { ...profile.socials, instagram: e.target.value } })} />
              </label>
              <label>
                YouTube
                <input value={profile.socials.youtube} onChange={(e) => setProfile({ ...profile, socials: { ...profile.socials, youtube: e.target.value } })} />
              </label>
            </div>
            <div className="two">
              <label>
                Behance
                <input value={profile.socials.behance} onChange={(e) => setProfile({ ...profile, socials: { ...profile.socials, behance: e.target.value } })} />
              </label>
              <label>
                Website
                <input value={profile.socials.website} onChange={(e) => setProfile({ ...profile, socials: { ...profile.socials, website: e.target.value } })} />
              </label>
            </div>
            <button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save profile"}
            </button>
          </form>
        </div>

        <div className="panel">
          <h3>{editWorkId ? "Edit Work" : "Add New Work"}</h3>
          <form onSubmit={editWorkId ? onUpdateWork : onCreateWork} className="form">
            <label>
              Title
              <input value={workForm.title} onChange={(e) => setWorkForm({ ...workForm, title: e.target.value })} required />
            </label>
            <label>
              Description
              <textarea rows="3" value={workForm.description} onChange={(e) => setWorkForm({ ...workForm, description: e.target.value })} />
            </label>
            <label>
              Tags (comma separated)
              <input value={workForm.tags} onChange={(e) => setWorkForm({ ...workForm, tags: e.target.value })} />
            </label>
            <div className="two">
              <label>
                Type
                <select value={workForm.type} onChange={(e) => setWorkForm({ ...workForm, type: e.target.value })}>
                  <option value="video">Video</option>
                  <option value="image">Image</option>
                </select>
              </label>
              <label>
                {editWorkId ? "Replace file (optional)" : "Media file"}
                <input type="file" accept="image/*,video/*" onChange={(e) => (editWorkId ? setEditFile(e.target.files[0]) : setUploadFile(e.target.files[0]))} required={!editWorkId} />
              </label>
            </div>
            <div className="actions">
              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : editWorkId ? "Update work" : "Upload work"}
              </button>
              {editWorkId && (
                <button type="button" className="ghost" onClick={cancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </section>

      <section className="panel list">
        <h3>Projects</h3>
        <div className="list-head">
          <span>Preview</span>
          <span>Title</span>
          <span>Type</span>
          <span>Actions</span>
        </div>
        {works.length === 0 && <div className="empty">No work uploaded yet.</div>}
        {works.map((work) => (
          <div className="list-row" key={work._id}>
            <div className="thumb">
              {work.type === "video" ? (
                <video src={work.mediaUrl} controls />
              ) : (
                <img src={work.mediaUrl} alt={work.title} />
              )}
            </div>
            <div>
              <div className="title">{work.title}</div>
              <div className="meta">{(work.tags || []).join(" · ")}</div>
            </div>
            <div className="pill">{work.type}</div>
            <div className="row-actions">
              <button className="ghost" onClick={() => startEdit(work)}>Edit</button>
              <button className="danger" onClick={() => onDeleteWork(work._id)}>Delete</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
