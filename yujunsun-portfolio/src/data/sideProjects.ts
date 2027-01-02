import deepdevMain from "@assets/projects/deepdev/01-main-deepdev.png"
import blogMain from "@assets/projects/blog/01-main-tech.png"
import audioStudioMain from "@assets/projects/audio-studio/01-main-audio-studio.png"
import onginoteMain from "@assets/projects/onginote/01-main-onginote.png"
import deckgakMain from "@assets/projects/deckgak/05-finder-deckgak.png"
import checkflowMain from "@assets/projects/checkflow/01-ai-step-checkflow.png"

export type SideProjectStatus = "live" | "local" | "prototype"

export interface SideProject {
  name: string
  status: SideProjectStatus
  description: string
  stack: string
  image?: { src: string; alt: string }
  siteUrl?: string
  githubUrl?: string
  /** 상세 페이지 slug (src/data/sideProjectDetails.ts) */
  detailSlug?: string
  /** false면 화면에 표시하지 않습니다. 내용을 채운 뒤 true로 바꾸세요. */
  published: boolean
}

export const sideProjects: SideProject[] = [
  {
    name: "덱각",
    status: "live",
    description:
      "유튜브 공략 영상을 AI로 매일 분석해 '이 템이 나오면 이 덱'을 알려주는 롤토체스 덱 추천 사이트. Claude Code를 개발 에이전트로 두고 명세·규칙·검증 절차로 일을 맡겼고, 영상 분석은 Gemini 무료 등급으로 비용 없이 돌립니다. 티어는 AI가 아닌 라이엇 전적으로 계산합니다.",
    stack: "Next.js · TypeScript · Supabase · Gemini API · Claude Code",
    siteUrl: "https://deckgak.vercel.app/",
    detailSlug: "deckgak",
    image: {
      src: deckgakMain,
      alt: "덱각 덱 찾기 — 가진 템과 기물로 갈 만한 덱 추천"
    },
    published: true
  },
  {
    name: "체크플로",
    status: "local",
    description:
      "AI가 일하고, 사람이 봐야 할 곳에서 멈추는 데스크톱 업무 자동화 앱. 외부 프로그램에 맡기던 덱각의 쇼츠 제작(11단계)을 직접 만든 Electron 앱으로 옮겼습니다. AI 단계는 내 PC의 Claude Code 구독으로 돌고, 사람이 확인하기 전에는 업로드가 실행되지 않습니다. 켜면 밤사이 수집·전적·유튜브 숫자를 모은 현황 화면이 먼저 보입니다.",
    stack: "Electron · Node.js · Claude Code (headless)",
    detailSlug: "checkflow",
    image: {
      src: checkflowMain,
      alt: "체크플로 — AI 단계 결과와 Claude 사용량"
    },
    published: true
  },
  {
    name: "온기노트",
    status: "live",
    description:
      "캐릭터와 함께하는 연애·인간관계 고민 상담 웹앱. 판단·답변·정리·리포트를 역할별 모델에 나눠 맡기고, 46개 사례 평가 세트로 답변 품질을 측정합니다. 프롬프트 캐싱과 사용량 한도로 비용을 관리하고, 월 구독·단건 결제까지 갖춰 Vercel에 배포해 운영 중입니다.",
    stack: "Next.js · TypeScript · Supabase · Claude API",
    siteUrl: "https://onginote.vercel.app/",
    detailSlug: "onginote",
    image: {
      src: onginoteMain,
      alt: "온기노트 상담 화면 — 상황 해석, 행동 플랜, 상담 정리 카드"
    },
    published: true
  },
  {
    name: "DeepDev",
    status: "live",
    description:
      "개념 그래프 기반 AI 학습 플랫폼. 숙련도 측정부터 인증·결제·배포까지 혼자 구축했습니다.",
    stack: "Next.js · NestJS · PostgreSQL",
    image: { src: deepdevMain, alt: "DeepDev 메인 화면" },
    siteUrl: "https://deepdev.info/",
    githubUrl: "https://github.com/YujunSun0/DeepDev",
    detailSlug: "deepdev",
    published: true
  },
  {
    name: "개인 기술 블로그",
    status: "live",
    description:
      "기술 블로그·갤러리·관리자 CMS를 설계·구현하고 운영 중입니다. Supabase Auth 기반 권한 관리와 SEO를 적용했습니다.",
    stack: "Next.js · Supabase · Vercel",
    image: { src: blogMain, alt: "개인 기술 블로그 메인 화면" },
    siteUrl: "https://yujunsun.tech/",
    githubUrl: "https://github.com/YujunSun0/Personal-Blog",
    detailSlug: "tech-blog",
    published: true
  },
  {
    name: "Audio Studio",
    status: "local",
    description:
      "YouTube 링크 하나로 MP3 추출과 AI 보컬 분리까지 처리하는 로컬 웹앱. fp16·overlap 튜닝으로 분리 속도를 약 4배 높였고, SSE 진행률 표시와 Web Audio API 기반 트랙 믹서를 직접 구현했습니다.",
    stack: "React · TypeScript · FastAPI · PyTorch · Web Audio API",
    image: { src: audioStudioMain, alt: "Audio Studio 메인 화면" },
    githubUrl: "https://github.com/YujunSun0/audio-studio",
    detailSlug: "audio-studio",
    published: true
  }
]
