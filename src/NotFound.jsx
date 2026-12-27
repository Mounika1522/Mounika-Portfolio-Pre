export default function NotFound() {
  return (
    <main className="min-h-screen grid place-content-center text-center gap-4 text-white bg-[#0a1222]">
      <h1 className="text-7xl font-extrabold text-teal-300">404</h1>
      <p>This page does not exist.</p>
      <a href="/" className="px-5 py-3 rounded-xl bg-teal-700">
        Go to portfolio
      </a>
    </main>
  );
}
