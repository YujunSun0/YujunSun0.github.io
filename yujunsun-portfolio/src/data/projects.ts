import sourcingHome from "@assets/projects/sourcing/01-home-sourcing.png"
import sourcingGraph from "@assets/projects/sourcing/02-graph-sourcing.png"
import blogQuizMain from "@assets/projects/blog-quiz/01-main-blog.png"
import blogQuizResult from "@assets/projects/blog-quiz/02-result-blog.png"
import blogQuizStrapi from "@assets/projects/blog-quiz/03-strapi-blog.png"

export interface ProjectImage {
  src: string
  alt: string
  caption: string
}

export interface DiagramNode {
  title: string
  description?: string
}

/** 화면 캡처가 없는 프로젝트는 구조도로 설명합니다. */
export type ProjectDiagram =
  | {
      type: "before-after"
      beforeLabel: string
      before: DiagramNode[]
      afterLabel: string
      after: DiagramNode[]
      caption: string
    }
  | {
      type: "flow"
      steps: DiagramNode[]
      caption: string
    }

export type TaskStepLabel = "상황" | "문제" | "판단" | "구현" | "해결" | "결과"

export interface ProjectTask {
  title: string
  steps: Array<{ label: TaskStepLabel; text: string }>
  /** 이 작업을 설명하는 구조도 (단계 아래에 보입니다) */
  diagram?: ProjectDiagram
}

export interface ProjectMetaItem {
  label: string
  lines: string[]
}

export interface ProjectDetail {
  slug: string
  company: string
  period: string
  name: string
  /** 목록에 보이는 한 줄 성과 */
  outcome: string
  /** 목록에 보이는 한 줄 설명 */
  summary: string
  /** 상세 페이지 상단 도입 문단 */
  lead: string
  meta: ProjectMetaItem[]
  images?: ProjectImage[]
  diagram?: ProjectDiagram
  tasks: ProjectTask[]
  /** 아직 작성하지 않았다면 비워두면 섹션이 숨겨집니다. */
  learnings?: string
  /** 상세 페이지 상단에 표시할 외부 링크 (사이트, GitHub 등) */
  links?: Array<{ label: string; href: string }>
}

