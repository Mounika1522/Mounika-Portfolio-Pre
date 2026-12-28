const styles = `
.loader {
  position: fixed; inset: 0; z-index: 1000;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 14px; padding: 24px; text-align: center;
  background: radial-gradient(circle at 50% 40%, #0c2b33, #0a1420 65%);
}
.loader-avatar {
  position: relative; width: 120px; height: 120px; margin-bottom: 18px;
  display: grid; place-items: center; border-radius: 50%;
  background: linear-gradient(135deg, #059669, #0891b2);
  color: #f0fdfa; font-size: 34px; font-weight: 700;
}
.loader-avatar img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; object-position: top; border-radius: 50%;
}
.loader-avatar::after {
  content: ""; position: absolute; inset: -12px; border-radius: 50%;
  border: 2px dashed #2dd4bf; animation: loader-spin 8s linear infinite;
}
.loader h2 {
  margin: 0; font-size: 36px;
  background: linear-gradient(90deg, #a7f3d0, #22d3ee);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.loader p { margin: 0; font-size: 16px; color: #a7c4c4; }
@keyframes loader-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .loader-avatar::after { animation: none; } }
`;

export default function Loader({
  photo = "/profile-small.webp",
  heading = "Welcome!",
  subtitle = "Opening my portfolio...",
}) {
  return (
    <div className="loader" role="status">
      <style>{styles}</style>
      <div className="loader-avatar">
        <span aria-hidden="true">KM</span>
        <img src={photo} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
      </div>
      <h2>{heading}</h2>
      <p>{subtitle}</p>
    </div>
  );
}