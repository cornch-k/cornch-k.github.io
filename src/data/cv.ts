export type Locale = 'ko' | 'en';

export interface ExperienceItem {
  title: string;
  period: string;
  bullets: string[];
}

export interface AwardItem {
  title: string;
  date: string;
  lines?: string[];
}

export interface ProjectItem {
  name: string;
  displayUrl: string;
  href: string;
  stack: string;
  lines: string[];
}

export interface SkillRow {
  label: string;
  value: string;
}

export interface CvContent {
  lang: Locale;
  pageTitle: string;
  metaDescription: string;
  siteLabel: string;
  name: string;
  handle: string;
  affiliation: string;
  focus: string;
  contacts: { label: string; href: string; external?: boolean }[];
  sections: {
    summary: string;
    education: string;
    experience: string;
    awards: string;
    skills: string;
    projects: string;
  };
  summaryLines: string[];
  education: {
    school: string;
    major: string;
    location: string;
  };
  experiences: ExperienceItem[];
  awards: AwardItem[];
  skills: SkillRow[];
  projects: ProjectItem[];
  footerLeft: string;
  footerRight: string;
}

const commonContacts = [
  { label: 'cornch@icloud.com', href: 'mailto:cornch@icloud.com', external: false },
  { label: 'github.com/cornch-k', href: 'https://github.com/cornch-k', external: true },
  { label: 'searchemist.com', href: 'https://searchemist.com', external: true },
];

