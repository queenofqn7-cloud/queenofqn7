import React from "react";
import { Landmark, GraduationCap, Building2 } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      num: "01",
      title: "정부 및 공공기관 AI 교육",
      description: "행정안전부, 서울시청, 한국전력공사 등 대한민국 핵심 주요 공공기관 임직원분들을 대상으로 행정 프로세스 스마트화 및 오토메이션 자동화 특강을 성공적으로 완수했습니다.",
      icon: <Landmark className="h-5 w-5 text-brand-primary" />
    },
    {
      num: "02",
      title: "대학교 및 학술기관 정기 출강",
      description: "서울대학교, 고려대학교, 성균관대학교 등 유수 대학교 교육기관에서 학부생 및 대학원 과정, 전공 교수요원·교직원 패널을 대상으로 학술 보고서와 문헌 탐색용 생성형 AI 가치를 실증했습니다.",
      icon: <GraduationCap className="h-5 w-5 text-brand-primary" />
    },
    {
      num: "03",
      title: "글로벌 민간 기업 디지털 트랜스포메이션 교육",
      description: "삼성전자, SK텔레콤, 현대자동차 등의 다수 엔터프라이즈 임직원 실무 특강 및 정밀 워크숍을 기획하여, 생성 인공지능 기반 오피스 작업 혁신 및 생산성 10배 단축 마스터 과정을 보급했습니다.",
      icon: <Building2 className="h-5 w-5 text-brand-primary" />
    }
  ];

  return (
    <section id="experience" className="bg-white py-20 border-t border-brand-outline-variant/10">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          
          {/* Left descriptor */}
          <div className="w-full lg:w-1/3 text-left">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Instructor Track Record</span>
            <h2 className="mt-2 text-3xl font-extrabold text-brand-on-surface">주요 경력</h2>
            <div className="mt-4 h-1 w-12 rounded-full bg-brand-primary-container" />
            <p className="mt-4 text-sm leading-relaxed text-brand-on-surface-variant">
              이론 설명에 그치지 않고 수강생 스스로 해결책을 찾도록 훈련합니다. 공공, 대학, 산업계를 아우르는 풍성한 출강 레코드가 그 독보성을 증명합니다.
            </p>
          </div>

          {/* Right Milestone Lists */}
          <div className="flex-1 space-y-6">
            {experiences.map((exp) => (
              <div
                key={exp.num}
                className="group relative flex items-start gap-6 rounded-2xl border border-brand-outline-variant/10 bg-white p-6 shadow-2xs transition-all duration-300 hover:border-brand-primary-container/20 hover:shadow-sm"
              >
                {/* Milestone Number */}
                <span className="text-2xl font-black text-brand-primary-container select-none sm:text-3xl">
                  {exp.num}
                </span>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    {exp.icon}
                    <h4 className="text-base font-extrabold text-brand-on-surface sm:text-lg">
                      {exp.title}
                    </h4>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-brand-on-surface-variant">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
