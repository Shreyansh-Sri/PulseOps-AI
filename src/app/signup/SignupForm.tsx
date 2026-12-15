"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Check, ArrowRight, GraduationCap } from "lucide-react";

export default function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    department: "Computer Science",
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
    }, 650);
  };

  return (
    <div className="min-h-screen bg-[#070b10] text-[#f0f6fc] flex flex-col justify-between selection:bg-[#34d399] selection:text-[#070b10] relative overflow-hidden font-sans">
      {/* Soft atmospheric glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[280px] bg-gradient-to-b from-[#10b981]/12 via-[#06b6d4]/5 to-transparent blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="w-full border-b border-white/10 bg-[#070b10]/85 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#059669] to-[#10b981] text-white flex items-center justify-center shadow-sm shadow-[#10b981]/25 group-hover:scale-105 transition-transform duration-300 ease-out">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="font-['Space_Grotesk'] font-bold text-[#f0f6fc] tracking-tight text-lg">
              Pulse<span className="text-[#10b981]">Ops</span>
            </span>
          </Link>

          <div className="flex items-center gap-3 text-sm text-[#7d93ad]">
            <span className="hidden sm:inline">Already enrolled?</span>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] hover:border-white/25 text-[#f0f6fc] font-medium transition-all duration-300 ease-out"
            >
              <span>Sign in</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Centered College Portal Signup Card */}
      <main className="w-full max-w-md mx-auto px-6 py-12 relative z-10 flex-1 flex items-center">
        <div className="w-full bg-white/[0.04] backdrop-blur-2xl backdrop-saturate-150 border border-white/15 hover:border-white/20 rounded-2xl p-7 sm:p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] transition-all duration-300 ease-out">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#10b981]/15 text-[#34d399] mx-auto flex items-center justify-center border border-[#10b981]/30">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h2 className="font-['Space_Grotesk'] text-xl font-bold text-[#f0f6fc]">
                Registration complete
              </h2>
              <p className="text-sm text-[#7d93ad]">
                Verification sent to <strong className="text-[#f0f6fc]">{formData.email}</strong>.
              </p>
              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#10b981] hover:brightness-110 text-white text-sm font-semibold transition-all duration-300 ease-out"
                >
                  <span>Continue to Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="mb-6 text-center">
                <h1 className="font-['Space_Grotesk'] text-2xl font-bold text-[#f0f6fc] tracking-tight">
                  Student Registration
                </h1>
                <p className="text-sm text-[#7d93ad] mt-1">
                  Create your campus portal account
                </p>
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
                    placeholder="Aarav Sharma"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-300 ease-out"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-[#b8c7d9]">
                    University Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="student@university.edu"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-300 ease-out"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[#b8c7d9]">
                      Student ID / Roll No.
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      placeholder="2026CS104"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-300 ease-out"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-[#b8c7d9]">
                      Department
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-300 ease-out cursor-pointer"
                    >
                      <option value="Computer Science" className="bg-[#0b1118] text-white">Computer Science</option>
                      <option value="Information Technology" className="bg-[#0b1118] text-white">Information Technology</option>
                      <option value="Electronics" className="bg-[#0b1118] text-white">Electronics</option>
                      <option value="Mechanical" className="bg-[#0b1118] text-white">Mechanical</option>
                      <option value="Business" className="bg-[#0b1118] text-white">Business</option>
                    </select>
                  </div>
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
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/15 bg-white/[0.04] text-[#f0f6fc] placeholder:text-white/30 hover:border-white/25 focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-300 ease-out pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-white/45 hover:text-white transition-colors duration-200 cursor-pointer"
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
                    <Link href="#" className="text-[#f0f6fc] underline decoration-white/30 hover:text-[#34d399] transition-colors">
                      Campus Code
                    </Link>{" "}
                    and{" "}
                    <Link href="#" className="text-[#f0f6fc] underline decoration-white/30 hover:text-[#34d399] transition-colors">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={loading || !formData.agreeToTerms}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#059669] via-[#10b981] to-[#06b6d4] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0 text-white text-sm font-semibold shadow-[0_4px_20px_rgba(16,185,129,0.25)] transition-all duration-300 ease-out flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Create Student Account</span>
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
          <span>&copy; {new Date().getFullYear()} PulseOps Campus Portal</span>
          <div className="flex items-center gap-5">
            <Link href="#" className="hover:text-[#34d399] transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-[#34d399] transition-colors">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
