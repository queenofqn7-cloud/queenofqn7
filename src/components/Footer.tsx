import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-brand-surface-container-low border-t border-brand-outline-variant/30 py-8 text-xs text-brand-on-surface-variant mt-20">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        
        {/* Left side credentials */}
        <div className="flex flex-col gap-1 text-left">
          <span className="text-sm font-extrabold text-brand-primary">Han Hee-kyung</span>
          <p className="mt-1 font-semibold text-brand-on-surface-variant">© {new Date().getFullYear()} Han Hee-kyung. All rights reserved.</p>
          <p className="text-[10px] text-brand-on-surface-variant/70">
            실례와 실습 중심 공인 AI 교육컨설턴트 — 비전공자를 위한 맞춤형 자동화 워크숍 출강 사무국
          </p>
        </div>

        {/* Right Policies (Static buttons) */}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <button className="font-semibold transition-colors hover:text-brand-primary text-left">
            Privacy Policy
          </button>
          <button className="font-semibold transition-colors hover:text-brand-primary text-left">
            Terms of Service
          </button>
          <button className="font-semibold transition-colors hover:text-brand-primary text-left">
            Instructor Profile PDF
          </button>
        </div>

      </div>
    </footer>
  );
}
