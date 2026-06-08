import React from "react";
import { Lightbulb, BrainCircuit, Landmark, Award } from "lucide-react";

export default function Profile() {
  const profileTags = ["#GenerativeAI", "#ChatGPT Expert", "#EdTech", "#CustomGPTs"];

  return (
    <section id="profile" className="bg-white py-20">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">
          
          {/* Left Column - Biographical Sticky Card */}
          <div className="w-full lg:sticky lg:top-24 lg:w-1/3">
            <div className="rounded-3xl border border-brand-outline-variant/30 bg-brand-surface-container-low p-8 shadow-sm">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Instructor Profile</span>
              <h2 className="mt-2 text-2xl font-extrabold text-brand-on-surface">한희경</h2>
              <div className="mt-4 h-1 w-12 rounded-full bg-brand-primary-container" />
              
              <p className="mt-6 text-sm leading-relaxed text-brand-on-surface-variant">
                AI 기술의 대중화와 공평한 교육 기회를 고민하는 교육 전문가입니다. 공공기관, 대학교, 대기업 등 수많은 선도 현장에서 단순한 이론적 지루함보다는, 수강생이 당장 오늘 나의 실무 업무에 적용 및 즉시 자동화 가능한 **초실용적 실습 위주 교육**을 최우선 가치로 지향합니다.
              </p>

              {/* Hashtag List */}
              <div className="mt-8 flex flex-wrap gap-2">
                {profileTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-primary border border-brand-outline-variant/20 shadow-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Secondary Grid Callouts */}
          <div className="flex-1 space-y-8">
            <div>
              <h3 className="text-xl font-bold text-brand-on-surface">핵심 역량 및 교육 특징</h3>
              <p className="mt-2 text-sm text-brand-on-surface-variant">
                학습 만족도 최고 평점 4.9가 증명하는 한희경 강사만의 확실한 차별화 포인트입니다.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              
              {/* Card 1: 교육 철학 */}
              <div className="group rounded-2xl bg-brand-surface-bright p-8 border border-brand-outline-variant/10 shadow-xs transition-all duration-300 hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary-container/10 text-brand-primary transition-all group-hover:scale-105">
                  <Lightbulb className="h-6 w-6" />
                </div>
                <h4 className="mt-6 text-lg font-bold text-brand-on-surface">교육 철학</h4>
                <p className="mt-3 text-sm leading-relaxed text-brand-on-surface-variant">
                  기술적 배경지식이 없는 비전공자의 눈높이에 완전히 맞추어, 구글링조차 낯선 입문자들도 100% 원리와 쓰임새를 이해하고 보람차게 돌아가는 강의를 약속드립니다.
                </p>
              </div>

              {/* Card 2: 전문성 */}
              <div className="group rounded-2xl bg-brand-surface-bright p-8 border border-brand-outline-variant/10 shadow-xs transition-all duration-300 hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary-container/10 text-brand-primary transition-all group-hover:scale-105">
                  <BrainCircuit className="h-6 w-6" />
                </div>
                <h4 className="mt-6 text-lg font-bold text-brand-on-surface">강화된 전문성</h4>
                <p className="mt-3 text-sm leading-relaxed text-brand-on-surface-variant">
                  매주 진화하는 글로벌 생성형 AI 거대 모델들의 최신 트렌드를 정확하고 예리하게 분석하여, 현업 실무자들이 가장 높은 효율을 발휘할 수 있는 실제 프롬프트 설계법을 고안해 냅니다.
                </p>
              </div>

              {/* Card 3: 실전에 즉시 유효한 템플릿 */}
              <div className="group rounded-2xl bg-brand-surface-bright p-8 border border-brand-outline-variant/10 shadow-xs transition-all duration-300 hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary-container/10 text-brand-primary transition-all group-hover:scale-105">
                  <Landmark className="h-6 w-6" />
                </div>
                <h4 className="mt-6 text-lg font-bold text-brand-on-surface">기관/조직 맞춤형 최적화</h4>
                <p className="mt-3 text-sm leading-relaxed text-brand-on-surface-variant">
                  공공 조직의 행정 비효율 해소용, 혹은 민간 엔터프라이즈 마케팅 프로세스 등 해당 단체의 환경과 목표 조건에 직결된 특제 시나리오 기반 맞춤 교육 자료를 제공합니다.
                </p>
              </div>

              {/* Card 4: 신뢰할 수 있는 강연 */}
              <div className="group rounded-2xl bg-brand-surface-bright p-8 border border-brand-outline-variant/10 shadow-xs transition-all duration-300 hover:shadow-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary-container/10 text-brand-primary transition-all group-hover:scale-105">
                  <Award className="h-6 w-6" />
                </div>
                <h4 className="mt-6 text-lg font-bold text-brand-on-surface">검증된 강사 평판</h4>
                <p className="mt-3 text-sm leading-relaxed text-brand-on-surface-variant">
                  행정안전부, 서울시청, 삼성전자 등 최일류 공공/기업 교육에서 최고의 수강생 추천지수를 득점하여, 다회성 후속 위탁 강좌 문의가 쇄도하는 신뢰 보장 강사진입니다.
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
