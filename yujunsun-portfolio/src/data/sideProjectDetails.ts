import type { ProjectDetail } from "@/data/projects"
import deepdevMain from "@assets/projects/deepdev/01-main-deepdev.png"
import deepdevDashboard from "@assets/projects/deepdev/02-dashboard-deepdev.png"
import deepdevSession from "@assets/projects/deepdev/03-session-deepdev.png"
import deepdevExplore from "@assets/projects/deepdev/04-explore-deepdev.png"
import blogMain from "@assets/projects/blog/01-main-tech.png"
import blogGallery from "@assets/projects/blog/02-gall-tech.png"
import blogPost from "@assets/projects/blog/03-post-tech.png"
import blogEditor from "@assets/projects/blog/04-editor-tech.png"
import audioStudioMain from "@assets/projects/audio-studio/01-main-audio-studio.png"
import audioStudioMixer from "@assets/projects/audio-studio/02-mixer-audio-studio.png"
import onginoteLanding from "@assets/projects/onginote/02-landing-onginote.png"
import onginoteChat from "@assets/projects/onginote/03-chat-onginote.png"
import onginoteSummary from "@assets/projects/onginote/04-summary-onginote.png"
import onginotePerson from "@assets/projects/onginote/05-person-onginote.png"
import onginoteHome from "@assets/projects/onginote/06-home-onginote.png"
import deckgakMain from "@assets/projects/deckgak/01-main-deckgak.png"
import deckgakFinder from "@assets/projects/deckgak/05-finder-deckgak.png"
import deckgakTier from "@assets/projects/deckgak/02-tier-deckgak.png"
import deckgakDeck from "@assets/projects/deckgak/03-deck-deckgak.png"
import checkflowAiStep from "@assets/projects/checkflow/01-ai-step-checkflow.png"
import checkflowGate from "@assets/projects/checkflow/02-gate-checkflow.png"
import checkflowRetry from "@assets/projects/checkflow/03-retry-checkflow.png"
import checkflowDashboard from "@assets/projects/checkflow/05-dashboard-checkflow.png"

const SIDE = "개인 프로젝트"