export const cvData: Record<Locale, CvContent> = {
  ko: {
    lang: 'ko',
    pageTitle: 'Ahn Gi Gyeom (Cornch)',
    metaDescription:
      '한국항공대학교 소프트웨어학과 Ahn Gi Gyeom (Cornch) — 임베디드 시스템, 온디바이스 AI, AI 에이전트',
    siteLabel: 'cornch-k.github.io',
    name: 'Ahn Gi Gyeom',
    handle: 'Cornch',
    affiliation: '한국항공대학교 소프트웨어학과 4학년',
    focus: '임베디드 시스템 · 온디바이스 AI · AI 에이전트',
    contacts: commonContacts,
    sections: {
      summary: '소개',
      education: '학력',
      experience: '경력',
      awards: '수상 및 대외활동',
      skills: '기술 스택 및 언어',
      projects: '프로젝트',
    },
    summaryLines: [
      'AI 에이전트와 모델 응용을 중심으로 공부하고 있습니다.',
      '궁극적으로는 제한된 하드웨어 위에서 직접 실행되는 임베디드·온디바이스 AI를 지향합니다.',
    ],
    education: {
      school: '한국항공대학교 (Korea Aerospace University)',
      major: '소프트웨어학과 학사 과정 (4학년 재학)',
      location: '경기도 고양시',
    },
    experiences: [
      {
        title: '주식회사 레이시오 · 임베디드 시스템 인턴십',
        period: '2026.01, 2026.03 – 06',
        bullets: [
          'nRF52840DK 기반 BLE·ANT+ 임베디드 펌웨어 개발',
          '기존 레거시 C 코드베이스의 Rust 포팅 수행',
        ],
      },
    ],
    awards: [
      {
        title: '한국항공대학교 산학프로젝트 3위 (AI융합대학 학장상)',
        date: '2026.12',
        lines: [
          '외국인 관광객을 위한 경복궁 다국어 안내 서비스의 실시간 AI-STT·번역 자막 파이프라인 개발',
          '(VAD, Amazon Transcribe, 후처리, Amazon Translate 기반 구현)',
        ],
      },
      {
        title: 'SK hynix AI Hackathon 2026 — 본선 진출 (Finalist)',
        date: '2026.11',
      },
    ],
    skills: [
      { label: '프로그래밍', value: 'C, C++, Rust, Python' },
      { label: '임베디드', value: 'nRF52840DK (BLE, ANT+), STM32F411RE, ESP32-S3 (ESP-IDF)' },
      { label: 'AI · 도구', value: 'LangGraph, Hugging Face, Linux, Git' },
      { label: '언어', value: '한국어(모국어), 영어, 일본어 (JLPT N1 준비)' },
    ],
    projects: [
      {
        name: 'Searchemist',
        displayUrl: 'searchemist.com',
        href: 'https://searchemist.com',
        stack: 'State Machine · AI Agent · MLX · ANE',
        lines: [
          'Mac용 온디바이스 AI 에이전트 런처(공개 베타)로, State Machine 기반 에이전트 구현',
          '전체 파인튜닝한 2B VLM을 MLX GPU와 Apple Neural Engine에서 로컬 구동',
        ],
      },
      {
        name: 'baton',
        displayUrl: 'github.com/cornch-k/baton',
        href: 'https://github.com/cornch-k/baton',
        stack: 'Shell · AI Agent',
        lines: [
          '서로 다른 모델과 관점의 서브에이전트가 바통을 이어받아 저장소 작업을 진행하는 릴레이 루프 도구',
        ],
      },
      {
        name: 'persona-sim',
        displayUrl: 'github.com/cornch-k/persona-sim',
        href: 'https://github.com/cornch-k/persona-sim',
        stack: 'Python · AI Agent',
        lines: [
          'MatrAIx_Persona_1M 기반 정성 패널과 Wilson CI 정량 라운드로 소비자 반응을 모의 실험하는 에이전트 스킬',
        ],
      },
    ],
    footerLeft: 'Ahn Gi Gyeom (Cornch)',
    footerRight: 'Last updated 2026.12.29',
  },

  en: {
    lang: 'en',
    pageTitle: 'Ahn Gi Gyeom (Cornch)',
    metaDescription:
      'Ahn Gi Gyeom (Cornch) — Software Engineering student at Korea Aerospace University focusing on embedded systems, on-device AI, and AI agents.',
    siteLabel: 'cornch-k.github.io',
    name: 'Ahn Gi Gyeom',
    handle: 'Cornch',
    affiliation: 'Software Engineering (4th Year), Korea Aerospace University',
    focus: 'Embedded Systems · On-Device AI · AI Agents',
    contacts: commonContacts,
    sections: {
      summary: 'SUMMARY',
      education: 'EDUCATION',
      experience: 'EXPERIENCE',
      awards: 'AWARDS & ACTIVITIES',
      skills: 'SKILLS & LANGUAGES',
      projects: 'PROJECTS',
    },
    summaryLines: [
      'Currently studying AI agents and practical ML model applications.',
      'Ultimately aiming toward embedded and on-device AI running on constrained hardware.',
    ],
    education: {
      school: 'Korea Aerospace University',
      major: 'B.S. in Software Engineering (4th Year)',
      location: 'Goyang, South Korea',
    },
    experiences: [
      {
        title: 'Ratio Inc. · Embedded Systems Intern',
        period: 'Jan 2026, Mar – Jun 2026',
        bullets: [
          'Developed BLE and ANT+ embedded firmware on nRF52840DK',
          'Ported legacy C firmware codebase to Rust',
        ],
      },
    ],
    awards: [
      {
        title: "KAU Industry-Academia Project — 3rd Place (Dean's Award, College of AI Convergence)",
        date: 'Dec 2026',
        lines: [
          'Real-time AI-STT and translation pipeline for a multilingual Gyeongbokgung visitor guide.',
          '(Built with VAD, Amazon Transcribe, post-processing, and Amazon Translate)',
        ],
      },
      {
        title: 'SK hynix AI Hackathon 2026 — Finalist',
        date: 'Nov 2026',
      },
    ],
    skills: [
      { label: 'Programming', value: 'C, C++, Rust, Python' },
      { label: 'Embedded', value: 'nRF52840DK (BLE, ANT+), STM32F411RE, ESP32-S3 (ESP-IDF)' },
      { label: 'AI & Tools', value: 'LangGraph, Hugging Face, Linux, Git' },
      { label: 'Languages', value: 'Korean (Native), English, Japanese (JLPT N1 prep)' },
    ],
    projects: [
      {
        name: 'Searchemist',
        displayUrl: 'searchemist.com',
        href: 'https://searchemist.com',
        stack: 'State Machine · AI Agent · MLX · ANE',
        lines: [
          'On-device AI agent launcher for Mac (public beta) built with a state-machine agent.',
          'Runs a full fine-tuned 2B VLM locally on MLX GPU and Apple Neural Engine.',
        ],
      },
      {
        name: 'baton',
        displayUrl: 'github.com/cornch-k/baton',
        href: 'https://github.com/cornch-k/baton',
        stack: 'Shell · AI Agent',
        lines: [
          'Agent relay loops where fresh subagents with different models pass the baton across a repo.',
        ],
      },
      {
        name: 'persona-sim',
        displayUrl: 'github.com/cornch-k/persona-sim',
        href: 'https://github.com/cornch-k/persona-sim',
        stack: 'Python · AI Agent',
        lines: [
          'Agent skill simulating consumer reactions on MatrAIx_Persona_1M with panels and Wilson CI.',
        ],
      },
    ],
    footerLeft: 'Ahn Gi Gyeom (Cornch)',
    footerRight: 'Last updated 2026.12.29',
  },
};
