# AgentBench

**AI Agent Evaluation, Testing & Monitoring Platform**

AgentBench는 AI 에이전트를 프로덕션에 배포하기 전에 품질을 검증하고, CI/CD 파이프라인에 통합하며, 실시간으로 비용을 모니터링하는 SaaS 플랫폼입니다.

## 왜 AgentBench인가?

AI 에이전트 시장의 핵심 문제를 해결합니다:

- **품질/환각 문제**: 개발팀의 32%가 프로덕션 배포의 최대 장벽으로 꼽는 문제 (LangChain Survey 2025)
- **사전 평가 부재**: 에이전트 사전 배포 시뮬레이션 도입률이 ~10%에 불과
- **비용 불투명성**: 멀티 에이전트 토큰 소비가 10배 스파이크 가능

## 주요 기능

### Dashboard
전체 에이전트 평가 현황, 품질 점수 트렌드, 비용 요약을 한눈에 확인

### Evaluations
- 평가 스위트 생성 및 관리
- 테스트 케이스 기반 자동 품질 평가
- 정확도, 환각 감지, 응답 시간 벤치마크

### Agent Management
- 프레임워크 독립적 에이전트 등록 (LangChain, CrewAI, AutoGen 등)
- 에이전트별 성능 이력 추적

### Cost Monitor
- 실시간 토큰 사용량 및 비용 추적
- 에이전트별 비용 귀속
- 예산 가드레일 및 알림 설정

### CI/CD Integration
- GitHub Actions 네이티브 지원
- Webhook API로 평가 트리거
- PR별 자동 품질 게이트

## 기술 스택

| 레이어 | 기술 |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS 4, Lucide Icons |
| Charts | Recharts |
| Database | Prisma ORM + SQLite (PostgreSQL 전환 가능) |
| API | Next.js API Routes (REST) |

## 시작하기

### 사전 요구사항

- Node.js 18+
- npm

### 설치

```bash
# 의존성 설치
npm install

# Prisma 클라이언트 생성
npm run db:generate

# 데이터베이스 스키마 동기화
npm run db:push

# 시드 데이터 삽입 (선택)
npm run seed

# 개발 서버 시작
npm run dev
```

http://localhost:3000 에서 접속

### 프로덕션 빌드

```bash
npm run build
npm start
```

## API 엔드포인트

| Method | Endpoint | 설명 |
|---|---|---|
| GET/POST | `/api/agents` | 에이전트 목록 조회 / 등록 |
| GET/PATCH/DELETE | `/api/agents/[id]` | 에이전트 상세 / 수정 / 삭제 |
| GET/POST | `/api/evaluations` | 평가 목록 조회 / 실행 |
| GET/POST | `/api/eval-suites` | 평가 스위트 관리 |
| GET/POST | `/api/costs` | 비용 기록 조회 / 추가 |
| POST | `/api/webhook/evaluate` | 외부 웹훅으로 평가 트리거 |

### 웹훅 사용 예시

```bash
curl -X POST https://your-domain.com/api/webhook/evaluate \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent_id": "agent-id",
    "suite_id": "suite-id",
    "metadata": {
      "commit_sha": "abc123",
      "branch": "main"
    }
  }'
```

## 프로젝트 구조

```
src/
  app/
    page.tsx              # Dashboard
    agents/page.tsx       # Agent 관리
    evaluations/page.tsx  # 평가 관리
    costs/page.tsx        # 비용 모니터
    cicd/page.tsx         # CI/CD 통합 가이드
    settings/page.tsx     # 설정
    api/                  # REST API 라우트
  components/             # 재사용 UI 컴포넌트
  lib/                    # 유틸리티, Prisma 클라이언트, 목 데이터
prisma/
  schema.prisma           # 데이터베이스 스키마
  seed.ts                 # 시드 데이터
```

## 시장 배경

본 프로젝트는 AI 에이전트 SaaS 시장 리서치를 기반으로 설계되었습니다:

- **시장 규모**: Agentic AI 시장은 2025-2030 연평균 44%+ 성장 전망 (MarketsAndMarkets)
- **핵심 페인포인트**: 품질/환각(32%), 레이턴시(20%), 보안(15%), 비용 예측 불가(13%)
- **경쟁 우위**: 사전 배포 시뮬레이션 + CI/CD 통합 평가 + 실시간 비용 통제를 하나의 플랫폼에서 제공

## 라이선스

MIT

## 만든 사람

AnyLabs - AI 에이전트를 위한 개발자 도구를 만듭니다.
