import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client strictly using the system-skill pattern
const apiKey = process.env.GEMINI_API_KEY;
const aiConfig = {
  apiKey: apiKey || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
};
const ai = new GoogleGenAI(aiConfig);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// Post endpoint: Generate custom curriculum using Gemini
app.post("/api/generate-curriculum", async (req, res) => {
  const { orgType, level, interests, duration } = req.body;

  if (!orgType || !level || !interests || !duration) {
    return res.status(400).json({ error: "Missing required curriculum options." });
  }

  const prompt = `You are Han Hee-kyung, an elite AI Education Expert training corporate teams, governments, and students.
Generate a professional, highly engaging, bespoke training curriculum in Korean based on the following options:
- Target Organization Type: ${orgType} (e.g. Public Sector, Corporate, University)
- Trainee Experience Level: ${level} (e.g. Absolute Beginner, Practical Intermediate, Advanced)
- Selected AI Specific Interests: ${interests.join(", ")} (e.g. ChatGPT, Image generation, Business automation)
- Training Duration Structure: ${duration} (e.g. 2 hours Special lecture, 4-6 hours workshop, 12+ hours intensive multi-day)

Your response must be returned strictly in JSON format matching the following structural schema:
{
  "title": "A highly punchy, professional, and custom Korean course title matching the target audience",
  "recommendedDuration": "e.g., 4시간 (워크숍)",
  "targetDescription": "Brief professional 2-3 sentence overview explaining why this curriculum is ideal for this specific cohort and how it solves their challenges.",
  "learningObjectives": ["3-4 precise, outcomes-driven educational goals in Korean"],
  "syllabus": [
    {
      "moduleName": "Module Name (Korean)",
      "duration": "e.g., 1.5 Hours",
      "description": "Short explanation of the concepts taught in this module.",
      "handsOnPractice": "Specific, practical tool/exercise they will run (e.g. '챗GPT 프롬프트 템플릿 실습')"
    }
  ],
  "expectedOutcomes": ["3-4 concrete workplace or academic advantages gained from completing this training in Korean"]
}

Ensure the content is detailed, creative, realistic, and highly educational (avoiding vague generalities). Do not return any markdown text format wrapper (e.g. \`\`\`json) outside the pure JSON string. Use clear Korean phrasing suitable for professional proposals.`;

  try {
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined. Using mock premium curriculum response.");
      return res.json(getMockCurriculum(orgType, level, interests, duration));
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            recommendedDuration: { type: Type.STRING },
            targetDescription: { type: Type.STRING },
            learningObjectives: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            syllabus: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  moduleName: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  description: { type: Type.STRING },
                  handsOnPractice: { type: Type.STRING }
                },
                required: ["moduleName", "duration", "description", "handsOnPractice"]
              }
            },
            expectedOutcomes: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "recommendedDuration", "targetDescription", "learningObjectives", "syllabus", "expectedOutcomes"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini curriculum generation failed:", err);
    res.status(500).json({ error: "Failed to generate curriculum using AI.", details: err.message });
  }
});

// Post endpoint: Analyze submitted inquiry and suggest a response proposal & checklist
app.post("/api/analyze-inquiry", async (req, res) => {
  const { title, name, orgName, email, scale, details, customCurriculum } = req.body;

  const prompt = `You are Han Hee-kyung, AI Education Expert. You have received the following client inquiry:
- Subject: ${title}
- Instructor Invitation from: ${name} (${orgName})
- Email / Contact: ${email}
- Expected Participant Count: ${scale}
- Specific Details or Requests: ${details}
${customCurriculum ? `- Attached Bespoke AI Curriculum: ${JSON.stringify(customCurriculum)}` : ""}

Generate a highly professional, polite, and reassuring response consultation plan in Korean. Write it from the perspective of Han Hee-kyung's office.
We must response strictly in JSON format conforming to this structural schema:
{
  "clientAcknowledgeMessage": "A beautifully written, custom response email draft in polite Korean, welcoming the opportunity, thanking them, highlighting matching components from their inquiry, and laying out immediate next steps. Friendly and professional.",
  "instructorPreparationChecklist": ["3-4 items explaining how Han should prepare specifically for this organization (e.g. '행정업무 자동화 템플릿 사전 분석')"],
  "consultantRecommendation": "A 2-3 sentence strategic recommendation on how to maximize the success of this session (e.g. offline workshop vs hybrid, pre-survey recommendation)."
}

Do not return any markdown text formats (e.g. \`\`\`json) outside the pure JSON string.`;

  try {
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not defined. Using mock inquiry analysis.");
      return res.json(getMockInquiryAnalysis(name, orgName, details));
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            clientAcknowledgeMessage: { type: Type.STRING },
            instructorPreparationChecklist: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            consultantRecommendation: { type: Type.STRING }
          },
          required: ["clientAcknowledgeMessage", "instructorPreparationChecklist", "consultantRecommendation"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json(parsedData);
  } catch (err: any) {
    console.error("Gemini inquiry analysis failed:", err);
    res.status(500).json({ error: "Failed to analyze inquiry using AI.", details: err.message });
  }
});

