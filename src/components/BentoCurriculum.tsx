import React, { useState } from "react";
import {
  MessageSquare,
  Sparkles,
  Video,
  Palette,
  FileText,
  Sliders,
  X,
  Plus,
  Loader2,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Brain,
  Cpu
} from "lucide-react";
import { CustomCurriculum } from "../types";

interface BentoCurriculumProps {
  onAttachCurriculumToInquiry: (curriculum: CustomCurriculum) => void;
  onOpenInquiry: (type: "speaking" | "corporate") => void;
}

export default function BentoCurriculum({
  onAttachCurriculumToInquiry,
  onOpenInquiry
}: BentoCurriculumProps) {
  // Curriculum options state
  const [orgType, setOrgType] = useState("대기업 및 중견기업 (Enterprise)");
  const [level, setLevel] = useState("중급 (챗GPT 활용 실무 생산성 극대화)");
  const [duration, setDuration] = useState("4~6시간 (원데이 심화 워크숍)");
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "업무 매뉴얼/보고서 초안 자동화",
    "프롬프트 엔지니어링 딥다이브 교육"
  ]);

  // Request & generation state
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedCurriculum, setGeneratedCurriculum] = useState<CustomCurriculum | null>(null);

  const interestOptions = [
    "업무 매뉴얼/보고서 초안 자동화",
    "프롬프트 엔지니어링 딥다이브 교육",
    "AI 이미지 & 디자이너 도구 실습",
    "AI 영상/광고 제작 워크숍",
    "공문서 및 보도자료 자동 작성",
    "AI 연동 업무 비서 및 사내 GPTs 구축"
  ];

  const handleInterestToggle = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((t) => t !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleGenerateCurriculum = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate-curriculum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orgType,
          level,
          interests: selectedInterests,
          duration
        })
      });

      if (!response.ok) {
        throw new Error("Failed to communicate with AI server. Please try again.");
      }

      const data = await response.json();
      setGeneratedCurriculum(data);
    } catch (err: any) {
      setError(err.message || "An expected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="curriculum" className="bg-brand-surface py-20 relative">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        
        {/* Title & Introduction */}
        <div className="flex flex-col items-center text-center gap-2 mb-12">
          <h2 className="text-3xl font-extrabold text-brand-on-surface sm:text-4xl">강의 주제</h2>
          <div className="h-1.5 w-16 rounded-full bg-brand-primary" />
          <p className="mt-4 max-w-xl text-sm text-brand-on-surface-variant">
            비정기 특강부터 다회차 집중 코스까지, 임직원의 눈높이와 니즈에 완벽히 정밀 조율된 다채로운 교과를 펼칩니다.
          </p>
        </div>

        {/* 1. Predefined Lecture Topics (Bento Grid) */}
        <div className="grid gap-6 md:grid-cols-12 mb-16">
          
          {/* Card 1: ChatGPT 마스터 클래스 (7/12 width) */}
          <div className="group relative overflow-hidden rounded-3xl border border-brand-outline-variant/20 bg-white p-8 shadow-xs md:col-span-7 transition-all duration-300 hover:shadow-md">
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-surface-container-high text-brand-primary">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-brand-on-surface">ChatGPT 마스터 클래스</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-on-surface-variant">
                  인공지능의 기본 원리와 심층 문장 조작 기법을 숙달해, 보고서 초안 작성과 행정 프로세스를 극적으로 간결화하는 플래그십 프로그램입니다.
                </p>
              </div>

              <div className="mt-8 border-t border-brand-outline-variant/20 pt-6">
                <ul className="grid gap-3 sm:grid-cols-2">
                  <li className="flex items-center gap-2.5 text-xs font-semibold text-brand-on-surface-variant">
                    <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0" />
                    <span>초효율 6개 핵심 프롬프트 공식</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-xs font-semibold text-brand-on-surface-variant">
                    <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0" />
                    <span>GPTs 맞춤형 업무 비서 제작</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Faint brain pattern background for high-tech look */}
            <div className="absolute right-[-20px] bottom-[-20px] text-brand-primary-container/5 pointer-events-none group-hover:scale-105 transition-transform duration-700">
              <Brain className="h-56 w-56" />
            </div>
          </div>

          {/* Card 2: AI 활용 실무 혁신 (5/12 width Container in Deep Primary blue) */}
          <div className="rounded-3xl bg-brand-primary-container p-8 text-white shadow-lg shadow-brand-primary-container/10 md:col-span-5 flex flex-col justify-between relative group overflow-hidden transition-all duration-300 hover:scale-[1.01]">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-secondary-container/20 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-md text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-xl font-extrabold">AI 멀티모달 실무 혁신</h3>
              <p className="mt-3 text-xs leading-relaxed opacity-90">
                디자이너가 없어도 브랜드에 맞는 고정밀 이미지 에셋을 발굴하고, 즉각 마케팅용 숏폼 광고 콘텐츠를 기획·생성 가능한 마스터 과정입니다.
              </p>
            </div>

            <div className="relative z-10 mt-12 border-t border-white/20 pt-6">
              <span className="text-[10px] uppercase tracking-widest font-bold opacity-75">Productivity with AI</span>
            </div>
          </div>

          {/* Secondary Flat Cards Row */}
          <div className="md:col-span-12 grid gap-4 grid-cols-1 sm:grid-cols-3">
            <div className="rounded-2xl border border-brand-outline-variant/20 bg-white p-5 flex items-center gap-4 shadow-2xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                <Video className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-on-surface">AI 영상 제작 교육</h4>
                <p className="text-[11px] text-brand-on-surface-variant">비디오 편집과 생성 도구의 획기적 융합</p>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-outline-variant/20 bg-white p-5 flex items-center gap-4 shadow-2xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Palette className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-on-surface">AI 이미지 생성 워크숍</h4>
                <p className="text-[11px] text-brand-on-surface-variant">정교한 브랜딩 소스 및 시각 에셋 개발</p>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-outline-variant/20 bg-white p-5 flex items-center gap-4 shadow-2xs">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-brand-on-surface">AI 보도자료/문서 작성</h4>
                <p className="text-[11px] text-brand-on-surface-variant">형식에 구애받지 않는 고품질 카피 생산</p>
              </div>
            </div>
          </div>

        </div>

        {/* 2. Interactive AI Customizer Panel */}
        <div className="rounded-3xl bg-brand-surface-container-low border border-brand-outline-variant/30 overflow-hidden shadow-xs">
          <div className="p-8 md:p-12">
            
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-primary-container/15 px-3 py-1 text-xs font-bold text-brand-primary">
                  <Sliders className="h-3.5 w-3.5" />
                  <span>Interactive AI Utility</span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-brand-on-surface">맞춤형 교육 과정 설계 (AI Customizer)</h3>
                <p className="mt-1 text-sm text-brand-on-surface-variant">
                  기관 유형과 관심 주제를 고르시면, 실시간 사내 교육 및 출강용 맞춤 시놉시스를 AI가 즉시 제안합니다.
                </p>
              </div>
            </div>

            {/* Customizer Config Form */}
            <form onSubmit={handleGenerateCurriculum} className="mt-8 grid gap-6 md:grid-cols-2">
              
              <div className="space-y-4">
                {/* Option 1: Org Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-on-surface">1. 교육 대상 기관 종류</label>
                  <select
                    value={orgType}
                    onChange={(e) => setOrgType(e.target.value)}
                    className="w-full rounded-xl border border-brand-outline-variant/50 bg-white px-3.5 py-2.5 text-sm font-medium text-brand-on-surface outline-hidden focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                    id="customizer-org"
                  >
                    <option>대기업 및 중견기업 (Enterprise)</option>
                    <option>정부 기관 및 지방자치단체 (Public Sector)</option>
                    <option>대학교 및 연구기관 (University/Academic)</option>
                    <option>스타트업 및 IT 강소기업 (Startups)</option>
                    <option>일반 대중 및 소상공인 (General Public)</option>
                  </select>
                </div>

                {/* Option 2: Level */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-on-surface">2. 참여 임직원 숙련도</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full rounded-xl border border-brand-outline-variant/50 bg-white px-3.5 py-2.5 text-sm font-medium text-brand-on-surface outline-hidden focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                    id="customizer-level"
                  >
                    <option>초급 (생성형 AI 기본 개념 습득 및 첫 사용)</option>
                    <option>중급 (챗GPT 활용 실무 생산성 극대화)</option>
                    <option>고급 (사내 챗봇 제작 및 노코드 비즈니스 자동화)</option>
                  </select>
                </div>

                {/* Option 3: Duration */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-brand-on-surface">3. 희망 교육 시간 구조</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full rounded-xl border border-brand-outline-variant/50 bg-white px-3.5 py-2.5 text-sm font-medium text-brand-on-surface outline-hidden focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
                    id="customizer-duration"
                  >
                    <option>2시간 (특전 단기 연설/세미나)</option>
                    <option>4~6시간 (원데이 심화 워크숍)</option>
                    <option>12시간 이상 (다회차 정규 마스터리 과정)</option>
                  </select>
                </div>
              </div>

              {/* Option 4: Multi-select Interests */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-brand-on-surface">4. 강의 요청 핵심 주제 (복수 선택)</label>
                <div className="grid gap-2 border border-brand-outline-variant/40 bg-white p-4 rounded-xl max-h-[195px] overflow-y-auto">
                  {interestOptions.map((topic) => {
                    const isChecked = selectedInterests.includes(topic);
                    return (
                      <button
                        type="button"
                        key={topic}
                        onClick={() => handleInterestToggle(topic)}
                        className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs font-bold transition-colors ${
                          isChecked
                            ? "bg-brand-primary-container/10 text-brand-primary border border-brand-primary-container/20"
                            : "bg-brand-surface border border-brand-outline-variant/20 hover:bg-brand-surface-container-low"
                        }`}
                      >
                        <span className={`flex h-4.5 w-4.5 items-center justify-center rounded-full border text-[10px] ${
                          isChecked ? "bg-brand-primary text-white border-brand-primary" : "border-brand-outline-variant/60"
                        }`}>
                          {isChecked ? "✓" : " "}
                        </span>
                        <span>{topic}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Button */}
              <div className="md:col-span-2 pt-4 flex flex-col items-center">
                <button
                  type="submit"
                  disabled={isLoading || selectedInterests.length === 0}
                  className="flex items-center gap-2 rounded-full bg-brand-primary px-8 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-brand-primary-container disabled:opacity-50"
                  id="submit-generate-curriculum-btn"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>교안 시나리오 최적 설계 중...</span>
                    </>
                  ) : (
                    <>
                      <Sliders className="h-4 w-4" />
                      <span>맞춤형 교육 커리큘럼 실시간 생성</span>
                    </>
                  )}
                </button>
                {selectedInterests.length === 0 && (
                  <p className="mt-2 text-[11px] text-brand-secondary font-medium">최소 1개 이상의 필수 관심 주제를 체크해 주세요.</p>
                )}
              </div>
            </form>

            {/* Error view */}
            {error && (
              <div className="mt-8 rounded-xl bg-red-50 p-4 font-semibold text-xs text-red-700">
                ⚠️ {error}
              </div>
            )}

            {/* Rendering AI Customizer Response */}
            {generatedCurriculum && !isLoading && (
              <div className="mt-10 rounded-2xl border-2 border-brand-primary-container/20 bg-white p-6 md:p-8 animate-fade-in" id="custom-curriculum-proposal">
                
                {/* Header elements */}
                <div className="border-b border-brand-outline-variant/30 pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="rounded-full bg-green-50 border border-green-200 px-3 py-1 text-xs font-bold text-green-700">
                      ✓ AI 추천 설계 완료
                    </span>
                    <div className="flex items-center gap-2 text-xs font-bold text-brand-on-surface-variant">
                      <span className="text-[11px] text-brand-primary font-bold">권장 소요시간:</span>
                      <span>{generatedCurriculum.recommendedDuration}</span>
                    </div>
                  </div>
                  <h4 className="mt-4 text-xl font-extrabold text-brand-on-surface tracking-tight md:text-2xl">
                    {generatedCurriculum.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-brand-on-surface-variant bg-slate-50 p-4 rounded-xl border border-slate-100">
                    {generatedCurriculum.targetDescription}
                  </p>
                </div>

                {/* Objectives list */}
                <div className="mt-6">
                  <h5 className="text-xs font-extrabold tracking-wider text-brand-primary uppercase">교육 핵심 목표</h5>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                    {generatedCurriculum.learningObjectives.map((obj, i) => (
                      <li key={i} className="rounded-xl border border-brand-outline-variant/20 bg-brand-surface p-3 text-xs leading-relaxed font-bold text-brand-on-surface flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Detailed Module Syllabus */}
                <div className="mt-8">
                  <h5 className="text-xs font-extrabold tracking-wider text-brand-primary uppercase">학습 시퀀스 / 시간배정 계획</h5>
                  <div className="mt-4 space-y-4">
                    {generatedCurriculum.syllabus.map((module, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-brand-outline-variant/10 bg-brand-surface-bright p-5 transition-all hover:border-brand-primary-container/20 hover:bg-white"
                      >
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <h6 className="text-sm font-extrabold text-brand-on-surface flex items-center gap-2">
                            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-brand-primary-container text-white text-[10px] font-bold">
                              {i + 1}
                            </span>
                            {module.moduleName}
                          </h6>
                          <span className="inline-flex rounded-md bg-brand-surface px-2.5 py-1 text-[11px] font-semibold text-brand-on-surface-variant md:self-start">
                            {module.duration}
                          </span>
                        </div>
                        <p className="mt-2 text-xs text-brand-on-surface-variant leading-relaxed">
                          {module.description}
                        </p>
                        <div className="mt-3 rounded-lg bg-emerald-50/60 border border-emerald-100 p-2.5 flex items-center gap-2">
                          <span className="rounded-sm bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                            실질 연습
                          </span>
                          <span className="text-[11px] font-bold text-emerald-900">{module.handsOnPractice}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expected outcomes */}
                <div className="mt-8 border-t border-brand-outline-variant/30 pt-6">
                  <h5 className="text-xs font-extrabold tracking-wider text-brand-primary uppercase">교육 기대 효과</h5>
                  <ul className="mt-3 space-y-2">
                    {generatedCurriculum.expectedOutcomes.map((outcome, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-xs font-semibold text-brand-on-surface-variant">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Attach to inquiry form Action triggers */}
                <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-brand-outline-variant/30 pt-6 sm:flex-row">
                  <div className="text-center sm:text-left">
                    <p className="text-xs font-extrabold text-brand-on-surface">마음에 드는 커리큘럼이 완성되셨나요?</p>
                    <p className="text-[11px] text-brand-on-surface-variant mt-0.5">버튼을 클릭하면 문의 양식에 이 계획서가 자동 첨부됩니다.</p>
                  </div>
                  <button
                    onClick={() => onAttachCurriculumToInquiry(generatedCurriculum)}
                    className="flex items-center gap-2 rounded-full bg-brand-primary-container px-6 py-3.5 text-xs font-bold text-white shadow-md hover:bg-brand-primary"
                    id="attach-curriculum-btn"
                  >
                    <span>이 맞춤 계획으로 섭외 신청하기</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
