"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Check, ArrowRight } from "lucide-react";

export default function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    workEmail: "",
    company: "",
    password: "",
    agreeToTerms: true,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#070b10] text-[#f0f6fc] flex flex-col justify-between selection:bg-[#34d399] selection:text-[#070b10] relative overflow-hidden font-sans">
      {/* Subtle atmospheric glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] bg-gradient-to-b from-[#10b981]/12 via-[#06b6d4]/5 to-transparent blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b border-white/10 bg-[#070b10]/85 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#059669] to-[#10b981] text-white flex items-center justify-center font-bold text-sm shadow-sm shadow-[#10b981]/25">
              <span className="font-mono text-xs tracking-tighter">PO</span>
            </div>
            <span className="font-['Space_Grotesk'] font-bold text-[#f0f6fc] tracking-tight text-lg">
              Pulse<span className="text-[#10b981]">Ops</span>
            </span>
          </Link>

          <div className="flex items-center gap-3 text-sm text-[#7d93ad]">
            <span className="hidden sm:inline">Already have an account?</span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25 text-[#f0f6fc] font-medium transition-all duration-200"
            >
              <span>Sign in</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Centered Signup Card */}
      <main className="w-full max-w-md mx-auto px-6 py-12 relative z-10 flex-1 flex items-center">
        <div className="w-full bg-white/[0.04] backdrop-blur-2xl backdrop-saturate-150 border border-white/15 rounded-2xl p-7 sm:p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#10b981]/15 text-[#34d399] mx-auto flex items-center justify-center border border-[#10b981]/30">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#f0f6fc]">
                Account created
              </h2>
              <p className="text-sm text-[#7d93ad]">
                Check <strong className="text-[#f0f6fc]">{formData.workEmail}</strong> to verify your account.
              </p>
              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#10b981] hover:brightness-110 text-white text-sm font-semibold transition-all duration-200"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6 text-center">
                <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#f0f6fc] tracking-tight">
                  Create your account
                </h1>
                <p className="text-sm text-[#7d93ad] mt-1">
                  Get started with PulseOps AI
                </p>
              </div>

              {/* SSO Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25 text-[#f0f6fc] text-xs font-semibold transition-all duration-200 cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </button>

                <button
                  type="button"
                  className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25 text-[#f0f6fc] text-xs font-semibold transition-all duration-200 cursor-pointer"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                  </svg>
                  <span>Google</span>
                </button>
              </div>

              {/* Divider */}
              <div className="relative flex items-center justify-center mb-5">
                <div className="border-t border-white/10 w-full" />
                <span className="bg-[#0b1118] px-3 text-[11px] uppercase tracking-wider text-[#7d93ad] absolute rounded-full">
                  or
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-[#b8c7d9]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Sarah Jenkins"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-[#b8c7d9]">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-[#b8c7d9]">
                    Company
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Acme Corp"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-[#b8c7d9]">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••••••"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-200 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-white/45 hover:text-white transition-colors cursor-pointer"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agreeToTerms}
                    onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                    className="rounded border-white/30 w-4 h-4 accent-[#10b981]"
                  />
                  <span className="text-xs text-[#7d93ad]">
                    I agree to the{" "}
                    <Link href="#" className="text-[#f0f6fc] underline decoration-white/30 hover:text-[#34d399]">
                      Terms
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="text-[#f0f6fc] underline decoration-white/30 hover:text-[#34d399]">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading || !formData.agreeToTerms}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#059669] via-[#10b981] to-[#06b6d4] hover:brightness-110 text-white text-sm font-semibold shadow-[0_4px_20px_rgba(16,185,129,0.25)] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Create Account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full border-t border-white/10 py-5 text-xs text-[#7d93ad]">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>&copy; {new Date().getFullYear()} PulseOps AI Inc.</span>
          <div className="flex items-center gap-5">
            <Link href="#" className="hover:text-[#34d399] transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-[#34d399] transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
