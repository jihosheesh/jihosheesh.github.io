// 사이트에 나오는 문구와 숫자는 이 파일에 있습니다. 프로젝트별 상세 내용은 따로 나눴습니다.
import { skope } from "./skope";
import { shortcut } from "./shortcut";
import { finad } from "./finad";
import { stayormove } from "./stayormove";
import { golaba } from "./golaba";
import { cnn } from "./cnn";
import { courses } from "./courses";
import bpNews from "./assets/bp-news.webp";
import bpNewsBack from "./assets/bp-news-back.webp";
import bpBriefList from "./assets/bp-brief-list.webp";
import bpBrief from "./assets/bp-brief.webp";
import bpBriefMore from "./assets/bp-brief-more.webp";
import bpIpoList from "./assets/bp-ipo-list.webp";
import bpIpoDetail from "./assets/bp-ipo-detail.webp";
import bpCalendar from "./assets/bp-cal.webp";
import bpPush from "./assets/bp-push.webp";
import bpNowList from "./assets/bp-v-a.webp";
import bpNowArticle from "./assets/bp-v-b.webp";
import bpNowMenu from "./assets/bp-v-c.webp";
import bpApplyNews from "./assets/bp-apply-v1.webp";
import bpApplyBrief from "./assets/bp-apply-v2.webp";
import bpApplyCalendar from "./assets/bp-apply-v3.webp";
import bpReview from "./assets/bp-review.webp";
import coverBriefpick from "./assets/cover-briefpick.webp";
import researchChart from "./assets/career-research.webp";
import roboticsPhoto from "./assets/career-robotics.webp";
import drivePhoto from "./assets/career-drive.webp";
import skLogo from "./assets/logos/sk-inc.svg";
import csunLogo from "./assets/logos/csun.webp";
import pierceLogo from "./assets/logos/pierce.webp";

export const me = {
  name: "신지호",
  role: "AX 엔지니어",
  email: "jiho.shin99@gmail.com",
  github: "https://github.com/jihosheesh",
  service: "https://briefpick.app",
};

// 문제 해결 카드: project와 part는 아래 projects 안의 항목을 가리킵니다. 첫 항목이 크게 보입니다.
export const cases = [
  { project: "skope", part: "pairs" },
  { project: "skope", part: "judge" },
  { project: "finad", part: "speed" },
  { project: "skope", part: "zero" },
  { project: "finad", part: "reason" },
  { project: "shortcut", part: "loop" },
  { project: "skope", part: "outbox" },
  { project: "skope", part: "batch" },
  { project: "database", part: "tuning" },
  { project: "briefpick", part: "errors" },
  { project: "stayormove", part: "tabs" },
  { project: "golaba", part: "status" },
  { project: "kospi", part: "calendar" },
];