export const sideProjectDetails: ProjectDetail[] = [
  {
    slug: "deckgak",
    company: SIDE,
    period: "2026.12 – 운영 중",
    name: "덱각",
    outcome:
      "AI에게 개발과 영상 분석을 맡기되, 명세·규칙·검증으로 결과를 믿을 수 있게 만든 서비스",
    summary:
      "유튜브 공략 영상을 매일 AI로 분석해 '이 템이 나오면 이 덱'을 알려주는 롤토체스 덱 추천 사이트입니다.",
    lead: "롤토체스(TFT)는 패치마다 강한 덱이 바뀌어, 공략 영상을 여러 개 봐야 지금 어떤 덱을 가야 할지 알 수 있습니다. 덱각은 한국 공략 영상을 매일 모아 AI로 '어떤 아이템·기물이 나왔을 때 가는 덱인지'를 뽑고, 라이엇 전적으로 티어를 매겨 한 화면에 보여줍니다. 이 프로젝트에서는 AI를 두 곳에 썼습니다. 개발은 Claude Code를 개발 에이전트로 두고 명세와 규칙, 검증 절차로 일을 맡겼고, 서비스 안에서는 Gemini가 영상을 보고 덱 정보를 뽑습니다. 두 곳 모두 'AI가 틀릴 수 있다'를 전제로, 사람이 정할 일과 기계가 검사할 일을 나눴습니다.",
    meta: [
      { label: "역할", lines: ["1인 기획·개발·운영", "AI 에이전트와 협업"] },
      {
        label: "운영",
        lines: ["Vercel 배포", "매일 GitHub Actions 자동 수집"]
      },
      {
        label: "기술",
        lines: ["Next.js, TypeScript, Supabase,", "Gemini API, Riot API"]
      },
      {
        label: "AI 활용",
        lines: ["Claude Code 개발 에이전트", "Gemini 영상 분석 (무료 등급)"]
      }
    ],
    links: [{ label: "서비스 바로가기", href: "https://deckgak.vercel.app/" }],
    images: [
      {
        src: deckgakFinder,
        alt: "덱각 덱 찾기 — 가진 템과 기물로 갈 만한 덱 추천",
        caption:
          "덱 찾기 — 가진 템과 기물을 고르면 갈 만한 덱과 다음 행동을 알려줌 (라이엇 확인 후 공개 예정)"
      },
      {
        src: deckgakMain,
        alt: "덱각 홈 — 지금 뜨는 덱 카드 목록",
        caption: "홈 — 최근 5일 공략 영상이 많이 다룬 '지금 뜨는 덱'"
      },
      {
        src: deckgakTier,
        alt: "덱각 티어표",
        caption: "티어표 — 마스터 이상 전적으로 계산한 덱 순위"
      },
      {
        src: deckgakDeck,
        alt: "덱각 덱 상세 — 가는 조건, 전적, 배치표",
        caption: "덱 상세 — 가는 조건 한 문장, 전적, 공략 영상에서 읽은 배치"
      }
    ],
    diagram: {
      type: "flow",
      steps: [
        {
          title: "영상 고르기",
          description: "유튜브 검색 · 제목·설명 점수로 걸러냄"
        },
        {
          title: "AI 영상 분석",
          description: "Gemini 무료 등급 · 가는 조건·아이템·배치 추출"
        },
        {
          title: "검사",
          description: "이름을 공식 목록과 대조 · 이상하면 보류"
        },
        {
          title: "전적과 합치기",
          description: "라이엇 전적으로 티어·평균 등수 계산"
        },
        {
          title: "사이트 · 홍보",
          description: "덱 페이지, 공유 그림, 쇼츠용 카드 자동 생성"
        }
      ],
      caption:
        "매일 새벽 GitHub Actions가 이 흐름을 돌립니다. AI는 영상에서 정보를 읽는 일만 하고, 덱의 순위는 실제 전적으로 계산합니다."
    },
    tasks: [
      {
        title: "AI 개발 에이전트에게 '알아서 하되 멋대로 하지 않게' 일 맡기기",
        steps: [
          {
            label: "문제",
            text: "AI에게 기능 단위로 하나씩 시키면 매번 설명이 길어지고, 반대로 통째로 맡기면 확인하지 않은 기능을 '완료'라고 하거나, 돈이 드는 일·약관이 걸린 일까지 혼자 결정할 위험이 있었습니다."
          },
          {
            label: "판단",
            text: "코드를 쓰기 전에 요구사항 정의서·기능 명세서·구현 계획을 먼저 만들고, AI가 지켜야 할 규칙을 프로젝트 지침 파일(CLAUDE.md)로 정했습니다. 사람은 방향과 최종 판단을, AI는 그 안에서 끝까지 실행하는 구조입니다."
          },
          {
            label: "구현",
            text: "규칙은 '구현 → 테스트 → 브라우저로 실제 화면 확인 → 문서 체크 → 커밋', '확인 못 한 것은 완료로 쓰지 않기', '같은 문제를 3번 고쳐도 안 되면 기록하고 넘어가기'입니다. 돈이 드는 일·배포·데이터 삭제·추천 기준 변경·약관이 애매한 일은 반드시 먼저 묻게 했고, 질문은 문서 하나에 모아 그동안 다른 일을 계속하게 했습니다. 키 유출을 막는 검사도 커밋마다 돌립니다."
          },
          {
            label: "결과",
            text: "8일 동안 커밋 94개로 수집·분석·티어·사이트·검색 등록까지 진행. 결정할 일만 제게 오고, 결정한 내용과 이유는 문서에 날짜와 함께 남아 새 대화에서도 이어서 작업 가능"
          }
        ],
        diagram: {
          type: "flow",
          steps: [
            {
              title: "명세 문서",
              description: "요구사항 · 기능 명세 · 구현 계획"
            },
            { title: "AI 실행", description: "구현 → 테스트 → 화면 확인" },
            {
              title: "멈춤 규칙",
              description: "돈 · 배포 · 삭제 · 약관은 먼저 질문"
            },
            { title: "사람 판단", description: "질문 문서에서 결정" },
            { title: "기록", description: "결정과 이유를 문서에 남김" }
          ],
          caption:
            "AI가 혼자 결정해도 되는 일과 사람이 정해야 하는 일을 규칙으로 나눠, 맡기는 범위를 넓혔습니다."
        }
      },
      {
        title: "AI 영상 분석의 정확도를 채점하며 올리기",
        steps: [
          {
            label: "상황",
            text: "영상 분석은 비용 0원을 위해 Gemini 무료 등급(모델당 하루 약 20회)만 씁니다. 유튜브 링크를 그대로 넣어 화면과 말을 함께 보게 했습니다."
          },
          {
            label: "문제",
            text: "첫 지시문으로 영상 10개를 분석해 직접 채점하니 정확한 것은 3개뿐이었습니다. 가는 조건은 대체로 맞았지만 배치·증강·빌드업이 빠지거나 틀렸습니다."
          },
          {
            label: "구현",
            text: "틀린 항목을 유형별로 나눠 지시문을 고치고, 영상만으로 알 수 없는 최종 배치와 아이템은 라이엇 전적(마스터 이상 700게임)에서 같은 덱을 찾아 채웠습니다. 챔피언·아이템 이름은 공식 목록과 대조해, 목록에 없는 이름이 나오면 저장하지 않고 보류합니다."
          },
          {
            label: "결과",
            text: "같은 10개 영상 기준 3/10 → 10/10. 지시문을 고칠 때 쓴 영상이라 새 영상으로 다시 확인해야 한다는 점도 기록에 함께 남김"
          }
        ]
      },
      {
        title: "배치 그림 읽기를 정답표로 측정하기",
        steps: [
          {
            label: "문제",
            text: "규칙으로 만든 배치는 덱마다 모양이 비슷해 쓸모가 적었습니다. 그렇다고 영상 전체에서 배치를 읽게 하자 칸 위치를 자주 틀렸습니다."
          },
          {
            label: "판단",
            text: "게임 화면 대신 공략 영상 앞부분의 '완성 배치 그림'만 읽고, 챔피언 목록은 미리 주고 위치만 맞히게 하는 방식으로 문제를 좁혔습니다."
          },
          {
            label: "구현",
            text: "영상 12개의 정답표를 만들고 채점 스크립트로 칸 단위 정확도를 쟀습니다. 틀린 원인(버퍼링 중 캡처, 줄임말 이름표, 다른 덱 그림 선택)을 하나씩 고치고, 무료 한도가 차면 다른 모델로 넘어가게 했습니다."
          },
          {
            label: "결과",
            text: "자동 장면 선택까지 포함해 기물 위치 정확도 82% → 91%(77/85). 못 읽은 덱은 '예상 배치'로 따로 표시"
          }
        ]
      },
      {
        title: "AI가 지어내지 않게: 추천은 규칙, 순위는 전적, 정보는 공식 자료",
        steps: [
          {
            label: "판단",
            text: "LLM이 덱을 추천하면 그럴듯한 덱을 지어내거나 이유를 설명할 수 없습니다. 그래서 AI는 영상에서 정보를 읽는 일만 맡기고, 덱 추천은 규칙 기반 점수로, 티어는 라이엇 전적으로 계산했습니다."
          },
          {
            label: "구현",
            text: "티어는 판 수가 적은 덱이 운으로 높게 나오지 않도록 평균 등수를 100판 기준으로 보정해 매깁니다. 영상에 많이 나오는 '화제도'는 티어와 따로 보여줍니다. 챔피언·코스트·시너지·아이템·패치 정보는 공식 자료와 매일 자동 대조해, 다르면 실패 메일이 오게 했습니다."
          },
          {
            label: "결과",
            text: "덱 126개, 마스터 이상 전적 3,356판, 공략 채널 268곳의 영상으로 매일 갱신. 새 패치 첫날처럼 전적이 없을 때는 최근 5일 공략 영상 수로 '지금 뜨는 덱'을 따로 보여줌"
          }
        ]
      },
      {
        title: "홍보까지 AI 워크플로우로 루틴화하기",
        steps: [
          {
            label: "상황",
            text: "혼자 운영하다 보니 매일 메타 확인, 쇼츠 원고, 검색 성과 점검 같은 반복 작업이 개발 시간을 잡아먹었습니다."
          },
          {
            label: "구현",
            text: "사이트가 덱 정보로 쇼츠용 세로 카드(1080×1920)를 직접 그리게 하고, AI 에이전트 워크플로우 3개(아침 메타 점검 → 쇼츠 원고·영상 초안 → 성과 점검)를 만들어 정해진 시간에 돌게 했습니다. 올리기 전 원고 선택과 최종 확인은 사람이 하도록 승인 단계를 넣었습니다."
          },
          {
            label: "구현",
            text: "쇼츠 내레이션은 내 목소리 1분 녹음으로 만든 음성 모델(GPT-SoVITS, 내 PC GPU에서 실행)이 읽게 시험 중입니다. 외부 유료 서비스 없이, 원고 파일을 넣으면 음성 파일이 나오게 했습니다."
          },
          {
            label: "결과",
            text: "패치 감지 → 오늘의 덱 선정 → 카드 그림 → 원고까지 자동. 사람은 고르고 확인하는 일만 담당"
          }
        ]
      }
    ],
    learnings:
      "AI에게 일을 많이 맡길수록, 무엇을 맡기지 않을지를 먼저 정하는 게 중요했습니다. 명세와 규칙이 있으면 AI는 끝까지 실행하고, 사람은 방향과 판단에 집중할 수 있었습니다. 또 AI의 결과는 '좋아 보인다'가 아니라 정답표와 채점 스크립트로 재야 고칠 곳이 보였습니다. 3/10이 10/10이 되고 82%가 91%가 된 것은 모델을 바꿔서가 아니라, 틀린 이유를 하나씩 숫자로 확인했기 때문입니다."
  },
  {
    slug: "checkflow",
    company: SIDE,
    period: "2026.12 – 사용 중",
    name: "체크플로",
    outcome:
      "AI가 여러 단계를 이어서 일하되, 사람이 확인하기 전에는 다음으로 넘어가지 않는 업무 자동화 앱",
    summary:
      "AI 작업, 프로그램 실행, 사람 확인을 단계로 이어 붙여 돌리는 데스크톱 앱입니다. 덱각의 쇼츠 제작과 매일 현황 확인에 실제로 쓰고 있습니다.",
    lead: "덱각의 쇼츠는 '유튜브 조사 → 덱 고르기 → 덱 확인(사람) → 원고 → 원고 검수 → 목소리 → 영상 → 표지 → 업로드 초안 → 최종 확인 → 업로드' 11단계로 만듭니다. 처음에는 외부 AI 워크플로우 프로그램에 맡겼는데, 단계가 많아질수록 어디서 멈췄는지, 무엇을 다시 해야 하는지, 비용이 얼마나 드는지 보기 어려웠습니다. 그래서 같은 흐름을 직접 만든 Electron 앱으로 옮겼습니다. AI 단계는 이 PC의 Claude Code를 실행해 구독 안에서 처리하므로 API 키가 필요 없습니다. 개발자가 아니어도 쓸 수 있게 화면 문구는 모두 쉬운 한국어로 쓰고, 버튼은 '실행', '확인하고 계속', '이 단계부터 다시' 세 가지로 줄였습니다. 컴퓨터를 켜면 체크플로가 열리고, 밤사이 자동 수집·전적·유튜브 숫자를 모은 '덱각 현황' 화면이 먼저 보입니다.",
    meta: [
      { label: "역할", lines: ["1인 기획·개발", "AI 에이전트와 협업"] },
      {
        label: "운영",
        lines: ["내 PC에서 실행 (켜면 자동 시작)", "예약 실행 · 30분마다 현황 갱신"]
      },
      {
        label: "기술",
        lines: ["Electron, Node.js,", "Claude Code (headless, stream-json)"]
      },
      {
        label: "AI 활용",
        lines: ["단계별 Claude Code 실행", "단계별 사용량·한도 기록"]
      }
    ],
    images: [
      {
        src: checkflowDashboard,
        alt: "체크플로 덱각 현황 화면",
        caption:
          "덱각 현황 — 새벽 자동 실행, 영상 수집 14일 추이, 검수 대기, 전적과 티어 변화를 켜자마자 한 화면에서 확인"
      },
      {
        src: checkflowAiStep,
        alt: "체크플로 AI 단계 결과 화면",
        caption:
          "실제 쇼츠 제작 실행 — AI 단계의 결과와 Claude 사용량(API 요금 환산, 5시간·7일 한도 변화)"
      },
      {
        src: checkflowGate,
        alt: "체크플로 사람 확인 단계",
        caption:
          "사람 확인 — 원고·검수 결과·영상을 미리 보고 '확인하고 계속'을 눌러야 업로드로 넘어감 (데모 작업)"
      },
      {
        src: checkflowRetry,
        alt: "체크플로 다시 하기",
        caption:
          "다시 하기 — 고칠 단계와 메모를 고르면, AI가 그 메모를 보고 그 단계부터 다시 함 (데모 작업)"
      }
    ],
    diagram: {
      type: "flow",
      steps: [
        { title: "AI 작업", description: "Claude Code가 조사·원고·영상" },
        { title: "사람 확인", description: "미리 보고 확인 / 메모 남기기" },
        { title: "AI 작업", description: "메모를 반영해 이어서 제작" },
        { title: "최종 확인", description: "영상·표지·업로드 초안 확인" },
        { title: "프로그램 실행", description: "확인 뒤에만 비공개 업로드" }
      ],
      caption:
        "단계는 세 종류(AI 작업, 프로그램 실행, 사람 확인)뿐입니다. 작업은 JSON 파일 하나로 정의하고, 확인 단계가 끝나기 전에는 다음 단계가 실행되지 않습니다."
    },
    tasks: [
      {
        title: "AI가 확인 단계를 건너뛰지 못하게 막기",
        steps: [
          {
            label: "문제",
            text: "AI에게 '업로드 초안까지만 만들어'라고 지시해도, 지시문만으로는 AI가 업로드 명령을 직접 실행하지 않는다고 보장할 수 없었습니다. 공개 채널에 올라가는 일은 되돌리기 어렵습니다."
          },
          {
            label: "판단",
            text: "막는 일을 지시문이 아니라 프로그램이 하게 했습니다. 업로드는 AI 단계가 아닌 별도의 '프로그램 실행' 단계로 빼고, 그 앞에 사람 확인 단계를 둡니다."
          },
          {
            label: "구현",
            text: "AI 단계를 실행할 때 업로드 명령을 금지 목록에 넣고, 그래도 AI가 쓰려는 명령을 실시간 출력(stream-json)에서 읽다가 업로드 명령이 보이면 그 자리에서 프로세스를 끊습니다. 확인 단계는 '확인하고 계속'을 누르기 전까지 상태를 '확인 기다림'으로 두고 다음 단계를 시작하지 않습니다."
          },
          {
            label: "결과",
            text: "실제 쇼츠 제작에서 업로드는 최종 확인 뒤에만 실행됨. 확인 대기·업로드 차단·다시 하기를 포함한 엔진 시험 11개로 확인"
          }
        ]
      },
      {
        title: "사람 확인이 실제로 오류를 잡은 사례",
        steps: [
          {
            label: "상황",
            text: "첫 실제 실행에서 최종 확인 화면의 영상을 보다가, 쇼츠에 쓴 덱 배치표가 고른 덱(블라디미르·스미치)이 아니라 다른 덱(클래식 진)으로 그려진 것을 발견했습니다."
          },
          {
            label: "해결",
            text: "원인은 앱이 아니라 덱각 사이트의 배치표 계산이었습니다. 새 패치의 덱을 이전 패치 전적에서 찾다가 비슷한 다른 덱에 붙인 것이어서, 공략 영상들의 후반 배치와 맞지 않으면 영상 배치를 쓰도록 사이트 규칙을 고쳐 배포했습니다. 그다음 체크플로에서 '원고 검수' 단계부터 메모와 함께 다시 돌렸습니다."
          },
          {
            label: "결과",
            text: "검수 이후 5단계만 다시 돌아 고친 배치표로 영상을 새로 만든 뒤 비공개로 업로드. 업로드가 확인 뒤로 묶여 있어 잘못된 영상은 올라가지 않음"
          }
        ]
      },
      {
        title: "흩어진 운영 숫자를 켜자마자 한 화면에서 보기",
        steps: [
          {
            label: "문제",
            text: "덱각을 운영하려면 매일 아침 새벽 자동 수집이 성공했는지(GitHub Actions), 영상이 몇 개 분석됐는지와 검수할 덱(사이트 관리자 화면), 쇼츠 조회수(유튜브)를 각각 열어 봐야 했습니다."
          },
          {
            label: "판단",
            text: "체크플로는 덱각을 몰라도 되게 했습니다. 앱은 '카드 JSON을 내놓는 명령'을 정해진 간격으로 돌려 그리기만 하고, 숫자를 모으는 일은 덱각 폴더의 읽기 전용 스크립트가 맡습니다. DB 주소와 키가 덱각 폴더 밖으로 나가지 않고, 다른 서비스도 스크립트 하나로 붙일 수 있습니다."
          },
          {
            label: "구현",
            text: "스크립트는 DB, GitHub CLI, YouTube Data API에서 숫자를 모아 카드 8개(자동 실행, 영상 수집, 검수 대기, 전적과 티어, 지금 뜨는 덱, 유튜브, 사이트 방문, 검색)로 냅니다. 앱은 받은 JSON을 정해진 모양으로 줄여 그리고 https 링크만 열며, 마지막 결과를 저장해 켜자마자 보여주고 실패하면 지난 결과와 이유를 함께 보여줍니다."
          },
          {
            label: "결과",
            text: "컴퓨터를 켜면 30분마다 갱신되는 현황 화면이 먼저 열림. 만들면서 자동 시작이 앱 폴더 없이 등록돼 빈 창이 뜨던 문제와, 화면 보안 설정(CSP)에 막혀 진행 막대가 늘 꽉 차 보이던 문제도 찾아 고침"
          }
        ]
      },
      {
        title: "구독으로 돌리는 AI의 사용량을 숫자로 보기",
        steps: [
          {
            label: "문제",
            text: "API 키 대신 Claude Code 구독으로 돌리니 청구서가 없어서, 쇼츠 한 편에 AI를 얼마나 쓰는지, 하루에 몇 편까지 돌릴 수 있는지 알 수 없었습니다."
          },
          {
            label: "구현",
            text: "Claude Code의 실시간 출력에서 단계가 끝날 때의 사용량(API 요금 환산, 토큰, 소요 시간)과 5시간·7일 한도 사용률을 읽어 단계별로 저장하고, 화면 위쪽에 실행 전체 합계를 보여줍니다."
          },
          {
            label: "결과",
            text: "쇼츠 한 편은 API 요금으로 치면 약 6달러어치, 한 번 고쳐 다시 돌리면 약 9달러어치. 같은 시간에 다른 작업도 함께 해서 한도 사용률은 참고값으로만 봄"
          }
        ]
      },
      {
        title: "멈추거나 꺼져도 이어서 할 수 있게",
        steps: [
          {
            label: "문제",
            text: "11단계 중 하나가 실패하면 처음부터 다시 돌려야 했고, 앱이 꺼지면 어디까지 했는지 알 수 없었습니다. 윈도우 명령 출력의 한글이 깨져 실패 이유를 읽기 어렵기도 했습니다."
          },
          {
            label: "구현",
            text: "실행마다 단계 상태와 기록을 파일로 저장하고, 앱이 켜질 때 '진행 중'으로 남은 단계는 실패로 바꿔 그 단계부터 다시 할 수 있게 했습니다. 명령 출력은 줄 단위로 UTF-8로 읽어 보고, 맞지 않으면 CP949로 다시 읽습니다."
          },
          {
            label: "결과",
            text: "업로드 단계에서 유튜브 로그인이 만료됐을 때도 다시 로그인한 뒤 업로드 단계만 다시 실행해 마무리"
          }
        ]
      }
    ],
    learnings:
      "AI에게 여러 단계를 맡길 때 중요한 것은 AI를 더 똑똑하게 만드는 일보다, 어디서 멈추고 무엇을 사람이 볼지 정하는 일이었습니다. 지시문은 부탁이고, 확인 단계와 금지 명령 차단은 구조입니다. 실제로 첫 실행에서 사람이 최종 확인에서 잘못된 배치표를 잡았고, 업로드가 그 뒤로 묶여 있었기 때문에 잘못된 영상은 올라가지 않았습니다."
  },
  {
    slug: "onginote",
    company: SIDE,
    period: "2026.11 – 운영 중",
    name: "온기노트",
    outcome:
      "모델을 역할별로 나눠 쓰고, 답변 품질을 평가 세트로 재는 LLM 상담 서비스",
    summary:
      "말투가 다른 캐릭터들이 연애·인간관계 고민을 들어주고, 대화를 정리 카드와 리포트로 남기는 웹앱입니다.",
    lead: "캐릭터 4명과 대화하며 연애·인간관계 고민을 정리하는 웹앱입니다. 정해진 단계를 따라가지 않고 메시지마다 '들어주기 / 상황 해석 / 플랜 제안' 중 어떤 방식으로 답할지 판단하고, 상담이 끝나면 할 것·하지 말 것을 정리 카드로 만들어 줍니다. 쌓인 상담으로 연애 성향·관계 흐름 리포트도 만듭니다. Claude API를 판단·답변·정리·리포트 역할별로 다른 모델에 나눠 맡겼고, 답변 품질은 46개 사례 평가 세트로 측정합니다. 월 구독(정기결제)과 리포트 단건 결제까지 붙여 Vercel에 배포해 운영하고 있습니다.",
    meta: [
      { label: "역할", lines: ["1인 개발", "기획·설계·구현·운영"] },
      {
        label: "운영",
        lines: ["Vercel 배포", "포트원·KG이니시스 결제"]
      },
      {
        label: "기술",
        lines: ["Next.js, TypeScript,", "Supabase, Claude API"]
      },
      {
        label: "핵심",
        lines: ["모델 분업 · 프롬프트 캐싱", "답변 품질 평가 세트"]
      }
    ],
    links: [{ label: "서비스 바로가기", href: "https://onginote.vercel.app/" }],
    images: [
      {
        src: onginoteChat,
        alt: "온기노트 PC 상담 화면 — 상담 목록, 대화, 인물 정보 패널",
        caption: "상담 — 목록·대화·참고 중인 인물 정보를 한 화면에"
      },
      {
        src: onginoteSummary,
        alt: "온기노트 상담 정리 카드 — 상황, 해석, 할 것, 하지 말 것",
        caption: "정리 카드 — 할 것·하지 말 것과 다시 물어볼 날짜"
      },
      {
        src: onginotePerson,
        alt: "온기노트 인물 프로필 — 좋아하는 것, 연락 스타일, 상담 기록",
        caption: "인물 프로필 — 대화에서 알게 된 정보와 상담 기록"
      },
      {
        src: onginoteHome,
        alt: "온기노트 홈 — 먼저 온 메시지, 내 사람들, 상담에서 정한 할 일",
        caption: "홈 — 캐릭터가 먼저 보낸 메시지와 할 일·다가오는 날"
      },
      {
        src: onginoteLanding,
        alt: "온기노트 랜딩 페이지",
        caption: "랜딩 페이지 — 카카오·구글·이메일로 시작"
      }
    ],
    diagram: {
      type: "flow",
      steps: [
        { title: "사용자 메시지", description: "텍스트 · 카톡 캡처 최대 5장" },
        {
          title: "모드 판단",
          description: "Haiku · 구조화 출력으로 답변 방식과 검색 여부 결정"
        },
        {
          title: "캐릭터 답변",
          description:
            "요금제별 Sonnet/Opus · 캐싱된 프롬프트 · 필요할 때만 웹 검색"
        },
        {
          title: "스트리밍 응답",
          description: "말풍선 2~3개로 나눠 표시 · 검색 출처 표시"
        },
        {
          title: "정리 카드",
          description: "Haiku · 할 것·하지 말 것·보낼 말 초안"
        },
        {
          title: "리포트",
          description: "Sonnet · 쌓인 상담으로 성향·관계 흐름 분석"
        }
      ],
      caption:
        "일의 무게에 맞춰 모델을 나눴습니다. 정해진 형식으로 짧게 답하는 일은 Haiku, 대화는 요금제에 맞는 모델, 돈을 받고 파는 리포트는 Sonnet이 맡습니다."
    },
    tasks: [
      {
        title: "정해진 단계 대신 메시지마다 답변 방식을 고르기",
        steps: [
          {
            label: "문제",
            text: "'공감 → 해석 → 해결책'처럼 단계를 고정하면, 아직 하소연 중인 사용자에게 해결책을 내밀거나 이미 결정한 사용자에게 같은 선택지를 반복하게 됐습니다."
          },
          {
            label: "구현",
            text: "답변 전에 가벼운 모델(Haiku)이 최근 대화와 현재 모드를 보고 이번 답변 방식(들어주기·알아가기·상황 해석·반응·플랜)과 웹 검색 필요 여부를 구조화 출력으로 고르게 했습니다. 그 결과를 답변 모델에 주는 지시로 바꾸고, 사용자가 입력창 위 버튼으로 모드를 직접 고를 수도 있습니다."
          },
          {
            label: "결과",
            text: "대화 흐름에 맞춰 공감과 해결책을 오가고, 상담 끝에는 할 것·하지 말 것과 보낼 말 초안을 정리 카드로 제공"
          }
        ]
      },
      {
        title: "답변 품질을 감이 아니라 숫자로 보기",
        steps: [
          {
            label: "문제",
            text: "프롬프트를 고칠 때마다 대화 몇 개를 직접 읽어보고 판단하다 보니, 한 곳을 고치면 다른 곳이 나빠져도 알아채기 어려웠습니다."
          },
          {
            label: "판단",
            text: "모델 교체나 파인튜닝 같은 큰 변경보다, 무엇이 얼마나 부족한지 재는 평가 세트가 먼저라고 판단했습니다."
          },
          {
            label: "구현",
            text: "실제 상담 기록 32개와 빈 곳을 채운 합성 사례 14개로 46개 사례를 만들었습니다. 앱의 모드 판단·답변 생성 코드를 별도 모듈로 떼어내 평가가 앱과 같은 코드로 답을 만들게 했고, Sonnet이 8개 기준(질문에 답함·사실 충실·결정 존중·캐릭터 유지·형식·안전 등)마다 통과·실패·해당 없음을 구조화 출력으로 채점합니다. 규칙으로 잡을 수 있는 형식 문제는 코드로 먼저 검사합니다."
          },
          {
            label: "결과",
            text: "기준점 통과율 39%(18/46)와 약한 기준(사실 충실 61%·결정 존중 72%·형식 72%)을 확인. 한 번 실행에 약 $1·2.5분이라, 프롬프트를 바꿀 때마다 같은 기준으로 비교 가능"
          }
        ],
        diagram: {
          type: "flow",
          steps: [
            { title: "사례 46개", description: "실제 상담 32 + 합성 14" },
            {
              title: "앱과 같은 코드로 답변",
              description: "모드 판단 → 캐릭터 답변"
            },
            {
              title: "규칙 검사",
              description: "코드로 잡을 수 있는 형식 문제"
            },
            {
              title: "LLM 채점",
              description: "Sonnet · 8개 기준마다 통과 / 실패 / 해당 없음"
            },
            {
              title: "기준별 통과율",
              description: "모두 통과해야 사례 통과 · 비용도 함께 기록"
            }
          ],
          caption:
            "채점관이 본 글과 판단 이유를 사례마다 파일로 남겨, 채점이 틀린 경우도 사람이 확인할 수 있습니다."
        }
      },
      {
        title: "LLM 비용을 구조적으로 통제하기",
        steps: [
          {
            label: "상황",
            text: "메시지마다 모델을 두 번 부르고 대화가 길어질수록 보내는 양이 늘어나, 사용자가 늘면 비용을 예측하기 어려웠습니다."
          },
          {
            label: "구현",
            text: "시스템 프롬프트와 대화 앞부분에 프롬프트 캐싱을 적용하고, 캐시가 깨지지 않도록 대화 범위를 10개 단위로 밀었습니다. 웹 검색은 판단 단계에서 필요하다고 본 턴에만, 답변당 최대 2번 쓰게 했습니다."
          },
          {
            label: "구현",
            text: "API 응답마다 토큰과 금액을 서버 전용 테이블에 기록하고, 1인 하루 한도·서비스 전체 하루 한도·상담당 메시지 수를 요금제별로 적용했습니다. 사용자에게는 금액 대신 한도 대비 퍼센트와 날짜별 사용량 그래프를 보여줍니다."
          },
          {
            label: "결과",
            text: "사용자가 한도를 우회할 수 없는 구조로 서비스 전체 일일 비용 상한 확보"
          }
        ]
      },
      {
        title: "월 구독과 단건 결제를 중복 없이 처리하기",
        steps: [
          {
            label: "상황",
            text: "온기 패스(월 9,900원)는 카드를 등록해 매달 자동 결제하고, 리포트(3,900~4,900원)는 한 번 결제합니다. 자동 결제는 서버가 스스로 결제를 일으키는 일이라, 같은 달에 두 번 결제되는 일은 반드시 막아야 했습니다."
          },
          {
            label: "구현",
            text: "결제 주문번호를 '사용자·결제 기간·시도 횟수'로 정해지게 만들고, 결제를 요청하기 전에 그 번호로 결제 기록을 먼저 넣어 잠금으로 썼습니다. 스케줄러가 여러 번 돌아도 한 번만 결제되고, 응답을 못 받으면 결제사에 조회해 결과를 정합니다. 실패하면 하루 간격으로 3번 더 시도하고, 그동안 혜택을 유지합니다."
          },
          {
            label: "구현",
            text: "결제창에서 돌아온 값은 믿지 않고, 서버가 결제사에 직접 조회해 상점·금액·상태가 맞을 때만 리포트를 엽니다. 결제 후 창을 닫아도 서명을 검증한 웹훅이 같은 확인을 합니다. 운영 비용 때문에 결제사를 토스페이먼츠에서 포트원·KG이니시스로 옮길 때도 이 규칙은 그대로 두고 결제사 호출 부분만 바꿨습니다."
          },
          {
            label: "결과",
            text: "중복 결제와 조작된 결제 결과를 서버에서 막는 구조. 갱신·재시도·해지·환불 흐름을 실제 결제사 테스트 환경에서 통합 테스트로 검증"
          }
        ],
        diagram: {
          type: "flow",
          steps: [
            { title: "결제일 도래", description: "스케줄러가 하루 한 번 실행" },
            {
              title: "주문번호 결정",
              description: "사용자 · 기간 · 시도 횟수로 늘 같은 번호"
            },
            {
              title: "잠금 기록 먼저",
              description: "같은 번호가 이미 있으면 결제하지 않음"
            },
            {
              title: "결제 요청 · 조회",
              description: "응답이 없으면 결제사에 다시 확인"
            },
            {
              title: "성공 · 재시도",
              description: "실패하면 3번 더, 그동안 혜택 유지"
            }
          ],
          caption:
            "스케줄러가 중복으로 돌거나 응답이 끊겨도, 한 기간에는 한 번만 결제됩니다."
        }
      },
      {
        title: "민감한 대화를 안전하게 다루기",
        steps: [
          {
            label: "구현",
            text: "모든 테이블에 Supabase RLS를 걸어 본인 데이터만 읽고 쓰게 했고, 결제 정보와 사용량 기록은 사용자가 직접 읽거나 고칠 수 없게 서버만 다룹니다. 대화 캡처 사진은 비공개 저장소에 두고 1시간짜리 서명 URL로만 보여줍니다."
          },
          {
            label: "구현",
            text: "첫 로그인 때 국외 이전(Anthropic)을 포함한 동의를 받기 전에는 모든 API가 403을 반환하고, 동의 여부는 토큰의 서버 전용 메타데이터로 확인해 요청마다 DB를 조회하지 않습니다. 탈퇴한 이메일은 HMAC 해시로만 보관합니다."
          },
          {
            label: "결과",
            text: "서버 코드에 실수가 있어도 DB가 다른 사람의 상담을 내주지 않는 구조"
          }
        ]
      }
    ]
  },
  {
    slug: "deepdev",
    company: SIDE,
    period: "2026.02 – 2026.09",
    name: "DeepDev",
    outcome: "기획부터 인증·결제·배포·모니터링까지 혼자 구축한 AI 학습 서비스",
    summary:
      "개념 그래프와 단계형 학습 세션으로 개발자의 개념 숙련도를 점수로 측정하는 서비스입니다.",
    lead: "AI와 대화하며 공부하면 '어디까지 아는지'가 남지 않는다는 점에서 시작한 서비스입니다. JavaScript·CS 개념을 그래프로 구조화하고, 개념 설명부터 객관식·서술형·응용 문제, 평가, 요약까지 이어지는 학습 세션으로 개념별 숙련도를 점수로 남깁니다. 기획 문서 작성부터 프론트엔드·백엔드, 인증·결제, 배포와 모니터링까지 혼자 진행했습니다.",
    meta: [
      { label: "역할", lines: ["1인 개발", "기획·설계·프론트·백엔드"] },
      { label: "구성", lines: ["개념 53개 · 도메인 4개", "학습 세션 8단계"] },
      {
        label: "기술",
        lines: [
          "Next.js, TanStack Query,",
          "NestJS, Prisma, PostgreSQL,",
          "OpenAI API"
        ]
      },
      {
        label: "운영",
        lines: ["Vercel · Railway", "Sentry · Lemon Squeezy"]
      }
    ],
    links: [
      { label: "서비스 바로가기", href: "https://deepdev.info/" },
      { label: "GitHub", href: "https://github.com/YujunSun0/DeepDev" }
    ],
    images: [
      {
        src: deepdevDashboard,
        alt: "DeepDev 대시보드 — Skill Index, 개념 트리, 업적",
        caption: "대시보드 — Skill Index와 레벨별 개념 트리"
      },
      {
        src: deepdevSession,
        alt: "DeepDev 학습 세션 결과 — 객관식·서술형·응용 점수와 AI 총평",
        caption: "세션 결과 — 문제 유형별 점수와 AI 총평"
      },
      {
        src: deepdevExplore,
        alt: "DeepDev 탐구 모드 대화 화면",
        caption: "탐구 모드 — 개념을 골라 AI와 자유롭게 대화"
      },
      {
        src: deepdevMain,
        alt: "DeepDev 랜딩 페이지",
        caption: "랜딩 페이지"
      }
    ],
    diagram: {
      type: "flow",
      steps: [
        { title: "개념 설명", description: "레벨에 맞춘 설명과 예제" },
        { title: "객관식", description: "정답률 40% 반영" },
        { title: "서술형", description: "설명의 논리 30% 반영" },
        { title: "응용", description: "문제 해결 30% 반영" },
        { title: "요약 · 숙련도 갱신", description: "개념별 점수와 약점 기록" }
      ],
      caption:
        "학습 세션은 단계별 API로 나뉘어 있고, 마지막 요약 단계에서 개념별 숙련도가 갱신됩니다."
    },
    tasks: [
      {
        title: "AI 대화를 '측정 가능한 학습'으로 바꾸기",
        steps: [
          {
            label: "문제",
            text: "자유 대화형 AI 학습은 대화가 끝나면 무엇을 얼마나 이해했는지 남지 않아, 다음에 무엇을 공부해야 할지 알기 어려웠습니다."
          },
          {
            label: "판단",
            text: "개념을 그래프로 나누고, 학습 한 번을 정해진 단계로 진행하면 결과를 같은 기준으로 비교할 수 있다고 판단했습니다. 구현 전에 PRD, 숙련도 점수 모델, 기술 아키텍처 문서를 먼저 작성했습니다."
          },
          {
            label: "구현",
            text: "세션을 개념 설명 → 객관식 → 서술형 → 응용 → 요약 단계로 나누고, 각 단계를 별도 API로 만들었습니다. LLM 응답은 JSON 형식으로 받아 점수와 피드백을 구조화했고, 객관식 40% · 서술형 30% · 응용 30% 가중 평균으로 개념별 숙련도를 갱신합니다."
          },
          {
            label: "결과",
            text: "JavaScript·자료구조·OS & 네트워크·React 4개 도메인, 53개 개념을 같은 기준으로 학습하고 대시보드에서 숙련도와 약점 개념을 확인"
          }
        ]
      },
      {
        title: "혼자 운영할 수 있는 서비스 기반 만들기",
        steps: [
          {
            label: "상황",
            text: "실제 사용자를 받는 서비스라서 기능 외에도 인증, 결제, 장애 대응, 비용 관리가 필요했지만, 이를 모두 혼자 운영해야 했습니다."
          },
          {
            label: "구현",
            text: "이메일 인증과 Google·GitHub 소셜 로그인, 탈퇴 후 재가입 제한을 구현했습니다. 결제는 Lemon Squeezy 구독으로 붙이고, 웹훅은 HMAC 서명을 timingSafeEqual로 검증한 뒤 처리했습니다."
          },
          {
            label: "구현",
            text: "요금제별로 월 세션 수, 토큰 사용량, 탐구 대화 횟수 한도를 두어 LLM 비용을 통제했습니다. API에는 rate limit과 Helmet 보안 헤더를 적용하고, Sentry 에러 수집과 헬스체크 기반 가용성 모니터링을 연결했습니다."
          },
          {
            label: "결과",
            text: "Vercel(웹)과 Railway(API)에 분리 배포해 운영 중이며, 장애·비용·결제 이슈를 혼자서도 추적할 수 있는 구조 확보"
          }
        ]
      },
      {
        title: "학습 화면의 상태를 URL과 서버 기준으로 정리하기",
        steps: [
          {
            label: "문제",
            text: "학습 기록과 도메인 탭 상태를 컴포넌트 state와 URL에 이중으로 들고 있어, 새로고침이나 뒤로 가기에서 화면이 어긋났습니다. 업적 알림도 페이지 진입 시 여러 개가 겹치며 순서가 밀렸습니다."
          },
          {
            label: "해결",
            text: "탭·필터 상태는 URL에서 파생하도록 바꿔 state를 없애고, 업적 알림은 큐로 순서를 보장하는 토스트로 변경했습니다. 출석 판정은 클라이언트가 아닌 서버에서 하도록 옮겼습니다."
          },
          {
            label: "결과",
            text: "새로고침·공유 링크에서도 같은 화면이 유지되고, 알림이 겹치거나 사라지는 문제 해소"
          }
        ]
      }
    ]
  },
  {
    slug: "tech-blog",
    company: SIDE,
    period: "2025.12 – 운영 중",
    name: "개인 기술 블로그",
    outcome: "블로그·갤러리·관리자 CMS를 직접 만들어 운영",
    summary:
      "글 작성부터 댓글, 통계, 갤러리까지 블로그에 필요한 기능과 관리자 화면을 직접 만들었습니다.",
    lead: "블로그 서비스를 빌려 쓰는 대신, 글을 쓰고 관리하는 도구까지 직접 만들어 운영하는 기술 블로그입니다. 마크다운 에디터와 관리자 CMS, 회원·비회원 댓글, 조회수 통계, 갤러리를 구현했고, Supabase Auth와 RLS로 관리자 권한을 나눴습니다. 이 포트폴리오에 연결된 글들도 이 블로그에서 작성했습니다.",
    meta: [
      { label: "역할", lines: ["1인 개발", "설계·구현·운영"] },
      {
        label: "기능",
        lines: ["관리자 CMS · 댓글 · 통계", "갤러리 · 검색 · 다크 모드"]
      },
      {
        label: "기술",
        lines: ["Next.js (App Router),", "Supabase, Tailwind CSS"]
      },
      { label: "운영", lines: ["Vercel", "GitHub Actions 크론"] }
    ],
    links: [
      { label: "블로그 바로가기", href: "https://yujunsun.tech/" },
      { label: "GitHub", href: "https://github.com/YujunSun0/Personal-Blog" }
    ],
    images: [
      {
        src: blogPost,
        alt: "기술 블로그 글 상세 화면 — 목차와 태그",
        caption: "글 상세 — 스크롤을 따라가는 목차"
      },
      {
        src: blogEditor,
        alt: "관리자 마크다운 에디터 — 작성 화면과 미리보기",
        caption: "관리자 에디터 — 마크다운 작성과 실시간 미리보기"
      },
      {
        src: blogMain,
        alt: "기술 블로그 메인 화면",
        caption: "메인"
      },
      {
        src: blogGallery,
        alt: "기술 블로그 갤러리 화면",
        caption: "갤러리 — masonry 레이아웃"
      }
    ],
    tasks: [
      {
        title: "글 쓰는 도구까지 직접 만들기",
        steps: [
          {
            label: "구현",
            text: "툴바와 실시간 미리보기가 있는 마크다운 에디터, 임시저장, 썸네일 업로드, 태그·카테고리 관리를 관리자 화면으로 만들었습니다. 본문은 remark-gfm과 rehype-highlight로 렌더링하고, rehype-slug로 만든 제목 앵커를 기반으로 스크롤을 따라가는 목차를 붙였습니다."
          },
          {
            label: "구현",
            text: "글 상세·메인·갤러리에 동적 메타 정보를 적용하고 sitemap과 robots를 생성해 검색 노출을 준비했습니다."
          },
          {
            label: "결과",
            text: "글 작성부터 발행·수정까지 외부 서비스 없이 운영"
          }
        ]
      },
      {
        title: "권한과 데이터 무결성을 서버와 DB에서 지키기",
        steps: [
          {
            label: "상황",
            text: "관리자 기능과 회원·비회원 댓글이 한 서비스에 섞여 있어, 화면에서 버튼을 숨기는 것만으로는 권한을 지킬 수 없었습니다."
          },
          {
            label: "구현",
            text: "Supabase RLS로 테이블 단위 권한을 나누고, API에서 관리자 여부를 다시 확인했습니다. 비회원 댓글은 비밀번호를 bcrypt 해시로만 저장하고, 수정·삭제할 때 해시를 비교해 검증합니다."
          },
          {
            label: "구현",
            text: "조회수는 쿠키와 IP 기반으로 24시간 내 중복 조회를 걸러 집계하고, 관리자 대시보드에서 일·주·월 단위 페이지뷰와 방문자 추이를 볼 수 있게 했습니다."
          },
          {
            label: "결과",
            text: "화면이 아닌 서버·DB 기준으로 권한을 보장하고, 새로고침만으로 부풀지 않는 조회수 통계 확보"
          }
        ]
      },
      {
        title: "무료 플랜 DB가 멈추지 않게 하기",
        steps: [
          {
            label: "문제",
            text: "Supabase 무료 플랜은 7일 동안 요청이 없으면 프로젝트가 일시 중지되어, 글을 자주 쓰지 않는 기간에 블로그가 멈출 수 있었습니다."
          },
          {
            label: "해결",
            text: "시크릿 헤더로 보호한 keepalive API를 만들고, GitHub Actions 크론이 3일마다 호출하도록 했습니다."
          },
          {
            label: "결과",
            text: "별도 서버 비용 없이 비활성 중지 방지"
          }
        ]
      }
    ]
  },
  {
    slug: "audio-studio",
    company: SIDE,
    period: "2026.11",
    name: "Audio Studio",
    outcome: "AI 보컬 분리 속도를 약 4배 개선한 로컬 GPU 웹앱",
    summary:
      "YouTube 링크 하나로 MP3 추출과 AI 보컬·악기 분리까지 처리하는 로컬 웹앱입니다.",
    lead: "YouTube 링크에서 MP3를 추출하고, AI 모델로 보컬·반주(또는 보컬·드럼·베이스·기타 4트랙)를 분리하는 웹앱입니다. 음원을 외부 서버로 보내지 않고 내 PC의 GPU에서 처리합니다. Python 서버(FastAPI)가 다운로드·변환·분리를 맡고, React가 진행 상황 표시와 트랙 믹서를 맡도록 역할을 나눴습니다.",
    meta: [
      { label: "역할", lines: ["1인 개발", "프론트엔드·백엔드"] },
      {
        label: "성과",
        lines: ["분리 속도 약 4배 개선", "(60초 음원 62초 → 16초)"]
      },
      {
        label: "기술",
        lines: [
          "React 19, TypeScript, Vite,",
          "FastAPI, PyTorch, Web Audio API"
        ]
      },
      { label: "실행", lines: ["로컬 실행 (Windows)", "GitHub에 코드 공개"] }
    ],
    links: [
      { label: "GitHub", href: "https://github.com/YujunSun0/audio-studio" }
    ],
    images: [
      {
        src: audioStudioMain,
        alt: "Audio Studio 메인 화면",
        caption: "메인 — 한 번에 처리 / MP3 추출 / 보컬 분리"
      },
      {
        src: audioStudioMixer,
        alt: "Audio Studio 4트랙 분리 결과와 믹서",
        caption: "4트랙 분리 결과 — 트랙별 파형, 볼륨, 음소거·솔로"
      }
    ],
    diagram: {
      type: "flow",
      steps: [
        { title: "YouTube 링크", description: "yt-dlp로 원본 오디오 수신" },
        { title: "변환", description: "ffmpeg로 44.1kHz WAV" },
        { title: "AI 분리", description: "BS-Roformer · Demucs (CUDA fp16)" },
        { title: "인코딩", description: "MP3 320k / WAV" },
        { title: "브라우저 믹서", description: "Web Audio API로 재생·믹스" }
      ],
      caption:
        "MP3가 아닌 원본 오디오로 분리해 손실 압축을 두 번 거치지 않습니다. 진행 상황은 단계마다 SSE로 전달합니다."
    },
    tasks: [
      {
        title: "보컬 분리 속도를 측정하며 튜닝하기",
        steps: [
          {
            label: "문제",
            text: "기본 설정(fp32, overlap 4)으로는 60초 음원을 분리하는 데 62초가 걸려, 실시간보다 느렸습니다."
          },
          {
            label: "판단",
            text: "추측으로 옵션을 바꾸지 않고 같은 음원으로 설정별 처리 시간을 측정했습니다. RTX 3060(Ampere)의 텐서 코어가 fp16 연산을 빠르게 처리한다는 점에 주목했습니다."
          },
          {
            label: "구현",
            text: "fp16 autocast를 켜고, 구간을 겹쳐 계산하는 overlap을 품질 옵션(빠르게 / 고품질)에 연결했습니다. 모델은 메모리에 유지하고, 옵션이 바뀌면 다시 불러오지 않고 설정값만 바꿉니다."
          },
          {
            label: "결과",
            text: "62초 → 30초(고품질) → 16초(빠르게), 약 4배 개선"
          }
        ]
      },
      {
        title: "오래 걸리는 작업의 진행 상황을 실시간으로 보여주기",
        steps: [
          {
            label: "상황",
            text: "다운로드부터 분리까지 수십 초 이상 걸리는 작업이라, 요청 하나로 기다리게 하면 사용자는 진행 여부를 알 수 없었습니다."
          },
          {
            label: "구현",
            text: "작업을 메모리 큐와 워커 스레드로 처리하고, 상태가 바뀔 때만 SSE로 전달했습니다. 연결이 끊기면 폴링으로 전환합니다. 진행률을 직접 알 수 없는 분리 단계는 측정한 처리 속도로 예상 시간을 보여줍니다."
          },
          {
            label: "구현",
            text: "분리된 트랙은 Web Audio API로 같은 시각에 재생해 싱크를 맞추고, 트랙별 볼륨·음소거·솔로와 파형 탐색을 Canvas로 직접 구현했습니다. 현재 믹스는 OfflineAudioContext로 렌더링해 WAV로 저장합니다."
          },
          {
            label: "결과",
            text: "단계·진행률·예상 시간을 보며 기다리고, 결과를 브라우저에서 바로 들어보고 저장"
          }
        ]
      },
      {
        title: "서버가 갑자기 응답하지 않던 문제 추적하기",
        steps: [
          {
            label: "문제",
            text: "서버 프로세스는 살아 있는데 요청에 응답하지 않는 현상이 간헐적으로 발생했습니다."
          },
          {
            label: "판단",
            text: "py-spy로 멈춘 프로세스의 스택을 확인해, 콘솔에 로그를 쓰는 줄에서 멈춰 있다는 것을 찾았습니다. Windows 콘솔의 빠른 편집 모드에서 창을 클릭하면 콘솔 출력이 막히는 것이 원인이었습니다."
          },
          {
            label: "해결",
            text: "실행 스크립트에서 Windows API(SetConsoleMode)로 해당 모드를 끄고, 포트 충돌·인코딩 문제도 실행 단계에서 미리 확인하도록 했습니다."
          },
          {
            label: "결과",
            text: "원인을 추측하지 않고 프로세스 상태를 단계적으로 좁혀 재발 방지"
          }
        ]
      }
    ]
  }
]

export const getSideProjectBySlug = (slug: string | undefined) =>
  sideProjectDetails.find((project) => project.slug === slug)
