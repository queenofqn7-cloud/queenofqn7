import React from "react";
import { ArrowRight, Star, Sparkles, Sliders } from "lucide-react";

interface HeroProps {
  onOpenInquiry: (type: "speaking" | "profile" | "corporate") => void;
  onScrollToCurriculum: () => void;
}

export default function Hero({ onOpenInquiry, onScrollToCurriculum }: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-brand-surface-container-low/40 to-brand-surface-bright py-12 lg:py-20">
      {/* Dynamic tech-grid mesh or glowing accent circles behind */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 h-[450px] w-[450px] rounded-full bg-brand-primary-container/10 blur-3xl" />
      <div className="absolute left-1/3 bottom-10 h-[300px] w-[300px] rounded-full bg-brand-secondary/5 blur-3xl pointer-events-none" />

      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
        
        {/* Left Column Text details */}
        <div className="flex flex-col gap-6 lg:col-span-7 animate-fade-in text-left">
          <div className="inline-flex max-w-max items-center gap-2 rounded-full bg-brand-surface-container-highest px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-primary">
            <Sparkles className="h-3 w-3" />
            <span>AI Education Expert</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-brand-on-surface sm:text-5xl lg:text-6xl lg:leading-[1.15]">
            한희경강사 <br className="hidden sm:inline" />
            <span className="text-brand-primary-container bg-gradient-to-r from-brand-primary-container to-brand-secondary bg-clip-text text-transparent">
              생성형 AI 활용 교육
            </span>
          </h1>

          <p className="max-w-[580px] text-base leading-relaxed text-brand-on-surface-variant sm:text-lg">
            비전공자도 100% 이해하는 실전 AI 교육전문가. <br className="hidden sm:inline" />
            복잡한 인공지능 기술과 전문 용어들을 누구나 즉시 직무 현장에 적용할 수 있는 실용적인 인사이트로 완벽하게 변환해 드립니다.
          </p>

          {/* Core Benefit Micro-Badges */}
          <div className="grid grid-cols-2 gap-4 border-y border-brand-outline-variant/30 py-4 sm:grid-cols-3">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary-container/10 text-brand-primary text-xs font-bold">1</span>
              <span className="text-xs font-semibold text-brand-on-surface-variant">비전공자 맞춤형</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary-container/10 text-brand-primary text-xs font-bold">2</span>
              <span className="text-xs font-semibold text-brand-on-surface-variant">즉각적 실습 위주</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-primary-container/10 text-brand-primary text-xs font-bold">3</span>
              <span className="text-xs font-semibold text-brand-on-surface-variant">행정/비즈니스 자동화</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onOpenInquiry("speaking")}
              className="group flex items-center gap-2 rounded-full bg-brand-primary-container px-8 py-4 text-sm font-bold text-white shadow-lg shadow-brand-primary-container/20 transition-all duration-300 hover:scale-[1.03] hover:bg-brand-primary-container/95 hover:shadow-xl active:scale-[0.98]"
              id="hero-inquiry-btn"
            >
              <span>강연 섭외 문의하기</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={onScrollToCurriculum}
              className="flex items-center gap-2 rounded-full border-2 border-brand-outline-variant/60 bg-transparent px-6 py-3.5 text-sm font-bold text-brand-on-surface transition-all hover:bg-brand-surface-container-low"
              id="hero-ai-customizer-btn"
            >
              <Sliders className="h-4 w-4 text-brand-primary" />
              <span>맞춤 훈련과정 커스터마이징</span>
            </button>
          </div>
        </div>

        {/* Right Column Portrait framing */}
        <div className="relative flex justify-center lg:col-span-5">
          {/* Subtle blue glow decoration element behind picture */}
          <div className="absolute -inset-4 rounded-3xl bg-brand-primary-container/10 blur-2xl" />
          <div className="absolute bottom-2 left-1/2 h-1/3 w-3/4 -translate-x-1/2 rounded-full bg-brand-primary-container/20 blur-3xl pointer-events-none" />

          <div className="relative h-[340px] w-full max-w-[340px] overflow-hidden rounded-[2.5rem] border-4 border-white bg-white shadow-2xl transition-all duration-500 hover:scale-[1.01] sm:h-[420px] sm:max-w-[380px]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuCVpMzV0ignvB3ldXwtanYPFLNQhtPhU2lOD9lnmzXTXNrnzTUGzC6AyptwAlta6EDarL0mEDuC4KSLz40cPU0V54BHahJwmNqjEHlA8xWIEYJ0b2Mr2fT8gaMmIvOVd6FJqJa5eUVv5-Ox6cZaEc4UVsWNktLWJijDBanVolJfE_K2CMG9YFMGPaVkwQmZ8nDMRLREHHszDwyQ8ziejx3zuHFvVUJaDTP1QGe6chxFv0bMkvV12ms_PTPlqhkTIN-CDKzc2ZiBE"
              alt="한희경강사 프로필"
              className="h-full w-full object-cover select-none brightness-[1.02]"
              referrerPolicy="no-referrer"
            />
            {/* Soft glass overlay at the bottom border */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brand-on-surface/50 to-transparent p-6 text-white">
              <p className="text-xs font-semibold tracking-widest text-[#dbe1ff] uppercase">AI Education Expert</p>
              <h3 className="text-lg font-bold">한희경 강사</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