export const projects = [
  skope,
  finad,
  {
    id: "briefpick",
    main: true,
    short: "관심 종목 브리핑",
    title: "브리픽",
    line: "관심 종목 소식과 청약 일정을 한 번에 확인하는 투자 브리핑 서비스",
    kind: "하나증권 공모전 출품작",
    why: "증권 앱 뉴스가 잘 읽히지 않고 내 관심 종목에도 맞춰져 있지 않다는 불편에서 시작했습니다.",
    intro: [
      ["과제", "SKALA 웹 서비스 개발 미니 프로젝트(개인 과제, 2026.09.08 – 09.10)에서 서비스와 화면, API, DB를 설계했고, 이를 발전시켜 하나증권 청년 금융 아이디어 공모전에 출품했습니다."],
      ["배경", "증권 앱에도 뉴스가 있지만 길어서 잘 읽히지 않고, 내가 관심 있는 종목 위주로 보기도 어려웠습니다."],
      ["목표", "관심 종목의 뉴스, 공시, 공모주 정보를 숏폼 카드로 제공해 틈날 때 가볍게 확인할 수 있도록 하는 것입니다."],
    ],
    brief: [
      ["과제", "SKALA 미니 프로젝트(개인 과제)를 발전시켜 **하나증권 공모전에 출품**하고, 직접 배포해 운영하는 서비스입니다."],
      ["문제", "증권 앱 뉴스는 **길어서 잘 읽히지 않고**, 내가 관심 있는 종목 위주로 보기도 어려웠습니다."],
      ["해결", "관심 종목의 뉴스, 공시, 공모주 정보를 **숏폼 카드**로 제공하고, **청약일은 알림**으로 챙길 수 있게 했습니다."],
    ],
    period: "2026.09 – 운영 중",
    team: "개인 프로젝트 (1인)",
    role: "문제 정의(앱 리뷰 분석), UI/UX 기획, 서비스 제안, 웹과 API 구현, 배포 및 운영",
    stack: ["React", "TypeScript", "Vite", "Node.js", "Express", "PostgreSQL", "Docker"],
    link: "https://briefpick.app",
    cover: coverBriefpick,
    coverAlt: "여기저기 흩어진 투자 소식, 한곳에서 브리픽. 휴대폰 화면 여러 개가 나란히 놓인 브리픽 표지",
    wideNote: "하나증권 제안용 색상을 적용한 화면",
    // 에디터 카드의 표지 아래에 보일 실제 화면
    screens: [[bpNews, "삼성전자 뉴스 한 건을 화면 전체로 보여주는 피드"], [bpBrief, "공급계약 공시를 정리한 브리핑 본문"], [bpCalendar, "청약 시작일과 마감일이 나뉘어 표시된 캘린더"]],
    // 에디터 카드의 이미지 옆에 보일 구현 기능
    does: [
      ["관심 종목 뉴스를 한 장씩 넘겨 보는 숏폼 피드", ["옆으로 넘기면 언론사 요약 문단과 원문 링크 확인", "하트를 누른 소식은 라이브러리에 저장"]],
      ["공시 수치로 정리한 데일리 브리핑", ["같은 계약을 다룬 기사 여러 건을 한 편으로 정리", "장 마감 수급, 주요 공시, 이번 주 일정 제공"]],
      ["공모주 청약 일정 비교 및 캘린더 알림", ["청약 시작일과 마감일 오전 8시에 알림 발송"]],
      ["서비스 배포 및 운영", ["웹과 API를 Docker 이미지 하나로 빌드하고 Caddy로 HTTPS 적용", "배포부터 점검까지 스크립트 하나로 실행"]],
    ],
    stats: [["895건", "AI로 분석한 앱 리뷰"], ["26 / 30건", "에이전트 간 분류 일치"], ["37.2%", "가장 많았던 화면과 조작 불만"], ["3곳 → 1편", "같은 계약 보도를 정리한 브리핑"]],
    // 진행 순서. 아래 parts의 phase가 이 이름을 가리킵니다.
    phases: [
      ["하나증권 공모전 출품", "하나증권V 리뷰를 분석해 불편을 정리하고, 뉴스와 청약 기능을 제안"],
      ["배포", "출품작을 누구나 접속할 수 있는 웹 서비스로 전환하고 기술 스택 선정"],
      ["운영", "오류 처리와 배포 점검, 다음 개선 계획"],
    ],
    parts: [
      {
        id: "review", phase: "하나증권 공모전 출품", key: true, split: true, title: "AI 에이전트를 활용한 앱 리뷰 895건 분석",
        point: "직접 느낀 불편을 **다른 사용자도 겪고 있는지** 하나증권V 스토어 리뷰로 확인했습니다.",
        rows: [
          ["수집", "AI 에이전트(Claude Code)로 **리뷰 895건**을 수집했습니다. (구글 플레이 607건, 앱스토어 288건)"],
          ["분류", "앱 리뷰 연구 논문의 불만 유형으로 기준서를 만들고 **1~2점 리뷰 121건**을 분류했습니다."],
          ["검증", "분류 결과를 보지 않은 다른 에이전트가 30건을 다시 분류해 **26건이 일치**했습니다. 결과가 다른 리뷰는 직접 읽고 판정했습니다."],
          ["결과", "**화면과 조작 불만이 45건(37.2%)**으로 가장 많아, 소식을 찾고 넘기는 과정을 줄이는 방향으로 기획했습니다."],
        ],
        bars: { unit: "건", items: [["화면과 조작", 45, 1], ["기능 오류", 27], ["기능 요청", 25], ["앱 종료", 9], ["느린 반응", 8]] },
        images: [[bpReview, "에이전트가 분류한 결과를 모아 본 화면", "1~2점 리뷰의 불만 유형별 건수와 비율을 정리한 표"]],
        note: "한 리뷰가 여러 유형에 포함될 수 있음. 분류 체계: Khalid 외, IEEE Software (2014)",
      },
      {
        id: "problem", phase: "하나증권 공모전 출품", key: true, title: "문제 정의: 내 종목 소식을 더 빠르고 쉽게 볼 수 없을까",
        point: "**틈날 때 내 종목 소식을 챙기는 사용자**가 거래하지 않는 날에도 찾는 앱을 목표로 했습니다.",
        shots: [
          [bpNowList, "다음 기사를 바로 보고 싶어요", "하나증권V 뉴스 목록. 기사 하나에 표시가 되어 있음"],
          [bpNowArticle, "이 기사는 나중에 다시 보고 싶어요", "하나증권V 기사 화면. 닫기와 글자 크기 버튼에 표시가 되어 있음"],
          [bpNowMenu, "청약일도 같이 챙기고 싶어요", "하나증권V 전체 메뉴. 공모주와 뉴스 메뉴가 따로 표시되어 있음"],
        ],
        list: [
          ["뉴스 목록에서 기사를 하나씩 열어 확인", "**한 화면에 소식 하나**를 보여주고, 위로 넘기면 다음 소식으로 이동"],
          ["기사 화면에서 쓸 수 있는 기능은 닫기와 글자 크기 조절", "다시 볼 소식을 **저장**하고 라이브러리에서 확인"],
          ["뉴스와 청약일이 서로 다른 메뉴에 위치", "뉴스, 공모주, 캘린더를 **하단 탭에 함께** 배치하고 청약일 알림 제공"],
        ],
      },
      {
        id: "news", phase: "하나증권 공모전 출품", key: true, split: true, title: "관심 뉴스를 한 장씩 넘겨 보는 숏폼 피드",
        point: "목록을 거치지 않고 **한 화면에 소식 하나씩** 넘겨 봅니다.",
        rows: [
          ["앞면", "소식 하나만 크게 보여주고, **위로 넘기면** 바로 다음 소식으로 이동합니다."],
          ["뒷면", "**옆으로 넘기면** 언론사가 제공한 요약 문단과 원문 링크를 확인할 수 있습니다."],
          ["저장", "**하트**를 누른 소식은 라이브러리에서 다시 볼 수 있습니다."],
        ],
        shots: [[bpNews, "앞면", "삼성전자 뉴스 한 건을 화면 전체로 보여주는 피드"], [bpNewsBack, "뒷면", "기사 발췌문과 원문 보기 버튼이 있는 화면"]],
      },
      {
        id: "brief", phase: "하나증권 공모전 출품", key: true, split: true, title: "기사 세 개를 공시 수치로 정리한 브리핑",
        point: "같은 계약을 다룬 기사 여러 건을 **공시 수치 중심의 한 편**으로 정리했습니다.",
        rows: [
          ["문제", "계약 한 건을 언론 3곳이 각각 보도하고, 189억 원이 **회사 규모에 비해 큰 금액인지** 알기 어려웠습니다."],
          ["해결", "공시 1건과 보도 3건을 한 편으로 정리했습니다. 계약 금액과 기간은 **DART 공시 수치**를 그대로 쓰고, **최근 연 매출 대비 비율(20.6%)**을 함께 표시했습니다."],
          ["구성", "**장 마감 수급, 주요 공시, 이번 주 일정**을 매일 브리핑으로 제공합니다."],
        ],
        shots: [[bpBriefList, "매일 브리핑", "최근 7일 브리핑을 모아 보여주는 목록"], [bpBrief, "계약 금액과 기간", "공급계약 공시를 정리한 브리핑 본문"], [bpBriefMore, "보도 요약과 매출 대비 규모", "기사 제목에 자주 나온 말과 매출 대비 비율을 보여주는 화면"]],
      },
      {
        id: "ipo", phase: "하나증권 공모전 출품", key: true, title: "공모주 청약 비교와 캘린더 알림",
        point: "청약 일정을 비교하고, **버튼 한 번으로 캘린더와 알림**에 담습니다.",
        rows: [
          ["목록", "이번 주 청약 종목을 **남은 날짜**와 함께 보여주고, 날짜 줄을 펼치면 한 달 일정을 확인할 수 있습니다."],
          ["상세", "**희망 공모가**, 수요예측부터 상장까지의 일정, 공모 자금 사용 목적을 한 화면에 정리했습니다."],
          ["알림", "캘린더에 담은 청약은 **시작일과 마감일 오전 8시**에 알림을 받습니다."],
        ],
        shots: [[bpIpoList, "이번 주 청약", "청약 예정 종목의 공모가와 기간 목록"], [bpIpoDetail, "공모가와 일정", "희망 공모가와 청약 단계를 보여주는 상세 화면"], [bpCalendar, "캘린더", "청약 시작일과 마감일이 나뉘어 표시된 캘린더"], [bpPush, "알림함", "청약 시작과 마감 알림 목록"]],
        note: "캘린더와 알림은 예시 일정",
      },
      {
        id: "apply", phase: "하나증권 공모전 출품", title: "하나증권V 적용안과 단계별 시범 운영 계획",
        point: "하나증권V 안에 넣을 위치와 관심 신호 활용 방안, 3단계 시범 운영 계획을 제안했습니다.",
        shots: [[bpApplyNews, "국내뉴스에 브리픽 탭", "하나증권V 뉴스 화면에 브리픽 탭을 더한 예시"], [bpApplyBrief, "기사 보기 창에 브리핑", "하나증권V 기사 창에 공시 브리핑을 넣은 예시"], [bpApplyCalendar, "캘린더에 담은 청약", "하나증권V 캘린더에서 담은 청약만 모아 본 예시"]],
        rows: [
          ["관심 신호", "하트, 저장, 일정 담기를 증권사가 **매수 전 관심을 파악하는 신호**로 쓰도록 제안했습니다."],
          ["근거", "투자 보고서를 덜 읽는 이유 1위는 많은 분량(39.6%)이었고, 짧게 요약하는 KB증권 AI투자브리핑은 누적 조회 2,000만 회를 넘었습니다. 하나원큐는 가입자 중 매달 이용하는 비율이 25.8%입니다."],
          ["1단계", "관심그룹을 쓰는 일부 사용자에게 뉴스와 브리핑을 제공하고, 소식 한 건 확인 시간과 7일 재방문을 확인합니다."],
          ["2단계", "청약 경험이 있는 사용자에게 공모주와 캘린더를 제공하고, 담기 비율과 청약일 재방문을 확인합니다."],
          ["3단계", "하나증권V 전체로 확대하고, 주간 이용일 수와 체류시간을 확인합니다."],
        ],
        note: "공모전 제안용 예시 화면. 출처: 서울신문 2026.09.14, 헤럴드경제 2026.05.11, SAT경제 2026.08",
      },
      {
        id: "deploy", phase: "배포", key: true, title: "공모전 출품작을 briefpick.app으로 배포",
        point: "공모전 출품작을 **누구나 접속할 수 있는 웹 서비스**로 바꿔 배포했습니다.",
        rows: [
          ["전환", "**로그인 없이** 피드와 기사를 볼 수 있고, 저장과 알림처럼 개인 기록을 남길 때만 계정을 확인합니다."],
          ["정책", "뉴스는 **제목, 발췌문, 원문 링크만** 제공하고 공시는 원문 수치를 기준으로 표시합니다."],
          ["구현", "시스템 구성과 기술 스택을 정하고, **화면 흐름과 API 명세를 먼저 정리한 뒤** 구현했습니다."],
          ["배포", "웹과 API를 **Docker 이미지 하나**로 빌드하고, Caddy로 HTTPS를 적용했습니다. **지인 5명과 베타 테스트**를 진행했습니다."],
        ],
      },
      {
        id: "tech", phase: "배포", key: true, title: "기술 스택과 선정 이유",
        point: "화면, API, 저장, 배포에 사용한 기술과 **각각의 역할**을 정리했습니다.",
        table: {
          wide: true,
          head: ["기술", "선정 이유"],
          rows: [
            ["React, TypeScript, Vite", "카드를 넘겨 보는 피드와 캘린더 화면 구현에 사용"],
            ["Node.js, Express", "API 명세를 기준으로 구현하고, 명세와 다르게 동작하면 테스트에서 드러나도록 구성"],
            ["PostgreSQL", "증권사마다 달라질 수 있는 리포트 항목은 JSONB로 저장하고, 반복 수집되는 기사는 중복 저장 방지"],
            ["Docker", "화면과 API를 이미지 하나로 묶어 배포와 이전 버전 복구를 단순화"],
          ],
        },
      },
      {
        id: "leaveout", phase: "배포", key: true, title: "공모주 화면에 넣지 않은 기능과 이유",
        point: "투자 권유로 보일 수 있는 기능은 **빼고**, 신고서에 없는 값은 **만들어 채우지 않았습니다**.",
        table: {
          head: ["항목", "결정", "이유"],
          rows: [
            ["종목 추천, 경쟁률, '따상'", "넣지 않음", "유사투자자문으로 볼 소지가 있음"],
            ["증권사 청약 바로가기", "넣지 않음", "투자 권유나 앱 설치 유도로 보일 수 있음"],
            ["상장일", "'거래소 공시로 확정'으로 표시", "증권신고서에 없는 정보라 추정해서 넣지 않음"],
            ["공모가와 일정", "기준 공시와 원문 링크를 함께 표시", "사용자가 원문에서 수치를 직접 확인할 수 있도록 함"],
          ],
        },
      },
      {
        id: "errors", phase: "운영", key: true, title: "API 요청 실패 및 렌더링 에러 처리",
        point: "요청이 실패하거나 화면에 에러가 나도 **피드를 계속 볼 수 있도록** 처리했습니다.",
        list: [
          ["일시적인 API 요청 실패", "조회 요청에 한해 0.4초, 1.2초 간격으로 재시도 로직 적용"],
          ["화면 렌더링 에러", "Error Boundary로 에러 범위를 해당 화면으로 제한하고 재시도 버튼 제공"],
          ["배포 후 이전 청크 파일 로드 실패", "자동 새로고침을 1회 실행해 최신 버전 로드"],
          ["삭제된 기사의 공유 링크", "해당 기사만 제외하고 피드 정상 노출"],
        ],
      },
      {
        id: "ops", phase: "운영", key: true, title: "배포 후 점검과 서버 백업 자동화",
        point: "빌드부터 접속 점검까지 **스크립트 하나로** 실행하고, 문제가 생기면 **직전 버전으로** 되돌립니다.",
        rows: [
          ["배포", "빌드, 배포, 접속 점검을 한 번에 실행하고, **직전 버전으로 되돌리는** 기능을 함께 만들었습니다."],
          ["자동 검사", "코드를 올릴 때마다 GitHub Actions로 **서버 테스트, 타입 검사, 빌드**를 실행합니다."],
          ["백업", "서버를 재시작하면 백업이 24시간 멈추는 문제를 발견해, 실패하면 **5분 뒤 다시 시도**하도록 수정했습니다. 백업은 서버 밖에도 보관하고, 3일 넘게 새 백업이 없으면 점검에서 알려줍니다."],
          ["공시 오류", "공시 원문을 불러오지 못한 이유를 상태 코드별로 기록해, **다시 시도할 오류와 요청 한도 초과**를 구분합니다."],
        ],
      },
      {
        id: "next", phase: "운영", key: true, title: "아쉬운 점과 다음 계획",
        point: "지인 5명과 진행한 베타 테스트라 **실제 투자자의 사용 기록으로는** 확인하지 못했습니다.",
        rows: [
          ["아쉬운 점", "기획한 대로 관심 종목 소식을 더 빨리 확인하는지 **실제 투자자를 대상으로 검증하지 못했습니다.**"],
          ["다음 계획", "**소식 한 건을 확인하는 시간과 7일 재방문**을 측정해, 숏폼 피드와 청약 알림이 도움이 되는지 확인할 계획입니다."],
        ],
      },
    ],
  },
  shortcut,
  stayormove,
  golaba,
  cnn,
  ...courses,
];

