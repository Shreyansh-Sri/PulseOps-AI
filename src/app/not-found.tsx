import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-[var(--text)] p-4">
      <div className="max-w-md w-full text-center glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl">
        <div className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-mono font-semibold bg-[#84cc16]/15 text-[#bef264] border border-[#84cc16]/30">
          HTTP 404
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-gradient">
          Page Not Found
        </h1>
        <p className="text-sm text-[#c2d6b8] mb-6 leading-relaxed">
          The route you requested doesn&apos;t exist or has been moved.
        </p>
        <div className="flex gap-3 justify-center">
          <Link
            href="/"
            className="dash-btn px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#65a30d] hover:bg-[#4d7c0f] text-white"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
