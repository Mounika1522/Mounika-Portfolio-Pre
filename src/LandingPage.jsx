import { useEffect, useState } from "react";

const SKILLS = [
  "React.js",
  "JavaScript",
  "Node.js",
  "PostgreSQL",
  "Java (learning)",
];

const CSS = `
.lp{min-height:100vh;box-sizing:border-box;padding:32px 24px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:32px;color:#ecfdf8;font-family:Inter,system-ui,sans-serif;background:radial-gradient(circle at 50% 30%,rgba(45,212,191,.22),transparent 45%),radial-gradient(circle at 90% 100%,rgba(34,211,238,.25),transparent 40%),#08131f}
.lp-top{align-self:stretch;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:13px;font-weight:600}
.lp-pill{padding:10px 16px;border-radius:999px;border:1px solid #1f4a4c}
.lp main{display:flex;flex-direction:column;align-items:center;text-align:center;gap:20px}
.lp-photo{position:relative;width:180px;height:180px;animation:lp-float 3s ease-in-out infinite alternate}
.lp-ring{position:absolute;inset:0;border-radius:50%;border:2px dashed #5eead4;animation:lp-spin 14s linear infinite}
.lp-face{position:absolute;inset:12px;width:156px;height:156px;border-radius:50%;object-fit:cover;object-position:top;display:grid;place-items:center;font-size:40px;font-weight:700;background:linear-gradient(135deg,#059669,#0891b2);box-shadow:0 0 48px rgba(45,212,191,.55)}
.lp h1{margin:0;font-size:clamp(44px,8vw,96px);line-height:1.25;background:linear-gradient(90deg,#a7f3d0,#2dd4bf,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent}
.lp-role{margin:0;font-size:clamp(18px,3vw,26px);font-weight:600}
.lp-tag{margin:0;font-size:18px;color:#a7c7c3}
.lp-row{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.lp-chip{padding:8px 16px;border-radius:999px;border:1px solid rgba(94,234,212,.35);background:rgba(20,184,166,.1);font-size:14px}
.lp-btn{padding:16px 30px;border-radius:999px;border:1px solid #2dd4bf;background:transparent;color:#ecfdf8;font:700 16px inherit;font-family:inherit;text-decoration:none;cursor:pointer;transition:transform .2s,box-shadow .2s}
.lp-btn.primary{border:0;background:linear-gradient(90deg,#34d399,#22d3ee);color:#05231d}
.lp-btn:hover{transform:translateY(-3px);box-shadow:0 10px 36px rgba(45,212,191,.45)}
.lp footer{font-size:13px;color:#8fb3af}
@keyframes lp-float{from{transform:translateY(8px)}to{transform:translateY(-8px)}}
@keyframes lp-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.lp *{animation:none!important;transition:none!important}}
`;

export default function LandingPage({
  onExplore,
  settings = {},
  resumeFile,
}) {
  const [noPhoto, setNoPhoto] = useState(false);
  const photo = settings.profilePhoto || "/profile.jpg";
  const resumeHref = resumeFile?.fileData || "/resume.pdf";
  const resumeName = resumeFile?.fileName || "Kodige_Mounika_Resume.pdf";

  useEffect(() => {
    setNoPhoto(false);
  }, [photo]);

  return (
    <div className="lp">
      <style>{CSS}</style>
      <div className="lp-top">
        <span className="lp-pill">● Available for opportunities</span>
      </div>
      <main>
        <div className="lp-photo">
          <div className="lp-ring" />
          {noPhoto ? (
            <div className="lp-face">KM</div>
          ) : (
            <img
              className="lp-face"
              src={photo}
              alt={settings.name || "Kodige Mounika"}
              onError={() => setNoPhoto(true)}
            />
          )}
        </div>
        <h1>{settings.name || "Kodige Mounika"}</h1>
        <p className="lp-role">Frontend Developer | Full Stack Developer</p>
        <p className="lp-tag">
          {settings.tagline || "I build responsive React dashboards and web apps."}
        </p>
        <div className="lp-row">
          {SKILLS.map((s) => (
            <span key={s} className="lp-chip">
              {s}
            </span>
          ))}
        </div>
        <div className="lp-row">
          <button className="lp-btn primary" onClick={onExplore}>
            {settings.exploreButtonText || "Explore My Portfolio →"}
          </button>
          <a className="lp-btn" href={resumeHref} download={resumeName}>
            Download Resume
          </a>
        </div>
      </main>
      <footer>© 2026 Kodige Mounika. All Rights Reserved.</footer>
    </div>
  );
}