export const projectDetails: ProjectDetail[] = [
  {
    slug: "partner-platform",
    company: "주식회사 토탈셀러",
    period: "2025.05 – 2026.03",
    name: "협업체 상담 신청 플랫폼",
    outcome:
      "30+ 파트너사 상담 페이지를 하나로 통합, 신규 파트너 추가 6시간 → 5분",
    summary:
      "파트너별로 따로 만들던 페이지를 서브도메인과 설정 파일 기반의 단일 앱으로 합쳐, 신규 파트너 추가를 설정 한 블록으로 줄였습니다.",
    lead: "협업 파트너사를 통해 들어온 고객이 서비스 상담을 신청하는 페이지입니다. 파트너가 늘 때마다 페이지를 복제해 만들던 방식을, 서브도메인으로 파트너를 알아보고 설정 파일 하나로 화면·신청 폼·관리자 화면을 함께 바꾸는 단일 앱으로 바꿨습니다. 30곳 이상의 파트너를 한 코드로 운영하며, 신규 파트너 추가 작업을 6시간에서 5분 이내로 줄였습니다.",
    meta: [
      { label: "역할", lines: ["프론트엔드 개발", "구조 설계·구현"] },
      {
        label: "성과",
        lines: ["파트너 추가 6시간 → 5분", "파트너 30+ 한 코드로 운영"]
      },
      {
        label: "기술",
        lines: ["Next.js (App Router),", "TypeScript, Tailwind CSS"]
      },
      { label: "서비스", lines: ["운영 종료", "화면 대신 구조도로 설명"] }
    ],
    diagram: {
      type: "before-after",
      beforeLabel: "BEFORE · 파트너마다 별도 페이지",
      before: [
        {
          title: "파트너 A 페이지",
          description: "페이지 복제 · 문구·폼 수정 · 배포"
        },
        { title: "파트너 B 페이지", description: "같은 작업 반복" },
        {
          title: "관리자 화면",
          description: "파트너 목록·이름·접속경로를 여러 파일에서 따로 수정"
        }
      ],
      afterLabel: "AFTER · 하나의 앱 + 설정 파일",
      after: [
        {
          title: "서브도메인 → 파트너 코드",
          description:
            "partner.도메인으로 들어오면 미들웨어가 /[partner]로 rewrite"
        },
        {
          title: "파트너 설정 한 곳",
          description:
            "배너·신청 폼 종류·접속경로 목록·관리자 권한을 한 파일에서"
        },
        {
          title: "공통 화면이 설정을 읽음",
          description: "신청 페이지·신청 폼·관리자 목록이 같은 설정 사용"
        }
      ],
      caption:
        "신규 파트너는 설정 한 블록과 배너 이미지만 추가하면 신청 페이지와 관리자 화면이 함께 생깁니다."
    },
    tasks: [
      {
        title: "페이지 복제를 설정 한 블록으로 바꾸기",
        steps: [
          {
            label: "상황",
            text: "파트너사마다 상담 신청 페이지를 복제해 만들고, 문구·배너·신청 폼을 고쳐 배포했습니다. 파트너가 30곳을 넘으면서 같은 수정을 여러 페이지에 반복해야 했고, 신규 파트너 하나를 여는 데 약 6시간이 걸렸습니다."
          },
          {
            label: "판단",
            text: "페이지들을 비교해 보니 파트너마다 다른 것은 배너, 보여줄 신청 폼(제로리스크·셀독), 접속경로 선택지, 관리자 화면의 이름 정도였습니다. 화면 로직은 같으니, 다른 부분만 데이터로 빼면 페이지는 하나로 충분하다고 판단했습니다."
          },
          {
            label: "구현",
            text: "Next.js 미들웨어에서 Host 헤더의 서브도메인을 읽어, 등록된 파트너면 주소창은 그대로 두고 내부적으로만 /[partner] 동적 라우트로 rewrite했습니다. 등록되지 않은 서브도메인은 404로 보냅니다."
          },
          {
            label: "구현",
            text: "파트너 정보(코드·이름·관리자 역할·배너·이미지 크기·신청 폼 종류·접속경로 목록)를 설정 파일 한 곳에 모으고, 신청 페이지·신청 폼·관리자 내비게이션·신청 목록 필터가 모두 이 설정을 읽게 했습니다. 폼이 두 종류인 파트너만 전환 버튼을 보여주고, 신청서에는 서브도메인에서 얻은 파트너 코드를 함께 보냅니다."
          },
          {
            label: "구현",
            text: "파트너 계정으로 관리자 화면에 들어오면 역할에 맞는 파트너가 기본 선택되어 자기 파트너의 신청 목록부터 보이게 했습니다. 전용 랜딩이 필요한 파트너 몇 곳만 별도 컴포넌트로 분기했습니다."
          },
          {
            label: "결과",
            text: "신규 파트너 추가 작업 6시간 → 5분 이내(약 90% 단축). 30곳 이상을 한 코드로 운영하고, 공통 수정은 한 번에 모든 파트너에 반영"
          }
        ],
        diagram: {
          type: "flow",
          steps: [
            {
              title: "파트너 서브도메인 접속",
              description: "파트너마다 고유한 3차 도메인"
            },
            {
              title: "미들웨어 rewrite",
              description: "등록된 파트너면 /[partner]로, 주소창은 그대로"
            },
            {
              title: "파트너 설정 조회",
              description: "배너 · 신청 폼 종류 · 접속경로 목록"
            },
            {
              title: "공통 신청 폼",
              description: "파트너 코드와 함께 신청서 제출"
            },
            {
              title: "관리자 화면",
              description: "역할에 맞는 파트너 신청 목록이 기본 선택"
            }
          ],
          caption:
            "한 번의 접속이 설정 하나를 따라 신청 페이지와 관리자 화면까지 이어집니다."
        }
      }
    ]
  },
  {
    slug: "content-management",
    company: "주식회사 토탈셀러",
    period: "2025.11 – 2026.01",
    name: "콘텐츠 관리 시스템",
    outcome:
      "운영자가 직접 콘텐츠를 관리해 개발팀 의존도 제거, 캠페인은 동시 접속 2,000명 부하 검증",
    summary:
      "Strapi 기반 CMS를 도입해 퀴즈·캠페인 콘텐츠를 운영자가 직접 등록·공개하고, 캠페인 페이지는 E2E·부하 테스트로 검증했습니다.",
    lead: "개발팀에 요청해야만 바꿀 수 있던 콘텐츠를 운영자가 직접 관리할 수 있도록 Strapi 기반 Headless CMS를 도입했습니다. 운영자가 퀴즈를 등록하고 공개 기간을 정하면 배포 없이 바로 사이트에 반영되고, 외부에는 공개된 콘텐츠를 읽는 권한만 열었습니다. 같은 시기에 주차별로 열리는 캠페인 퀴즈 페이지를 만들고, Playwright E2E와 k6 부하 테스트로 오픈 전에 검증했습니다.",
    meta: [
      { label: "역할", lines: ["프론트엔드 개발", "CMS 설계·구축"] },
      {
        label: "성과",
        lines: [
          "콘텐츠 운영의 개발팀 의존도 제거",
          "E2E 20개 · 동시 접속 2,000명 검증"
        ]
      },
      {
        label: "기술",
        lines: ["Next.js, TypeScript,", "Strapi, Playwright, k6"]
      },
      { label: "서비스", lines: ["운영 종료", "아래는 운영 당시 캡처"] }
    ],
    images: [
      {
        src: blogQuizStrapi,
        alt: "Strapi 퀴즈 등록 화면",
        caption: "Strapi — 운영자가 직접 퀴즈 등록"
      },
      {
        src: blogQuizMain,
        alt: "블로그 퀴즈 메인 페이지",
        caption: "퀴즈 메인"
      },
      {
        src: blogQuizResult,
        alt: "블로그 퀴즈 결과 페이지",
        caption: "결과 페이지"
      }
    ],
    diagram: {
      type: "flow",
      steps: [
        {
          title: "운영자 등록",
          description: "Strapi에서 질문·보기·정답·해설 입력"
        },
        { title: "공개 설정", description: "초안/공개, 노출 기간, 활성 여부" },
        { title: "공개 읽기 권한", description: "외부에는 조회(find)만 허용" },
        {
          title: "요청 시 렌더링",
          description: "force-dynamic SSR로 바로 반영"
        },
        { title: "사이트 노출", description: "배포 없이 새 퀴즈 공개" }
      ],
      caption: "콘텐츠 변경이 개발·배포를 거치지 않고 운영자 손에서 끝납니다."
    },
    tasks: [
      {
        title: "콘텐츠 수정의 개발 의존 없애기",
        steps: [
          {
            label: "상황",
            text: "퀴즈 문항이나 캠페인 문구를 바꾸려면 개발팀에 요청하고 배포를 기다려야 해서, 운영 일정이 개발 일정에 묶여 있었습니다."
          },
          {
            label: "판단",
            text: "자주 바뀌는 것은 화면 구조가 아니라 내용이라고 보고, 화면은 Next.js에 두고 내용만 Headless CMS로 분리했습니다. 운영자에게 익숙한 관리 화면과 초안/공개 기능을 바로 쓸 수 있는 Strapi를 택했습니다."
          },
          {
            label: "구현",
            text: "퀴즈(질문·보기·정답·해설·노출 기간·활성 여부·파트너 코드)와 파트너 페이지(서브도메인·배너·신청 폼 종류) 콘텐츠 타입을 설계했습니다. 모두 초안/공개를 나눠, 운영자가 미리 작성해 두고 원할 때 공개할 수 있게 했습니다."
          },
          {
            label: "구현",
            text: "Strapi가 시작될 때 공개(Public) 역할에 퀴즈 조회 권한만 자동으로 부여해, 외부에서는 공개된 퀴즈를 읽기만 하고 쓰기·삭제는 관리자 화면에서만 가능하게 했습니다. 관리용 API 호출은 서버에서 API 토큰으로만 합니다."
          },
          {
            label: "구현",
            text: "퀴즈 페이지를 force-dynamic SSR로 구성해, Strapi에서 공개한 퀴즈가 별도 배포 없이 다음 요청부터 반영되도록 했습니다."
          },
          {
            label: "결과",
            text: "퀴즈·캠페인 콘텐츠의 등록부터 공개까지 운영자가 직접 처리해, 콘텐츠 수정의 개발팀 의존도 제거"
          }
        ]
      },
      {
        title: "주차별 캠페인 퀴즈를 오픈 전에 검증하기",
        steps: [
          {
            label: "상황",
            text: "주차마다 정해진 시각에 열리고 닫히는 캠페인 퀴즈라, 일정이 어긋나거나 오픈 직후 접속이 몰리면 바로 사용자 불만으로 이어질 수 있었습니다."
          },
          {
            label: "구현",
            text: "주차별 문항 데이터와 일정에 따라 퀴즈를 여닫는 로직, 다음 오픈까지의 카운트다운을 만들었습니다. URL에 testDate를 넘기면 그 시각 기준으로 화면을 볼 수 있게 해, 미래 주차를 미리 확인할 수 있게 했습니다."
          },
          {
            label: "구현",
            text: "Playwright로 전체 퀴즈 흐름, 오답 피드백, 전화번호 검증, 중복 제출 방지, 모바일·데스크톱 반응형 등 E2E 테스트 20개를 작성했습니다."
          },
          {
            label: "구현",
            text: "k6로 페이지 요청 부하 테스트를 만들고 실패율 1% 미만을 통과 기준으로 두었습니다. 동시 사용자 수와 램프업 시간을 환경 변수로 바꿔 단계적으로 올릴 수 있게 했습니다."
          },
          {
            label: "결과",
            text: "동시 접속 약 2,000명 부하 테스트로 오픈 전 검증, 캠페인마다 주요 흐름과 부하를 반복 검증할 수 있는 기반 확보"
          }
        ]
      }
    ]
  },
  {
    slug: "keyword-analysis",
    company: "주식회사 토탈셀러",
    period: "2025.11",
    name: "마케팅 키워드 분석 서비스",
    outcome:
      "키워드 단위 중복 요청 차단과 캐시 우선 조회로 같은 크롤링 반복 방지",
    summary:
      "네이버·쿠팡 데이터로 상품 키워드의 검색량과 경쟁도를 분석하는 서비스에서, 크롤링 요청 흐름과 결과 화면을 맡았습니다.",
    lead: "네이버·쿠팡 데이터로 상품 키워드의 검색량과 경쟁도를 분석하는 서비스입니다. 쿠팡 데이터는 크롤링 서버(FastAPI)를 거쳐야 해서 한 번에 수십 초가 걸렸습니다. 같은 키워드를 여러 사람이 동시에 검색해도 크롤링은 한 번만 돌도록 Next.js API 단계에서 키워드별로 요청을 묶고, 캐시를 먼저 확인한 뒤, 오래 걸리는 작업은 폴링으로 추적했습니다.",
    meta: [
      { label: "역할", lines: ["프론트엔드 개발", "요청 흐름·결과 화면"] },
      {
        label: "성과",
        lines: ["키워드별 중복 크롤링 차단", "캐시 있으면 즉시 응답"]
      },
      {
        label: "기술",
        lines: ["Next.js, TypeScript,", "TanStack Query, FastAPI"]
      },
      { label: "서비스", lines: ["운영 종료", "아래는 운영 당시 캡처"] }
    ],
    images: [
      {
        src: sourcingHome,
        alt: "키워드 분석 서비스 메인 화면",
        caption: "메인 — 키워드 입력과 최근 검색 기록"
      },
      {
        src: sourcingGraph,
        alt: "키워드 분석 결과 화면",
        caption: "결과 — 검색량 추이와 경쟁도"
      }
    ],
    diagram: {
      type: "flow",
      steps: [
        { title: "결과 화면", description: "TanStack Query 5분 캐시" },
        {
          title: "키워드 상태 확인",
          description: "진행 중이면 새 크롤링 없이 PROCESSING 응답"
        },
        {
          title: "저장된 결과 확인",
          description: "서버 캐시(24시간)에 있으면 즉시 반환"
        },
        {
          title: "크롤링 요청",
          description: "FastAPI 큐에 작업 등록 → task_id"
        },
        { title: "폴링 · 저장", description: "완료되면 결과를 캐시에 저장" }
      ],
      caption:
        "캐시와 진행 중 상태를 먼저 확인하고, 둘 다 없을 때만 크롤링 서버를 부릅니다."
    },
    tasks: [
      {
        title: "같은 키워드를 매번, 여러 번 크롤링하지 않기",
        steps: [
          {
            label: "상황",
            text: "쿠팡 데이터는 크롤링 서버를 거쳐 가져와야 해서, 같은 키워드를 다시 조회하거나 여러 사용자가 동시에 검색할 때마다 수십 초짜리 크롤링이 새로 실행됐습니다."
          },
          {
            label: "판단",
            text: "상품 목록과 경쟁도는 몇 분 사이에 크게 바뀌지 않는다고 보고, 최신 데이터보다 캐시를 먼저 확인하는 방식을 택했습니다. 이미 같은 키워드를 크롤링 중이라면 새로 시작하지 않고 기다리게 하는 것이 맞다고 판단했습니다."
          },
          {
            label: "구현",
            text: "크롤링 요청을 Next.js API Route에서 받아 키워드별 상태(진행 중·완료·실패)를 유효 시간과 함께 메모리에 두었습니다. 진행 중이면 크롤링 없이 진행 중이라고 답하고, 완료된 결과는 1시간 동안 그대로 돌려줍니다. 실패는 짧은 유효 시간(5~10분)을 둬 그 뒤에 다시 시도할 수 있게 했습니다."
          },
          {
            label: "구현",
            text: "크롤링 전에 백엔드의 키워드 캐시(24시간, 매일 새벽 정리)를 먼저 조회해 있으면 바로 반환하고, 크롤링 결과는 끝나면 캐시에 저장합니다. 화면에서는 TanStack Query로 네이버 지표와 쿠팡 결과를 5~10분 캐시하고, 창 포커스·재연결 때 다시 요청하지 않게 했습니다."
          },
          {
            label: "결과",
            text: "같은 키워드의 동시 요청은 크롤링 한 번으로 묶고, 하루 안의 재검색은 크롤링 없이 응답"
          }
        ]
      },
      {
        title: "오래 걸리는 분석을 기다리게 만들지 않기",
        steps: [
          {
            label: "상황",
            text: "크롤링이 포함된 분석은 수십 초가 걸려, 요청 하나로 결과를 기다리면 타임아웃이 나거나 사용자가 이탈할 수 있었습니다."
          },
          {
            label: "구현",
            text: "크롤링 서버는 작업을 큐에 넣고 task_id만 돌려주고, API Route가 그 작업의 완료 여부를 주기적으로 확인합니다. 화면은 진행 중 응답을 받으면 5초 간격으로 상태를 확인하고, 크롤링 타임아웃은 '자동 재시도 중' 상태로 따로 보여줍니다."
          },
          {
            label: "구현",
            text: "진입할 때 캐시 여부를 먼저 확인해, 캐시가 있으면 2~3초, 없으면 10~12초에 맞춰 진행 바를 보여주고 데이터가 준비되면 바로 결과를 엽니다. 네이버 지표와 쿠팡 검색은 병렬로 요청합니다."
          },
          {
            label: "결과",
            text: "분석 완료 여부를 끊기지 않고 추적하고, 사용자가 화면을 떠나지 않고 결과를 확인"
          }
        ]
      }
    ]
  },
  {
    slug: "seller-marketplace",
    company: "주식회사 토탈셀러",
    period: "2025.11 – 2026.03",
    name: "셀러 입점형 온라인 쇼핑몰",
    outcome: "결제 버튼 즉시 잠금과 결제대기 주문 재사용으로 중복 주문 차단",
    summary:
      "상품 조회·장바구니·결제부터 마이페이지, 관리자 페이지, 셀러 입점 신청까지 쇼핑몰 화면 전반을 개발했습니다.",
    lead: "상품을 판매하는 셀러가 입점하고 고객이 상품을 구매하는 쇼핑몰입니다. 상품·장바구니·결제·마이페이지와 관리자 페이지(상품·주문·교환/반품·프로모션·입점 신청 등), 셀러 입점 신청 화면을 개발했습니다. 특히 장바구니에서 결제로 넘어가는 구간에서 중복 주문과 재고 초과 주문이 생기지 않도록, 화면 상태와 주문 생성 순서를 함께 설계했습니다.",
    meta: [
      { label: "역할", lines: ["프론트엔드 개발", "사용자·관리자 화면 전반"] },
      { label: "성과", lines: ["중복 주문 · 재고 초과 주문 차단"] },
      {
        label: "기술",
        lines: ["Next.js, TypeScript,", "Zustand, TanStack Query, 포트원 V2"]
      },
      { label: "서비스", lines: ["운영 종료", "화면 대신 구조도로 설명"] }
    ],
    diagram: {
      type: "flow",
      steps: [
        {
          title: "장바구니 진입",
          description: "재고 초과 수량 자동 조정 · 구매 한도 안내"
        },
        { title: "결제 버튼", description: "useRef로 즉시 잠금" },
        {
          title: "주문 생성",
          description:
            "주문번호를 서버에 전달 · 같은 번호의 결제대기 주문은 재사용"
        },
        { title: "결제창", description: "서버가 검증한 금액으로만 요청" },
        {
          title: "결제 확인",
          description: "결과 확인 후 구매한 상품만 장바구니에서 삭제"
        }
      ],
      caption: "구매 흐름의 각 단계에서 어떤 검증을 했는지 보여줍니다."
    },
    tasks: [
      {
        title: "결제 버튼 연타와 재시도에도 주문이 하나만 생기게 하기",
        steps: [
          {
            label: "문제",
            text: "결제 버튼을 빠르게 연속 클릭하거나 결제창을 닫고 다시 시도하면, 같은 결제에 대해 주문이 여러 개 생길 수 있었습니다."
          },
          {
            label: "판단",
            text: "state로 버튼을 비활성화하는 것만으로는 다음 렌더링 전에 들어온 클릭을 막지 못합니다. 렌더링과 상관없이 바로 바뀌는 값이 필요하다고 보고 useRef를 택했습니다."
          },
          {
            label: "구현",
            text: "결제 처리 함수가 시작하자마자 ref 잠금을 걸고, 검증 실패나 결제 종료 때만 풀었습니다. 버튼 비활성화(state)는 화면 표시용으로만 씁니다."
          },
          {
            label: "구현",
            text: "결제 시도마다 만든 주문번호를 주문 생성 요청에 함께 보내, 서버가 같은 번호의 결제대기(PENDING_PAYMENT) 주문이 있으면 새로 만들지 않고 재사용하게 했습니다. 결제창에는 클라이언트 계산값이 아니라 서버가 주문을 만들며 검증한 금액만 넘기고, 두 값이 다르면 서버 금액을 따릅니다."
          },
          {
            label: "결과",
            text: "중복 주문을 화면 단계에서 차단하고, 화면 계산과 다른 금액으로 결제되는 경우를 방지"
          }
        ]
      },
      {
        title: "재고·구매 한도를 결제 전에 맞추기",
        steps: [
          {
            label: "문제",
            text: "장바구니에 담아 둔 사이 재고가 줄거나 1인 구매 한도가 있는 상품이면, 수량이 맞지 않는 주문이 결제 단계까지 넘어가 실패했습니다."
          },
          {
            label: "구현",
            text: "장바구니에 들어올 때와 결제로 넘어갈 때, 옵션 재고(없으면 상품 재고)를 기준으로 초과 수량을 자동으로 줄이고 모달로 알렸습니다. 구매 제한 API로 상품별 1인 최대 수량과 남은 수량을 받아 수량 선택 단계에서 미리 안내했습니다."
          },
          {
            label: "결과",
            text: "재고 초과 주문을 결제 전에 걸러 결제 실패와 이탈 부담 감소"
          }
        ]
      },
      {
        title: "검색 UX 다듬기",
        steps: [
          {
            label: "구현",
            text: "자동완성에 디바운싱을 적용하고, 무한 스크롤의 다음 페이지 요청 조건을 분리해 불필요한 요청을 줄였습니다."
          }
        ]
      }
    ]
  },
  {
    slug: "totalseller-migration",
    company: "주식회사 토탈셀러",
    period: "2025.04 – 2025.07",
    name: "토탈셀러 레거시 마이그레이션",
    outcome:
      "PHP 단일 사이트를 Next.js + Spring Boot로 전면 전환, 기존 회원을 끊김 없이 이관",
    summary:
      "PHP로 운영되던 토탈셀러 사이트를 Next.js(App Router)로 다시 만들고, 기존 회원 이관·계정 통합·인증 일원화와 구독 결제 이관을 맡았습니다.",
    lead: "PHP 하나로 화면·로직·데이터를 모두 처리하던 토탈셀러 사이트를 프론트엔드(Next.js App Router)와 백엔드(Spring Boot)로 나눠 다시 만든 프로젝트입니다. 프론트엔드를 맡아 랜딩·회원가입·로그인·마이페이지·셀독/제로리스크 신청과 관리자 화면을 새로 만들었습니다. 새 사이트로 넘어와도 기존 회원이 다시 가입하지 않고 계속 쓸 수 있도록 기존 회원 이관과 소셜 계정 통합 흐름을 설계했고, 레거시의 가격 계산과 주문번호 규칙을 그대로 옮겨 기존 데이터와 어긋나지 않게 했습니다.",
    meta: [
      { label: "역할", lines: ["프론트엔드 개발", "백엔드 담당과 협업"] },
      {
        label: "범위",
        lines: ["회원·인증·마이페이지·관리자", "셀독 구독 결제 이관"]
      },
      {
        label: "기술",
        lines: ["Next.js 15, TypeScript,", "NextAuth, Zustand, TanStack Query"]
      },
      { label: "서비스", lines: ["운영 종료", "화면 대신 구조도로 설명"] }
    ],
    diagram: {
      type: "before-after",
      beforeLabel: "BEFORE · PHP 단일 사이트",
      before: [
        {
          title: "PHP 페이지",
          description: "화면·비즈니스 로직·DB 접근이 한 곳에"
        },
        {
          title: "흩어진 규칙",
          description: "가격 계산·주문번호 규칙이 여러 파일에 분산"
        },
        { title: "아이디·비밀번호 회원", description: "소셜 로그인 없음" }
      ],
      afterLabel: "AFTER · 프론트·백엔드 분리",
      after: [
        {
          title: "Next.js App Router",
          description: "SEO가 필요한 랜딩은 SSR, 마이페이지·관리자는 CSR"
        },
        {
          title: "Spring Boot REST API",
          description: "백엔드 담당과 API 명세를 맞춰 연동"
        },
        {
          title: "NextAuth 세션",
          description: "아이디 로그인 + 카카오·네이버·구글, 기존 회원 이관"
        }
      ],
      caption:
        "화면은 Next.js, 데이터와 규칙은 API로 나누고, 기존 회원과 기존 데이터 규칙은 그대로 이어받았습니다."
    },
    tasks: [
      {
        title: "기존 회원이 다시 가입하지 않고 새 사이트로 넘어오게 하기",
        steps: [
          {
            label: "상황",
            text: "새 사이트는 회원 체계와 약관이 바뀌어, 기존 PHP 사이트 회원을 그대로 로그인시킬 수 없었습니다. 그렇다고 다시 가입하게 하면 기존 구독·신청 내역과 계정이 끊기는 문제가 있었습니다."
          },
          {
            label: "판단",
            text: "기존 회원 판별은 서버가 하고, 화면은 '기존 회원이니 약관 동의와 비밀번호 재설정만 하면 된다'는 짧은 전환 흐름으로 안내하는 것이 맞다고 보고 백엔드 담당과 응답 규칙을 정했습니다."
          },
          {
            label: "구현",
            text: "로그인 요청에 서버가 기존 회원이라고 답하면, 안내 모달을 띄우고 5초 카운트다운 뒤 기존 정보(이름·이메일·휴대폰)를 채운 가입 화면으로 보냅니다. 사용자는 약관 동의와 비밀번호 재설정만 하면 같은 계정으로 이어서 로그인합니다. PC와 모바일 화면을 따로 만들었고, 소셜 로그인 회원은 비밀번호 설정을 막았습니다."
          },
          {
            label: "구현",
            text: "소셜 로그인을 새로 붙이면서 같은 사람이 계정을 둘 갖게 되는 문제를 막기 위해, 이메일과 휴대폰 번호가 모두 같은 기존 계정이 있으면 통합 모달로 계정을 합치게 했습니다. 이를 위해 카카오 로그인에서 휴대폰 번호를 받아 저장하고, 통합 뒤에는 통합된 계정으로 바로 다시 로그인되게 했습니다."
          },
          {
            label: "결과",
            text: "기존 회원은 재가입 없이 약관 동의·비밀번호 재설정만으로 새 사이트로 이관되고, 소셜 로그인으로 생기는 중복 계정을 통합"
          }
        ],
        diagram: {
          type: "flow",
          steps: [
            { title: "로그인 시도", description: "기존 아이디·비밀번호 입력" },
            {
              title: "서버가 기존 회원 판별",
              description: "기존 회원이면 이관 대상으로 응답"
            },
            { title: "안내 모달", description: "5초 카운트다운 후 이동" },
            {
              title: "전환 가입 화면",
              description: "기존 정보 채움 · 약관 동의 · 비밀번호 재설정"
            },
            {
              title: "같은 계정으로 로그인",
              description: "기존 내역 그대로 사용"
            }
          ],
          caption:
            "기존 회원은 새로 가입하지 않고, 짧은 전환 절차만 거쳐 같은 계정을 이어 씁니다."
        }
      },
      {
        title: "인증 상태를 한 곳으로 모으기",
        steps: [
          {
            label: "문제",
            text: "초기에는 로그인 정보를 Zustand 스토어와 로컬스토리지 토큰으로 들고 있어, 소셜 로그인·로그아웃·정보 수정 뒤에 화면마다 로그인 상태가 다르게 보이거나 페이지 진입 직후 '로그인 필요' 모달이 잘못 뜨는 일이 있었습니다."
          },
          {
            label: "해결",
            text: "인증 상태를 NextAuth 세션 하나로 옮기고, API 호출은 세션의 accessToken을 자동으로 붙이는 공통 fetch 함수로 통일했습니다. 로그아웃할 때 세션까지 지우고, 회원 정보를 수정하면 세션을 갱신해 DB와 맞췄습니다. 세션 확인 전에는 스켈레톤을 보여줘 잘못된 모달이 뜨지 않게 했습니다."
          },
          {
            label: "구현",
            text: "구독 신청처럼 로그인이 필요한 버튼은 로그인 모달을 띄우고, 로그인 후 원래 가려던 결제 페이지로 돌려보냅니다. 서버 500 에러는 페이지 이동 대신 토스트로 알려 작업 흐름이 끊기지 않게 했습니다."
          },
          {
            label: "결과",
            text: "화면마다 다르던 로그인 상태를 세션 하나로 맞추고, 토큰을 직접 다루는 코드를 공통 함수 한 곳으로 정리"
          }
        ]
      },
      {
        title: "레거시 규칙을 그대로 옮겨 기존 데이터와 맞추기",
        steps: [
          {
            label: "상황",
            text: "구독 가격 계산(플랜 할인·쿠폰·부가세)과 주문번호 규칙, 상담 신청의 접속경로 목록이 PHP 여러 곳에 흩어져 있었습니다. 새 사이트에서 하나라도 다르게 만들면 견적과 결제 금액이 어긋나거나, 기존 데이터와 새 데이터를 함께 집계할 수 없었습니다."
          },
          {
            label: "판단",
            text: "새 규칙을 만들지 않고, 레거시와 같은 결과가 나오는 것을 목표로 삼았습니다. 다만 판정이 필요한 쿠폰은 클라이언트가 계산하지 않고 서버 검증 결과만 쓰도록 나눴습니다."
          },
          {
            label: "구현",
            text: "셀독 기본·프리미엄 플랜의 계산을 PHP에서 함수로 옮겼습니다. 프리미엄은 수량 구간별 할인 6단계(25~65%) → 쿠폰(서버가 준 할인율) → 부가세 10% 버림 순서로 계산합니다. 주문번호 접두사는 기존 데이터 형식에 맞추고, 상담 신청의 접속경로 목록도 기존 사이트와 동기화했습니다."
          },
          {
            label: "구현",
            text: "결제는 포트원(아임포트) 빌링키 기반으로, 카드가 없으면 결제창에서 카드 등록과 첫 결제를 하고, 있으면 결제창 없이 확인 모달을 거쳐 서버가 결제합니다. 5분 안에 결제한 기록이 있으면 경고하고 한 번 더 확인을 받습니다."
          },
          {
            label: "결과",
            text: "견적 금액과 실제 결제 금액이 일치하고, 기존 데이터와 새 데이터를 같은 기준으로 조회"
          }
        ]
      }
    ]
  }
]

export const getProjectBySlug = (slug: string | undefined) =>
  projectDetails.find((project) => project.slug === slug)
