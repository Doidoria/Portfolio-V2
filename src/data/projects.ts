// src/data/projects.ts
import type { Project } from '@/src/types';

export const projectsData: Project[] = [
  {
    id: 'hangle',
    title: 'Hangle',
    summary: 'CSV를 제출하면 Python 스크립트가 자동 채점하고 리더보드에 반영하는 머신러닝 대회 플랫폼',
    period: '2025.10 - 2025.12',
    team: '5인 팀, 팀장',
    backend: 'Spring Boot REST API, MySQL, Redis, Docker Compose로 EC2 단일 서버 운영',
    tag: 'Spring Boot + React',
    highlights: [
      'JWT 인증 필터와 Redis Refresh Token, OAuth2 로그인',
      'USER, MANAGER, ADMIN 역할별 API 접근 권한',
      'Docker Compose 5개 컨테이너, Jenkins 배포 자동화',
    ],
    stats: [
      { label: '평상시 메모리 사용률', value: '75% → 43%' },
      { label: '운영 서버', value: 'EC2 한 대' },
    ],
    stack: [
      'Java',
      'Spring Boot',
      'Spring Security',
      'JPA',
      'MySQL',
      'Redis',
      'Spring AI',
      'React',
      'Docker',
      'Jenkins',
      'Nginx',
      'AWS EC2',
    ],
    thumbnail: '/images/projects/hangle.png',
    links: {
      github: 'https://github.com/Doidoria/Hangle-PROJECT',
      ppt: 'https://docs.google.com/presentation/d/e/2PACX-1vSg1h9NvZNjzSKujmwQxGmT5QqN6h0Y2nqCdztCroEf7TVdp_FwLXbFe5L9KzNstQ/pub?start=false&loop=false&delayms=3000',
    },
    overview: [
      '코리아IT아카데미 빅데이터UI 과정의 5인 팀 프로젝트입니다. 사용자가 예측 결과 CSV를 제출하면 서버가 Python 채점 스크립트(F1, MAE, RMSE, AUC, ACC)를 실행해 점수를 저장하고 리더보드 순위를 다시 계산합니다.',
      '팀장으로 Jira 스프린트와 GitHub 이슈로 일정을 관리했고, 인증·보안 백엔드와 배포 인프라 전체를 맡았습니다. 2025년 12월 최종 발표까지 AWS EC2에서 운영했고, 지금은 비용 때문에 서버를 내렸습니다.',
    ],
    contributions: [
      {
        area: '백엔드',
        items: [
          'Spring Security 필터 체인에 JWT 인증 필터 구현. Access Token은 HttpOnly 쿠키로 발급하고, Refresh Token은 Redis에 만료시간(TTL)과 함께 저장',
          'Access Token 만료 시 필터에서 Refresh Token으로 재발급하고, Refresh Token 잔여시간이 5분 미만이면 새 토큰으로 교체',
          '카카오·네이버·구글 OAuth2 로그인, 휴대폰 본인인증(PortOne) API 연동',
          'USER, MANAGER, ADMIN 역할별로 API 접근 권한을 나누고, 인증 실패(401)·권한 없음(403) 응답 핸들러 작성',
          'Spring AI와 Ollama로 사용자용·개발자용 챗봇 API 구현. 개발자용은 Swagger(OpenAPI) 문서를 벡터 검색해 관련 API를 알려줌',
          'Swagger로 API 명세를 문서화해 프론트엔드와 요청 형식을 맞춤',
        ],
      },
      {
        area: '인프라',
        items: [
          'Nginx+React, Spring Boot, MySQL, Redis, Ollama 5개 컨테이너를 Docker Compose로 구성',
          'Jenkins 파이프라인으로 GitHub push 후 이미지 빌드와 재배포 자동화',
          'AWS EC2 보안 그룹, 포트, 환경변수 설정',
        ],
      },
      {
        area: '프론트엔드',
        items: ['로그인·회원가입, 마이프로필, 사용자 설정, 챗봇 위젯 화면'],
      },
    ],
    troubleshooting: [
      {
        title: 'EC2 한 대(RAM 약 2GB)에서 컨테이너가 반복 종료됨',
        problem:
          '무료 크레딧 안에서 운영하려고 소형 EC2 한 대에 컨테이너 5개를 올렸습니다. 챗봇 호출이나 배포 빌드가 겹치면 메모리가 한계에 닿아 컨테이너가 계속 꺼졌습니다.',
        cause:
          '각 프로세스가 기본 설정대로 메모리를 잡았습니다. LLM 모델, JVM 힙, MySQL 버퍼 풀이 동시에 올라갔고, Jenkins가 EC2에서 직접 React와 Gradle 빌드를 돌린 것도 부담을 키웠습니다.',
        solution: [
          'MySQL 컨테이너 메모리 1GB 제한, `innodb-buffer-pool-size=256M`, `max-connections=50`',
          'Spring Boot 힙 상한 `JAVA_TOOL_OPTIONS=-Xmx384m`',
          'Ollama 동시 추론을 `OLLAMA_NUM_PARALLEL=1`로 제한',
          '`healthcheck`와 `depends_on: service_healthy`로 기동 순서를 고정하고 `restart: always`로 자동 복구',
        ],
        result:
          '평상시 메모리 사용률을 75%에서 43%로 낮췄고, 추가 비용 없이 최종 발표까지 단일 인스턴스로 운영했습니다.',
        next: '빌드는 Jenkins 서버에서 하고 EC2에는 완성된 이미지만 배포하거나, 챗봇을 별도 서버로 분리하겠습니다.',
      },
      {
        title: '팀원 중도 이탈로 대회 목록 기능이 멈춤',
        problem:
          '개발 도중 팀원 한 명이 빠지면서 대회 목록 페이지 작업이 비었고, 다른 조보다 늦게 시작해 일정 여유도 없었습니다.',
        cause:
          '기능 단위로만 업무를 나눠 한 명이 빠지면 기능 전체가 멈추는 구조였고, API 형식이 문서로 정리되지 않아 인수인계가 어려웠습니다.',
        solution: [
          '남은 작업을 Jira 이슈 4개로 나눠 담당자와 기한을 다시 정함',
          'Swagger 문서로 API 명세를 공유해 화면 작업자가 바로 붙을 수 있게 함',
          'GitHub 이슈 보드로 진행 상황을 매일 확인',
        ],
        result: '프론트엔드와 백엔드 사이의 요청 형식 확인이 줄었고, 일정 지연 없이 12월 최종 배포를 마쳤습니다.',
      },
    ],
    slides: {
      embedUrl:
        'https://docs.google.com/presentation/d/e/2PACX-1vSg1h9NvZNjzSKujmwQxGmT5QqN6h0Y2nqCdztCroEf7TVdp_FwLXbFe5L9KzNstQ/embed?start=false&loop=false&delayms=3000',
      caption: '2025년 12월 최종 발표에 쓴 자료입니다. 화면 안에서 넘겨 보거나 전체 화면으로 볼 수 있습니다.',
    },
    hasArchitecture: true,
    apis: [
      { method: 'POST', path: '/api/user/login', desc: 'JWT 로그인' },
      { method: 'POST', path: '/api/auth/signup', desc: '회원가입' },
      { method: 'GET', path: '/api/user/validate', desc: '토큰 검증' },
      { method: 'GET', path: '/login/oauth2/code/{provider}', desc: 'OAuth2 로그인 콜백' },
      { method: 'POST', path: '/api/auth/logout', desc: '로그아웃, Refresh Token 삭제' },
      { method: 'POST', path: '/api/v1/chat/user', desc: '사용자용 챗봇' },
      { method: 'POST', path: '/api/v1/chat/dev', desc: '개발자용 챗봇' },
      { method: 'GET', path: '/api/chat/docs', desc: 'Swagger 문서 벡터 검색' },
    ],
  },
  {
    // TODO(태현): 문제 해결의 '원인' 문장이 실제와 맞는지 확인
    // TODO(태현): 베타 테스트가 끝나면 화면 캡처(thumbnail), DB·배포 구성, 문제 해결 사례를 채우고 status를 지우기
    // TODO(태현): 시연 영상을 public/videos/yes-care-demo.mp4 로 넣고 아래 주석을 풀면 상세 페이지에 플레이어가 나온다
    // demo: {
    //   src: '/videos/yes-care-demo.mp4',
    //   caption: '[영상 설명 한 줄]',
    // },
    // TODO(태현): 대표 프로젝트로 바꾸려면 이 항목을 projectsData 배열 맨 앞으로 옮기고,
    //   stats(수치 타일)를 채우고, Hero.tsx의 'Hangle 로그인 순서' 패널도 Ye's Care 내용으로 바꾸기
    id: 'yes-care',
    title: "Ye's Care",
    summary: '병원 동행 서비스와 이를 운영하는 관리자·매니저용 대시보드',
    period: '2026.03 - 진행 중',
    team: '1인 풀스택 (기획 협의, 프론트엔드, 백엔드, 배포)',
    backend: 'Spring Boot REST API, JWT 인증',
    tag: 'Spring Boot + Next.js',
    status: '베타 테스트 준비 중',
    placeholderNote: '화면은 베타 테스트 후 공개 예정',
    highlights: [
      '관리자·매니저 대시보드와 역할별 접근 제어',
      'Spring Boot 공통 응답 형식과 전역 처리',
      '지인을 통해 실제 사용 예정인 서비스',
    ],
    stack: ['Java', 'Spring Boot', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    links: {},
    overview: [
      '병원 동행 서비스와 이를 운영하는 관리자·매니저용 대시보드입니다. 지인을 통해 실제 사용될 예정이며, 지금은 베타 테스트를 준비하고 있습니다.',
      '기획 방향은 대표님과 협의해 정했고, 화면과 API, 배포까지 혼자 맡고 있습니다. 비공개 저장소라 코드와 화면은 일부만 공개합니다.',
    ],
    contributions: [
      {
        area: '백엔드',
        items: ['Spring Boot REST API 설계와 구현', '`ResponseBodyAdvice` 기반 공통 응답 래퍼로 API 응답 형식 통일'],
      },
      {
        area: '프론트엔드',
        items: [
          'Next.js 미들웨어에서 JWT를 확인해 `/admin`, `/manager` 경로 접근 제한',
          '승인·거절 처리 후 통계 카드와 목록이 새로고침 없이 갱신되는 매니저 관리 화면',
        ],
      },
    ],
    troubleshooting: [
      {
        title: 'Boolean을 반환하는 API에서 ClassCastException 발생',
        problem:
          '공통 응답 래퍼를 적용한 뒤 `ResponseEntity<Boolean>`을 반환하는 API를 호출하면 `ClassCastException`이 났습니다.',
        cause:
          '`GlobalResponseWrapper`가 모든 응답 본문을 공통 응답 객체로 감싸면서, Boolean 응답에서 선언된 반환 타입과 실제 본문 타입이 맞지 않게 됐습니다.',
        solution: ['`supports()`에서 Boolean을 반환하는 메서드는 감싸지 않도록 제외'],
        result: 'Boolean 응답 API가 정상 동작하고, 나머지 API는 공통 응답 형식을 그대로 유지합니다.',
      },
    ],
  },
  {
    id: 'jobpilot',
    title: 'JobPilot',
    summary: '채용공고를 붙여넣으면 AI가 정리해 저장하고, 내 기술과의 매칭률과 먼저 배울 기술을 계산해 주는 취업 트래커',
    period: '2026.11 - 진행 중',
    team: '개인 프로젝트',
    backend: 'Next.js Server Action, PostgreSQL(Neon) + Drizzle ORM, OpenAI API',
    tag: 'Next.js + PostgreSQL',
    status: '운영 중',
    highlights: [
      '공고와 기술의 다대다 관계를 PostgreSQL로 설계하고 SQL로 집계',
      'AI 응답을 스키마와 원문 대조로 다시 검증한 뒤 저장',
      '동시 요청에도 지켜지는 AI 사용 한도와 공고 개수 한도',
    ],
    stack: [
      'Next.js 16',
      'TypeScript',
      'PostgreSQL (Neon)',
      'Drizzle ORM',
      'Auth.js (Google)',
      'OpenAI API',
      'zod',
      'Tailwind CSS 4',
      'Vitest',
      'Chrome Extension',
    ],
    thumbnail: '/images/projects/jobpilot.png',
    links: {
      github: 'https://github.com/Doidoria/JobPilot',
      live: 'https://jobpilot-app-two.vercel.app',
    },
    overview: [
      '취업 준비에 직접 쓰려고 만든 서비스입니다. 공고 하나를 분석하는 일은 챗봇으로도 되지만, 여러 공고에서 어떤 기술이 자주 요구되는지, 무엇을 배우면 매칭률이 가장 많이 오르는지는 데이터가 쌓여야 알 수 있습니다.',
      'AI는 공고를 정형 데이터로 바꾸는 일과 예상 면접 질문을 만드는 일에만 씁니다. 매칭률과 학습 우선순위는 코드와 SQL로 계산해 결과가 항상 같고 테스트할 수 있습니다. 화면 캡처의 회사와 공고는 가상 데이터입니다.',
    ],
    contributions: [
      {
        area: '백엔드',
        items: [
          '공고, 기술, 보유 기술, 별칭을 관계형으로 설계. 같은 공고는 `UNIQUE(user_id, raw_hash)`로 중복 등록 차단',
          '모든 조회·수정·삭제에서 공고 ID와 사용자 ID를 한 조건으로 확인. 다른 사용자의 공고는 없는 공고와 같은 404로 응답',
          'OpenAI 구조화 출력을 zod로 다시 검증하고, 형식이 어긋나면 한 번 재시도한 뒤 직접 입력으로 전환',
          '공고 개수 한도는 사용자 행을 `FOR UPDATE`로 잠그고 확인해 동시 저장에도 유지',
          'OpenAI 키와 DB 접속 정보는 서버에서만 사용하고, `server-only`로 클라이언트 번들 유입을 빌드 단계에서 차단',
        ],
      },
      {
        area: '프론트엔드',
        items: [
          '기술 요구 빈도, 평균 매칭률, 마감 임박 공고를 보여 주는 대시보드',
          '지원 상태를 6단계로 나눈 칸반 보드. 드래그 앤 드롭과 선택 메뉴 모두 지원',
          '검색·필터·정렬 조건을 URL에 남기는 공고 목록과 공고 비교 화면',
          '보고 있는 채용공고 본문을 등록 화면에 채워 주는 크롬 확장 프로그램 (Manifest V3)',
        ],
      },
      {
        area: '인프라',
        items: [
          'Vercel과 Neon으로 배포. 함수 리전을 DB와 같은 싱가포르로 맞춤',
          '서버리스 환경에 맞춰 인스턴스당 DB 연결을 1개로 두고 Neon 풀러 사용. 마이그레이션은 직접 연결로 실행',
          '매칭률, 학습 우선순위, 입력 검증을 Vitest 단위 테스트로 확인',
        ],
      },
    ],
    troubleshooting: [
      {
        title: '"A 또는 B" 조건 때문에 매칭률이 실제보다 낮게 나옴',
        problem:
          '"PHP 또는 Node.js"처럼 하나만 알면 되는 공고인데, 둘 중 하나를 알고 있어도 매칭률이 절반만 나왔습니다.',
        cause: '공고와 기술을 일대일 조건으로만 저장해서, 선택 조건의 기술이 모두 각각의 필수 기술로 계산됐습니다.',
        solution: [
          '`posting_skills`에 `group_no`, `group_min`을 추가해 "이 중 N개" 조건을 묶음으로 저장',
          '단독 기술은 "1개 중 1개" 묶음으로 보고 계산식을 하나로 유지',
        ],
        result: '선택 조건은 필요한 개수만 채우면 만점으로 계산되고, 상세 화면과 대시보드가 같은 계산식을 씁니다.',
      },
      {
        title: '동시에 요청하면 AI 사용 한도를 넘을 수 있는 구조',
        problem: 'AI 호출에는 비용이 들어 하루 사용 횟수를 제한해야 했습니다.',
        cause:
          '사용 횟수를 조회한 뒤 1을 더하는 두 단계로 처리하면, 동시에 들어온 요청이 모두 확인을 통과할 수 있습니다. 서버리스는 인스턴스마다 메모리가 달라 메모리에 횟수를 둘 수도 없었습니다.',
        solution: [
          '사용자와 날짜별 횟수를 PostgreSQL 테이블에 저장',
          '`INSERT ... ON CONFLICT DO UPDATE ... WHERE count < 한도` 한 문장으로 확인과 증가를 함께 처리',
        ],
        result: '요청이 동시에 와도 한도를 넘지 않고, 한도를 다 쓰면 직접 입력으로 공고를 등록할 수 있습니다.',
      },
    ],
  },
  {
    id: 'bamkong-guild',
    title: '밤콩 길드 웹',
    summary:
      '직접 운영하는 테일즈런너 길드에서 실제로 쓰는 웹 서비스. 디스코드 로그인, 관리자 페이지, 육성 게임, 익명 문의 게시판',
    period: '2026.09 - 진행 중',
    team: '1인 풀스택, 실사용 서비스',
    backend: 'Next.js Server Action, Firebase Admin SDK(Firestore), Cloudflare Worker 예약 호출',
    tag: 'Next.js + Firebase Admin',
    status: '운영 중',
    highlights: [
      'Firestore 접근을 Server Action과 Admin SDK로 서버에서만 처리',
      '디스코드 로그인 후 길드 가입 여부를 서버에서 다시 확인',
      '미니게임 점수를 서버 경과 시간 기준으로 제한',
    ],
    stack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS 4',
      'Framer Motion',
      'NextAuth (Discord OAuth)',
      'Firebase Admin SDK',
      'Cloudflare Workers',
      'Discord API (Bot)',
      'Discord Webhook',
    ],
    thumbnail: '/images/projects/bamkong.png',
    links: {
      github: 'https://github.com/Doidoria/Bamkong-Guild-Web',
      live: 'https://bamkong-guild-web.vercel.app/',
    },
    overview: [
      '제가 운영하는 테일즈런너 "밤콩" 길드에서 실제로 쓰는 웹 서비스입니다. 길드원은 디스코드로 로그인해 육성 게임, 익명 문의, 앨범, 이벤트 페이지를 이용하고, 운영진은 관리자 페이지에서 길드원과 이벤트를 관리합니다.',
      '기획부터 화면, 서버 로직, 배포까지 혼자 맡고 있습니다. 브라우저에서 Firestore에 직접 접근하지 않고, 모든 읽기·쓰기를 서버에서 권한을 확인한 뒤 처리하도록 설계했습니다.',
    ],
    contributions: [
      {
        area: '백엔드',
        items: [
          'Firebase 클라이언트 SDK 없이 Server Action과 Admin SDK로만 Firestore 접근. 보안 규칙에만 의존하지 않음',
          '관리자 권한을 3단계로 검사: `proxy`(구 middleware)에서 1차, admin 레이아웃에서 2차, 모든 관리자 Server Action의 `runAdminAction` 래퍼에서 최종 검증',
          '길드원 기능은 `runMemberAction` 래퍼로 세션의 Discord ID에 해당하는 본인 문서에만 접근',
          '디스코드 봇으로 요청 시점의 길드 가입 여부를 확인하고, Discord API 장애 시에는 로그인 당시 판정으로 대체. 조회 결과는 5분간 메모리에 캐시해 호출 수 절감',
          '보상, 가격, 경험치는 서버 상수로 관리하고 클라이언트는 아이템·게임 ID만 전송. 미니게임·랜덤 박스 결과는 서버에서 `crypto.randomInt`로 추첨',
          '게임 상태 변경은 Firestore 트랜잭션 안에서 읽기 → 검증 → 저장',
          '익명 문의 추천/비추천은 `문의ID_DiscordID` 문서로 1인 1반응을 보장하고, 카운트 변경과 함께 트랜잭션으로 처리',
          '관리자의 변경 작업은 작업 기록과 같은 트랜잭션(또는 배치)으로 저장해, 변경만 되고 기록이 빠지는 경우를 방지',
          '방 공유는 10분에 한 번으로 제한하고, 마지막 공유 시각을 트랜잭션으로 확인',
          'Firestore 문서 ID 검증으로 경로 조작 방지',
        ],
      },
      {
        area: '프론트엔드',
        items: [
          '관리자 페이지: 길드원·경고·승급 관리, 이벤트 점수판, 문의 관리, 게임 유저 관리, 작업 기록 조회',
          '밤콩 키우기 육성 게임: 최대 300레벨, 진화, 상점, 2.5D 방 꾸미기, 일일 미니게임 3종과 점수형 미니게임 4종, 리더보드',
          '꾸민 방을 이미지로 캡처(modern-screenshot)해 디스코드로 공유',
          '익명 문의 게시판(분류·정렬·페이지네이션), 앨범, 이벤트 페이지',
          '메인 UI 효과(Image Trail, Sticky Scroll, Tilt Card 등)는 transform/opacity만 쓰고, 터치 기기와 동작 줄이기 설정에서는 비활성화',
        ],
      },
      {
        area: '인프라',
        items: [
          'Vercel 배포. 이벤트 알림은 Cloudflare Worker가 정해진 시각에 API를 호출하고, 서버는 `CRON_SECRET` Bearer 헤더를 검증하며 시크릿이 없으면 요청 차단. 알림 회차는 Worker가 보내지 않고 서버가 호출 시각(한국 시간) 기준으로 계산',
          '문의 등록, 이벤트 결과, 방 공유를 Discord Webhook으로 길드 채널에 전송. `allowed_mentions`로 @everyone 등 멘션을 막고 사용자 입력의 마크다운 문자 이스케이프',
        ],
      },
    ],
    troubleshooting: [
      {
        title: '미니게임 점수를 브라우저에서 조작할 수 있는 구조',
        problem:
          '미니게임은 브라우저에서 진행되기 때문에, 끝난 뒤 점수를 그대로 서버에 보내면 개발자 도구로 원하는 점수를 넣을 수 있었습니다.',
        cause: '서버가 실제로 얼마 동안 플레이했는지 알 방법이 없어, 클라이언트가 보낸 점수를 믿을 수밖에 없었습니다.',
        solution: [
          '게임 시작 시 `startScoreGame`에서 시작 시각을 서버에 기록',
          '종료 시 `finishScoreGame`에서 경과 시간 × 초당 최대 점수와 게임별 최대 점수 중 작은 값으로 점수를 자름',
          '시작 기록이 없거나 유효 시간이 지난 요청은 무효 처리',
        ],
        result: '조작된 점수를 보내도 실제 플레이 시간에 맞는 상한까지만 지급됩니다.',
      },
      {
        title: '익명 문의 게시판의 도배 방지',
        problem:
          '작성자 정보를 남기지 않는 익명 게시판이라, 사용자별로 등록 횟수를 막을 기준이 없고 짧은 시간에 글이 몰리면 도배를 막기 어려웠습니다.',
        cause:
          '등록 횟수를 확인하는 단계와 저장하는 단계가 나뉘어 있으면, 동시에 들어온 요청이 둘 다 확인을 통과해 한도를 넘을 수 있습니다.',
        solution: [
          '일정 시간 동안의 전체 등록 횟수를 별도 문서에 기록',
          '횟수 확인과 문의 저장을 하나의 Firestore 트랜잭션(`runTransaction`)으로 처리',
          '문의 문서에는 작성자 정보를 저장하지 않음',
        ],
        result: '동시 요청이 와도 등록 한도를 넘지 않고, 익명성도 유지됩니다.',
      },
    ],
  },
  {
    id: 'cafe-kiosk',
    title: 'Cafe Kiosk',
    summary: '키오스크 주문이 관리자 화면과 매장 픽업 안내 화면에 실시간으로 반영되는 카페 주문 시스템',
    period: '2025.11 - 2025.12',
    team: '개인 프로젝트',
    backend: 'Next.js Route Handler, Firebase Admin SDK, Firestore 보안 규칙',
    tag: 'Next.js + Firebase',
    highlights: [
      '주문 금액과 주문번호를 서버 트랜잭션에서 계산',
      '보안 규칙으로 관리자와 고객의 접근 범위 분리',
      '단위 테스트와 보안 규칙 테스트를 PR마다 자동 실행',
    ],
    stack: [
      'Next.js 16',
      'TypeScript',
      'Tailwind CSS 4',
      'Zustand',
      'Firebase Auth',
      'Firestore',
      'Firebase Admin SDK',
      'Vitest',
      'GitHub Actions',
    ],
    thumbnail: '/images/projects/kiosk.png',
    links: {
      github: 'https://github.com/Doidoria/Cafe_Kiosk',
      live: 'https://cafe-kiosk.vercel.app/',
    },
    overview: [
      '고객용 키오스크, 관리자 화면, 매장 TV용 픽업 안내 화면을 하나의 Next.js 앱으로 만들었습니다. 주문과 메뉴 변경은 Firestore 실시간 구독으로 각 화면에 새로고침 없이 반영됩니다.',
      '2025년에 만든 첫 버전을 2026년 11월에 다시 점검해, 관리자 인증과 서버 주문 처리, 보안 규칙, 테스트를 보강했습니다. Firebase와 Vercel의 무료 플랜 안에서 운영합니다.',
    ],
    contributions: [
      {
        area: '백엔드',
        items: [
          '키오스크는 메뉴 ID, 수량, 옵션만 보내고 `/api/orders`가 DB 가격으로 금액을 다시 계산. 품절 확인, 주문번호 발급, 저장을 한 트랜잭션으로 처리',
          'Firebase Auth로 관리자 로그인을 추가하고, 보안 규칙에서 관리자 UID만 메뉴와 주문 상태를 바꿀 수 있게 제한',
          '픽업 안내 화면에는 주문번호만 담은 별도 문서를 공개해 주문 내역 노출 방지',
          '영업 마감 시 완료된 주문만 날짜별 매출로 집계한 뒤 삭제. 기간 매출은 하루에 문서 1개만 읽음',
        ],
      },
      {
        area: '프론트엔드',
        items: [
          'HOT/ICE, 사이즈, 샷 추가 옵션과 Zustand 장바구니. 60초 동안 조작이 없으면 첫 화면으로 초기화',
          '접수, 제조 중, 픽업 대기, 픽업 완료로 나눈 주문 보드와 새 주문 알림음',
          '최근 7일·30일 매출 그래프와 인기 메뉴',
        ],
      },
      {
        area: '인프라',
        items: [
          'GitHub Actions로 푸시와 PR마다 lint, 타입 체크, 단위 테스트, 빌드 실행',
          'Firestore 에뮬레이터로 비로그인, 일반 사용자, 관리자 권한별 보안 규칙 테스트',
          'Vercel 배포',
        ],
      },
    ],
    troubleshooting: [
      {
        title: '요청을 조작하면 0원 주문이 가능한 구조',
        problem: '주문 금액을 브라우저에서 계산해 그대로 저장하고 있어, 요청을 조작하면 0원으로도 주문할 수 있었습니다.',
        cause: '서버의 검증 없이 클라이언트가 Firestore에 주문을 직접 저장하는 구조였습니다.',
        solution: [
          '주문 생성을 `/api/orders`로 옮기고 DB에 저장된 가격으로 금액을 다시 계산',
          '보안 규칙에서 클라이언트의 주문 생성을 차단',
          '요청 크기와 항목 수, IP별 분당 요청 수 제한',
        ],
        result: '클라이언트가 보낸 금액은 쓰지 않고, 주문은 서버를 거쳐야만 저장됩니다.',
        next: '요청 수를 서버 메모리에서 세기 때문에 서버리스 인스턴스마다 따로 집계됩니다. 정확히 제한하려면 Redis 같은 공유 저장소로 옮겨야 합니다.',
      },
      {
        title: '동시에 주문하면 주문번호가 겹침',
        problem: '키오스크 두 대에서 동시에 주문하면 같은 주문번호가 나올 수 있었습니다.',
        cause: '당일 주문 수를 조회한 뒤 1을 더하는 방식이라, 두 요청이 같은 주문 수를 읽을 수 있었습니다.',
        solution: ['날짜별 카운터 문서를 만들고, 번호 증가와 주문 저장을 한 트랜잭션으로 처리'],
        result: '동시에 주문해도 번호가 겹치지 않고, 주문이 쌓여도 번호 발급에 드는 읽기는 1회로 일정합니다.',
      },
      {
        title: '옵션 없는 디저트를 결제하면 주문 저장이 실패함',
        problem: '디저트처럼 옵션이 없는 메뉴를 장바구니에 담아 결제하면 Firestore 저장 단계에서 에러가 났습니다.',
        cause: '장바구니 항목에 `options: undefined`가 그대로 들어갔고, Firestore는 undefined 값을 받지 않습니다.',
        solution: ['옵션이 있을 때만 `options` 필드를 객체에 추가하도록 분기 처리'],
        result: '메뉴 종류와 관계없이 결제가 정상 저장됩니다.',
      },
    ],
  },
];

export const featuredProject = projectsData[0];
export const otherProjects = projectsData.slice(1);

export function getProject(id: string): Project | undefined {
  return projectsData.find((p) => p.id === id);
}
