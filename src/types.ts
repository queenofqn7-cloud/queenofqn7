export interface SyllabusModule {
  moduleName: string;
  duration: string;
  description: string;
  handsOnPractice: string;
}

export interface CustomCurriculum {
  title: string;
  recommendedDuration: string;
  targetDescription: string;
  learningObjectives: string[];
  syllabus: SyllabusModule[];
  expectedOutcomes: string[];
}

export interface InquiryFormFields {
  title: string;
  name: string;
  orgName: string;
  email: string;
  scale: string;
  details: string;
  inquiryType: "speaking" | "profile" | "corporate";
}

export interface InquiryAnalysisResult {
  clientAcknowledgeMessage: string;
  instructorPreparationChecklist: string[];
  consultantRecommendation: string;
}

export interface SavedInquiry {
  id: string;
  timestamp: string;
  fields: InquiryFormFields;
  analysis?: InquiryAnalysisResult;
  attachedCurriculum?: CustomCurriculum;
}