// 기술 스택은 온톨로지 기반 에이전트 맵(SKope)에서 쓴 기술을 기준으로 적습니다. 두 번째 값은 src/assets/tech/의 로고 파일 이름입니다.
export const skills = [
  ["AI", [["Python", "python"], ["FastAPI", "fastapi"], ["LangGraph", "langgraph"], ["LangChain", "langchain"]]],
  ["Backend", [["Java 21", "java"], ["Spring Boot", "springboot"], ["Spring Security", "springsecurity"], ["Spring Data JPA", "spring"], ["RabbitMQ", "rabbitmq"]]],
  ["Database", [["PostgreSQL", "postgresql"], ["pgvector", "postgresql"], ["Neo4j", "neo4j"], ["Flyway", "flyway"]]],
  ["Test", [["JUnit 5", "junit"], ["Testcontainers", "testcontainers"]]],
  ["DevOps · Tools", [["Docker", "docker"], ["Kubernetes", "kubernetes"], ["AWS", "aws"], ["GitHub Actions", "githubactions"], ["Prometheus", "prometheus"], ["Grafana", "grafana"], ["Git", "git"], ["Figma", "figma"]]],
  ["Frontend", [["React", "react"], ["TypeScript", "typescript"], ["Vite", "vite"]]],
];

// 코드 에디터 첫 화면의 TECH STACK에 보여줄 기술
const top = ["Python", "FastAPI", "LangGraph", "LangChain", "Java 21", "Spring Boot", "Spring Data JPA", "PostgreSQL", "Neo4j", "RabbitMQ", "Docker", "AWS", "React"];
export const mainSkills = top.map((name) => skills.flatMap(([, v]) => v).find(([s]) => s === name));

