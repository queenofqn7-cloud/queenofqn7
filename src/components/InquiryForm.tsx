import React, { useState, useEffect } from "react";
import {
  X,
  Paperclip,
  Loader2,
  Copy,
  Check,
  CheckCircle2,
  Mail,
  Building,
  Users,
  MessageSquare,
  Sparkles,
  FileText,
  RotateCcw
} from "lucide-react";
import { CustomCurriculum, InquiryFormFields, InquiryAnalysisResult } from "../types";

interface InquiryFormProps {
  isOpen: boolean;
  onClose: () => void;
  attachedCurriculum: CustomCurriculum | null;
  onRemoveAttachment: () => void;
  initialType: "speaking" | "profile" | "corporate";
}

export default function InquiryForm({
  isOpen,
  onClose,
  attachedCurriculum,
  onRemoveAttachment,
  initialType
}: InquiryFormProps) {
  // Form states
  const [inquiryType, setInquiryType] = useState<"speaking" | "profile" | "corporate">(initialType);
  const [title, setTitle] = useState("");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [email, setEmail] = useState("");
  const [scale, setScale] = useState("30~50명");
  const [details, setDetails] = useState("");

  // Action states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<InquiryAnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync initial layout triggers when drawer opens
  useEffect(() => {
    if (isOpen) {
      setInquiryType(initialType);
      if (initialType === "profile") {
        setTitle("한희경 강사 프로필 및 포트폴리오 슬라이드 요청");
        setDetails("사내 경영진 보고를 위해 한희경 강사님의 최신 프로필 세션 문서 및 출강 견적 가이드를 메일로 송부받기를 희망합니다.");
      } else if (initialType === "corporate") {
        setTitle("사내 임직원 대상 생성형 AI 맞춤 장기 교육 위탁 문의");
        setDetails("전사 직군별 실무 생산성 강화를 위해 다회차 정규 실습 워크숍 구성을 검토 중입니다.");
      } else {
        setTitle("생성형 AI 실무 특강 강연 섭외 문의");
        setDetails("");
      }
    }
  }, [isOpen, initialType]);

  const handleCopyText = () => {
    if (!analysisResult) return;
    navigator.clipboard.writeText(analysisResult.clientAcknowledgeMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setTitle("");
    setName("");
    setOrgName("");
    setEmail("");
    setScale("30~50명");
    setDetails("");
    onRemoveAttachment();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/analyze-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          name,
          orgName,
          email,
          scale,
          details,
          customCurriculum: attachedCurriculum
        })
      });

      if (!response.ok) {
        throw new Error("Failed to send inquiry to AI consultant.");
      }

      const data = await response.json();
      setAnalysisResult(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      <div className="absolute inset-0 overflow-hidden">
        {/* Dark overlay backdrop */}
        <div
          onClick={onClose}
          className="absolute inset-0 bg-brand-on-surface/40 backdrop-blur-xs transition-opacity duration-300"
        />

        {/* Sliding Panel */}
        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          <div className="pointer-events-auto w-screen max-w-2xl transform bg-white shadow-2xl transition-transform duration-300 ease-in-out">
            
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-brand-outline-variant/20 bg-brand-surface-container-low px-6 py-5">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand-primary" />
                <h3 className="text-lg font-extrabold text-brand-on-surface">강연 섭외 및 교육 상담</h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-1.5 text-brand-on-surface-variant hover:bg-brand-surface-container-high hover:text-brand-on-surface"
                id="close-inquiry-drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="h-[calc(100vh-68px)] overflow-y-auto px-6 py-6 scrollbar-thin">
              
              {!analysisResult ? (
                /* Inquiry Input Form */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="rounded-xl bg-brand-primary-container/10 p-4">
                    <p className="text-xs font-bold leading-relaxed text-brand-primary">
                      💡 AI 커스텀 시놉시스를 첨부하셨거나 옵션을 변경하시면, 접수 즉시 AI 분석엔지니어가 수강 고객사 특성을 연동하여 한희경 강사 명의의 제안서 초안 메세지를 즉석 시뮬레이션 합니다.
                    </p>
                  </div>

                  {/* Inquiry Type buttons */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-on-surface">문의 유형 선택</label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setInquiryType("speaking");
                          setTitle("생성형 AI 실무 특강 섭외");
                        }}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors ${
                          inquiryType === "speaking"
                            ? "bg-brand-primary-container text-white border-brand-primary-container"
                            : "bg-white border-brand-outline-variant/40 hover:bg-brand-surface"
                        }`}
                      >
                        강연 섭외 문의
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setInquiryType("corporate");
                          setTitle("사내 임직원 대상 생성형 AI 맞춤 과정 위탁 문의");
                        }}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors ${
                          inquiryType === "corporate"
                            ? "bg-brand-primary-container text-white border-brand-primary-container"
                            : "bg-white border-brand-outline-variant/40 hover:bg-brand-surface"
                        }`}
                      >
                        기업 교육 문의
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setInquiryType("profile");
                          setTitle("한희경 강사 프로필 및 포트폴리오 다운로드 요청");
                        }}
                        className={`py-2 px-3 rounded-lg text-xs font-bold border transition-colors ${
                          inquiryType === "profile"
                            ? "bg-brand-primary-container text-white border-brand-primary-container"
                            : "bg-white border-brand-outline-variant/40 hover:bg-brand-surface"
                        }`}
                      >
                        프로필 자료 요청
                      </button>
                    </div>
                  </div>

                  {/* Standard Form Fields */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-on-surface">신청 연락처명 (성함)</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="홍길동 대리"
                          className="w-full rounded-lg border border-brand-outline-variant/60 bg-white px-3 py-2.5 text-xs text-brand-on-surface outline-hidden focus:border-brand-primary"
                          id="inquiry-name"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-on-surface">소속 기관 / 회사명</label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={orgName}
                          onChange={(e) => setOrgName(e.target.value)}
                          placeholder="(주)에이아이 기업"
                          className="w-full rounded-lg border border-brand-outline-variant/60 bg-white px-3 py-2.5 text-xs text-brand-on-surface outline-hidden focus:border-brand-primary"
                          id="inquiry-org"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-on-surface">이메일 주소</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="contact@company.com"
                        className="w-full rounded-lg border border-brand-outline-variant/60 bg-white px-3 py-2.5 text-xs text-brand-on-surface outline-hidden focus:border-brand-primary"
                        id="inquiry-email"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-brand-on-surface">예상 참여 인원수</label>
                      <select
                        value={scale}
                        onChange={(e) => setScale(e.target.value)}
                        className="w-full rounded-lg border border-brand-outline-variant/60 bg-white px-3 py-2.5 text-xs text-brand-on-surface outline-hidden focus:border-brand-primary"
                        id="inquiry-scale"
                      >
                        <option>20명 미만</option>
                        <option>20명~50명</option>
                        <option>50명~100명</option>
                        <option>100명 이상 대규모</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-on-surface">인콰이어리 제목</label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="강원도 인프라 특강 제안건"
                      className="w-full rounded-lg border border-brand-outline-variant/60 bg-white px-3 py-2.5 text-xs text-brand-on-surface outline-hidden focus:border-brand-primary"
                      id="inquiry-title"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-brand-on-surface">상세 교육 요청 사항</label>
                    <textarea
                      required
                      rows={5}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="원하시는 일자, 대상 연령대나 직군, 실무 고민 사항을 기재해 주시면 보다 정확한 분석 및 컨설팅이 가능합니다."
                      className="w-full rounded-lg border border-brand-outline-variant/60 bg-white px-3 py-2.5 text-xs text-brand-on-surface outline-hidden focus:border-brand-primary resize-none leading-relaxed"
                      id="inquiry-details"
                    />
                  </div>

                  {/* Attached Curriculum visual block */}
                  {attachedCurriculum ? (
                    <div className="rounded-xl border border-brand-primary-container/30 bg-blue-50/50 p-4 flex items-center justify-between" id="attached-box">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-primary-container/20 text-brand-primary">
                          <FileText className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-brand-on-surface">AI Custom Syllabus Attached</p>
                          <p className="text-[10px] text-brand-on-surface-variant font-medium max-w-[280px] truncate">
                            {attachedCurriculum.title}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onRemoveAttachment}
                        className="rounded-full p-1.5 text-red-600 hover:bg-neutral-100"
                        title="Remove attachment"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-brand-outline-variant bg-brand-surface p-4 text-center">
                      <p className="text-[11px] font-bold text-brand-on-surface-variant">
                        📎 생성된 맞춤형 교육 가정이 없습니다. <br />
                        <span className="text-brand-primary font-normal">Curriculum 섹션의 AI 커스터마이저 도구로 맞춤 강의 시놉시스를 먼저 생성해 보실 수도 있습니다.</span>
                      </p>
                    </div>
                  )}

                  {/* Submit buttons */}
                  <div className="pt-4 border-t border-brand-outline-variant/20 flex gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 rounded-xl border border-brand-outline-variant bg-transparent py-3.5 text-xs font-extrabold text-brand-on-surface hover:bg-brand-surface"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 flex justify-center items-center gap-2 rounded-xl bg-brand-primary py-3.5 text-xs font-extrabold text-white shadow-md hover:bg-brand-primary-container disabled:opacity-60"
                      id="submit-inquiry-btn"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Gemini 실시간 제안 검토 중...</span>
                        </>
                      ) : (
                        <span>강연 상담 접수 발송</span>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* Inquiry Success & Gemini Intelligent Feedback Receipt */
                <div className="space-y-8 animate-fade-in" id="inquiry-result-view">
                  
                  {/* Icon message */}
                  <div className="flex flex-col items-center text-center gap-2.5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h4 className="text-xl font-extrabold text-brand-on-surface">문의 등록 및 접수 분석 완료!</h4>
                    <p className="max-w-md text-xs leading-relaxed text-brand-on-surface-variant">
                      담당자님의 귀한 섭외 제안이 안전하게 기록되었습니다. 입력된 정보를 기반으로 인공지능이 도출한 매니저 가이드와 수락 이메일 답장안입니다.
                    </p>
                  </div>

                  {/* Box 1: Custom Client communication draft */}
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/20 p-5">
                    <div className="flex items-center justify-between border-b border-brand-outline-variant/20 pb-4 mb-4">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-brand-primary" />
                        <span className="text-xs font-black text-brand-primary">한희경 강사 사무실 공식 가상 회신 메일</span>
                      </div>
                      <button
                        onClick={handleCopyText}
                        className="flex items-center gap-1 rounded-md bg-white border border-brand-outline-variant/30 px-2.5 py-1 text-[10px] font-bold text-brand-on-surface hover:bg-brand-surface"
                      >
                        {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                        <span>{copied ? "클립보드 복사됨" : "답변 복사"}</span>
                      </button>
                    </div>

                    <div className="whitespace-pre-wrap rounded-xl bg-white p-4 text-xs leading-relaxed tracking-wide text-brand-on-surface-variant font-medium border border-brand-outline-variant/15 select-all max-h-[220px] overflow-y-auto">
                      {analysisResult.clientAcknowledgeMessage}
                    </div>
                  </div>

                  {/* Box 2: Han's custom preparation checklist */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-extrabold tracking-wider text-brand-primary uppercase">강의 성공을 위한 실무 준비 레코드</h5>
                    <div className="grid gap-3 sm:grid-cols-1">
                      {analysisResult.instructorPreparationChecklist.map((item, i) => (
                        <div key={i} className="flex gap-3 leading-relaxed rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs font-bold text-brand-on-surface-variant">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary text-white text-[10px] font-extrabold">
                            {i+1}
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Box 3: Strategic consultant recommendation */}
                  <div className="rounded-xl bg-brand-surface-container-low p-4 text-left border border-brand-outline-variant/20">
                    <h5 className="text-xs font-extrabold text-brand-primary flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>강연 기획자 상담 팁</span>
                    </h5>
                    <p className="text-xs text-brand-on-surface-variant font-bold leading-relaxed">
                      {analysisResult.consultantRecommendation}
                    </p>
                  </div>

                  {/* Control button to restart */}
                  <div className="pt-6 border-t border-brand-outline-variant/20 flex justify-center">
                    <button
                      onClick={handleReset}
                      className="flex items-center gap-2 rounded-full border border-brand-outline-variant bg-transparent px-6 py-3 text-xs font-bold text-brand-on-surface hover:bg-brand-surface"
                      id="reset-inquiry-btn"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>새 문의 등록하기</span>
                    </button>
                  </div>

                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
