import React, { useState } from "react";
import { Sparkles, Calendar, FileDown, ArrowRight, BookOpen } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Profile from "./components/Profile";
import BentoCurriculum from "./components/BentoCurriculum";
import Experience from "./components/Experience";
import InquiryForm from "./components/InquiryForm";
import Footer from "./components/Footer";
import { CustomCurriculum } from "./types";

export default function App() {
  // Navigation sliding Drawer states
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [inquiryType, setInquiryType] = useState<"speaking" | "profile" | "corporate">("speaking");
  const [attachedCurriculum, setAttachedCurriculum] = useState<CustomCurriculum | null>(null);

  const handleOpenInquiry = (type: "speaking" | "profile" | "corporate") => {
    setInquiryType(type);
    setIsInquiryOpen(true);
  };

  const handleAttachCurriculumToInquiry = (curriculum: CustomCurriculum) => {
    setAttachedCurriculum(curriculum);
    setInquiryType("speaking");
    setIsInquiryOpen(true);
  };

  const handleRemoveAttachment = () => {
    setAttachedCurriculum(null);
  };

  const handleScrollToCurriculum = () => {
    const el = document.getElementById("curriculum");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface font-sans antialiased overflow-x-hidden">
      
      {/* 1. Sticky Navigation Header */}
      <Header onOpenInquiry={handleOpenInquiry} />

      <main>
        {/* 2. Hero Section with dynamic portfolio portraits */}
        <Hero
          onOpenInquiry={handleOpenInquiry}
          onScrollToCurriculum={handleScrollToCurriculum}
        />

        {/* 3. Biography & Philosophical characteristics */}
        <Profile />

        {/* 4. Curriculum Topics & Interactive AI Syllabus Customizer */}
        <BentoCurriculum
          onAttachCurriculumToInquiry={handleAttachCurriculumToInquiry}
          onOpenInquiry={handleOpenInquiry}
        />

        {/* 5. Milestones Track Record */}
        <Experience />

        {/* 6. High-Contrast Bottom CTA Banner */}
        <section id="contact" className="py-20 bg-brand-surface border-t border-brand-outline-variant/10">
          <div className="mx-auto max-w-[1240px] px-6 md:px-12">
            <div className="relative overflow-hidden rounded-[40px] bg-brand-surface-container-high/60 border border-brand-outline-variant/20 p-8 md:p-16 text-center flex flex-col items-center gap-8 shadow-inner">
              
              {/* Dynamic decorative background shapes */}
              <div className="absolute top-0 left-0 -ml-16 -mt-16 h-48 w-48 rounded-full bg-brand-primary-container/5 blur-xl pointer-events-none" />
              <div className="absolute bottom-0 right-0 -mr-16 -mb-16 h-48 w-48 rounded-full bg-brand-secondary/5 blur-xl pointer-events-none" />

              <div className="relative z-10 flex flex-col items-center gap-4 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-container/10 px-3.5 py-1 text-xs font-bold text-brand-primary uppercase">
                  <BookOpen className="h-3 w-3" />
                  <span>Interactive Consultation</span>
                </div>
                <h2 className="text-3xl font-extrabold text-brand-on-surface sm:text-4xl leading-tight">
                  한희경 강사와 함께 <br className="sm:hidden" /> AI 미래를 준비하세요
                </h2>
                <p className="text-sm sm:text-base text-brand-on-surface-variant font-medium">
                  귀사의 조직 목표와 수강생 수준에 완벽히 부합하는 맞춤형 교육 커리큘럼을 즉시 설계해 드립니다.
                </p>
              </div>

              {/* Explicit design button elements mapped directly from HTML/screenshots */}
              <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full justify-center max-w-xl">
                <button
                  onClick={() => handleOpenInquiry("speaking")}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-primary-container px-8 py-4.5 text-xs font-extrabold text-white shadow-md hover:bg-brand-primary active:scale-[0.98] transition-all"
                  id="cta-speaking"
                >
                  <Calendar className="h-4 w-4 shrink-0" />
                  <span>강연 섭외 문의하기</span>
                </button>
                <button
                  onClick={() => handleOpenInquiry("profile")}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-secondary px-8 py-4.5 text-xs font-extrabold text-white shadow-md hover:bg-brand-secondary-container active:scale-[0.98] transition-all"
                  id="cta-profile"
                >
                  <FileDown className="h-4 w-4 shrink-0" />
                  <span>강사 프로필 요청하기</span>
                </button>
                <button
                  onClick={() => handleOpenInquiry("corporate")}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-brand-outline-variant bg-white px-8 py-4 text-xs font-extrabold text-brand-on-surface hover:bg-brand-surface-container-low active:scale-[0.98] transition-all"
                  id="cta-corporate"
                >
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand-primary" />
                  <span>기업 교육 문의하기</span>
                </button>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer Credential Credits */}
      <Footer />

      {/* 8. Slide-over Counselor Drawer */}
      <InquiryForm
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        attachedCurriculum={attachedCurriculum}
        onRemoveAttachment={handleRemoveAttachment}
        initialType={inquiryType}
      />

    </div>
  );
}