// 기간, 이름, 설명, 표시. 표시는 [이미지, 대체 글]이고, 사진이면 세 번째에 true, 이미지가 없으면 아이콘 이름을 적습니다.
export const history = [
  ["2026.07 – 12", "SKALA 4기", "SK AX 생성형 AI 서비스 개발 과정 수료 (862시간). 프론트엔드, 백엔드, AI, 인프라를 함께 다루며 기획부터 배포까지 하나의 서비스로 연결하는 역량 습득. SKT 현업 과제로 최종 프로젝트 진행", [skLogo, "SK 주식회사 로고"]],
  ["2025.03 – 05", "Researchers' Method", "스트레스와 문제해결능력의 상관관계 연구. 피험자 30명 모집, 실험 진행 및 SPSS 분석", [researchChart, "실험 조건별 압박감 평균을 비교한 막대그래프", true]],
  ["2024.05 – 08", "Principle Robotics 인턴", "미국 LA 의료 로봇 기업. 누수 원인을 접착력 저하로 파악하고 열융합 방식을 제안해 공정 개선", [roboticsPhoto, "의료 로봇 손 설계 화면", true]],
  ["2023.10 – 12", "Essential Drive 팀장", "학용품 기부 캠페인 기획 및 운영 (7인). 설문조사로 미참여 원인을 파악해 운영 방식 개선, 목표 50명 대비 80명 참여", [drivePhoto, "캠퍼스에서 학용품 기부 캠페인을 알리는 모습", true]],
  ["2023.08 – 2025.05", "California State University, Northridge", "심리학 학사. Dean's List 2회", [csunLogo, "학교 문장"]],
  ["2021.08 – 2023.06", "Los Angeles Pierce College", "General Studies 준학사", [pierceLogo, "학교 로고"]],
];

export const certs = ["데이터분석 준전문가 (ADsP), 2026.03", "ERP정보관리사 2급 인사, 2026.02"];

export const about = [
  "현업의 불편을 찾아, 믿고 쓸 수 있는 AI 서비스를 만드는 AX 엔지니어 신지호입니다.",
  "SKT 현업 과제인 온톨로지 기반 에이전트 맵에서 백엔드를 맡았고, 하나증권 공모전 출품작으로 기획한 브리픽을 배포해 운영하고 있습니다.",
];