function getMockCurriculum(orgType: string, level: string, interests: string[], duration: string) {
  return {
    title: `${orgType} 맞춤형 생성형 AI 혁신 실무 교육`,
    recommendedDuration: duration,
    targetDescription: `${orgType} 임직원분들의 핵심 니즈를 반영하여, AI 실무 능력을 극대화하기 위해 설계된 교육과정입니다. ${level} 단계에 최적화된 맞춤형 커리큘럼입니다.`,
    learningObjectives: [
      "생성형 AI의 기본 동작 원리를 이해하고 비효율적 업무 요소 파악",
      "실무에서 즉시 사용 가능한 프롬프트 템플릿 마스터",
      "각자의 역할(직군)에 최적화된 맞춤형 문제 해결력 습득"
    ],
    syllabus: [
      {
        moduleName: "1단계: 생성형 AI 최신 트렌드 및 실무 이해",
        duration: "1.5시간",
        description: `최신 멀티모달 AI 트렌드 및 ${interests.join(", ")} 기술 요약 분석`,
        handsOnPractice: "실제 생성형 AI 적용 모바일/PC 기본 연동 및 프롬프트 실습"
      },
      {
        moduleName: "2단계: 초격차 업무 자동화 실무 적용",
        duration: "2시간",
        description: "보고서 작성, 이메일 답장, 보도자료 초안 작성 등 실습 위주 교육",
        handsOnPractice: "맞춤형 프롬프트 엔지니어링 템플릿을 활용한 10배 빠른 업무 단축"
      }
    ],
    expectedOutcomes: [
      "반복적인 행정 업무 시간을 50% 이상 절감",
      "데이터 분석 및 트렌드 파악에 드는 시간 단축",
      "체계적인 인공지능 도구 접목을 통한 조직 디지털 혁신 가속"
    ]
  };
}

function getMockInquiryAnalysis(name: string, orgName: string, details: string) {
  return {
    clientAcknowledgeMessage: `안녕하세요 ${orgName} ${name} 담당자님,\n\nAI 교육전문가 한희경 사무국입니다. 귀한 강연 제안에 깊이 감사드립니다.\n\n요청해주신 "${details || 'AI 특강'}" 내용과 관련해, 요청 대상을 면밀히 분석한 최적의 강의 계획서 및 포트폴리오를 메일로 발송해 드리겠습니다. 조속한 세부 일정 조율을 위해 빠른 시일 내에 연락드리겠습니다.\n\n감사합니다.\n한희경 드림`,
    instructorPreparationChecklist: [
      `${orgName}의 최신 주요 보도자료 및 연간 업무 계획 분석`,
      `임직원분들의 사전 AI 활용 수준 파악을 위한 간이 서베이 준비`,
      `대표 직군에 맞춤화된 프롬프트 실습 데이터 준비`
    ],
    consultantRecommendation: `해당 교육은 실무 비중이 높으므로 가능한 개별 노트북을 지참하는 대면 워크숍 형태로 진행 시 효과가 극대화됩니다.`
  };
}

// Vite middleware setup for full-stack
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
