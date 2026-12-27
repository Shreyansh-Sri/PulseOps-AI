"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Check, ArrowRight } from "lucide-react";

const INPUT_CLASS =
  "w-full px-3.5 py-2.5 text-sm rounded-xl border border-white/20 bg-transparent text-[#f0f6fc] placeholder:text-white/40 hover:border-white/35 focus:bg-white/[0.03] focus:outline-none focus:ring-2 focus:ring-[#10b981]/30 focus:border-[#34d399] transition-all duration-300 ease-out";

const DEPARTMENTS = [
  "Computer Science",
  "Information Technology",
  "Electronics",
  "Mechanical",
  "Business",
];

export default function SignupForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    department: DEPARTMENTS[0],
    password: "",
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
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#070b10] text-[#f0f6fc] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Soft ambient orbs so the Apple frosted-glass transparency is visible */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#10b981]/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#06b6d4]/20 blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md bg-white/[0.03] backdrop-blur-3xl backdrop-saturate-150 border border-white/25 hover:border-white/35 rounded-[28px] p-7 sm:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all duration-500 ease-out">
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-11 h-11 rounded-xl bg-[#10b981]/15 text-[#34d399] mx-auto flex items-center justify-center border border-[#10b981]/30">
              <Check className="w-5 h-5 stroke-[2.5]" />
            </div>
            <h2 className="text-xl font-bold text-[#f0f6fc]">Account created</h2>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#059669] to-[#10b981] text-white text-sm font-semibold transition-all duration-300 ease-out"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-[#f0f6fc] text-center mb-6">
              Student Sign Up
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#b8c7d9]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Aarav Sharma"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#b8c7d9]">
                  University Email
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="student@university.edu"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#b8c7d9]">
                    Student ID
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    placeholder="2026CS104"
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#b8c7d9]">
                    Department
                  </label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className={`${INPUT_CLASS} cursor-pointer`}
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept} className="bg-[#0b1118] text-white">
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#b8c7d9]">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder="Min. 8 characters"
                    className={`${INPUT_CLASS} pr-10`}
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

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#059669] via-[#10b981] to-[#06b6d4] hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98] text-white text-sm font-semibold shadow-[0_4px_20px_rgba(16,185,129,0.22)] hover:shadow-[0_6px_24px_rgba(16,185,129,0.35)] transition-all duration-300 ease-out flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40"
              >
                {loading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Sign Up</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
