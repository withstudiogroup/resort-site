# 프로젝트 폴더 정리 및 서브 경로 연결 작업

## 📋 현재 상태 분석

| 현재 폴더명 | 프로젝트명 (package.json) | 설명 | 제안 폴더명 |
|------------|-------------------------|------|------------|
| portfolio | azure-lagoon-resort | 메인 사이트 (withstudiogroup.com) | **유지** (메인) |
| portfolio2 | luxe-haven-hotel | 럭셔리 호텔 웹사이트 | `luxe-haven` |
| portfolio3 | (빈 프로젝트) | PRD만 있음 | **삭제** |
| portfolio4 | temp-next | 임시 프로젝트 | **삭제 또는 유지** |
| portfolio5 | dashboard-portfolio | 대시보드 포트폴리오 | `dashboard` |
| portfolio6 | technova | 테크노바 | `technova` |
| photopick | photopick | 사진 선택 서비스 | **유지** |
| studio-site | studio-site | 스튜디오 사이트 | **유지** |
| studio portfolio | (참고 자료) | PRD, 스크린샷 등 | `_reference` 또는 **삭제** |
| 새 폴더 | (빈 폴더) | 비어있음 | **삭제** |

## 🎯 목표 URL 구조

```
https://withstudiogroup.com/           → portfolio (메인)
https://withstudiogroup.com/luxe-haven → luxe-haven (호텔)
https://withstudiogroup.com/dashboard  → dashboard (대시보드)
https://withstudiogroup.com/technova   → technova (테크노바)
https://withstudiogroup.com/photopick  → photopick (사진 서비스)
https://withstudiogroup.com/studio     → studio-site (스튜디오)
```

## ✅ 작업 단계

### Phase 1: 폴더 정리
- [ ] 1.1 빈 폴더 삭제 (`portfolio3`, `새 폴더`)
- [ ] 1.2 참고 자료 폴더 정리 (`studio portfolio` → `_reference`)
- [ ] 1.3 portfolio2 → luxe-haven 이름 변경
- [ ] 1.4 portfolio5 → dashboard 이름 변경
- [ ] 1.5 portfolio6 → technova 이름 변경

### Phase 2: 메인 프로젝트에 서브 경로 연결
- [ ] 2.1 portfolio의 Next.js 라우팅 구조 확인
- [ ] 2.2 각 프로젝트를 iframe 또는 rewrites로 연결하는 방식 결정
- [ ] 2.3 next.config.js에 rewrites 설정 추가
- [ ] 2.4 각 서브 프로젝트 빌드 및 배포 설정

### Phase 3: 배포 설정
- [ ] 3.1 각 프로젝트 빌드 테스트
- [ ] 3.2 Vercel/호스팅 설정 업데이트
- [ ] 3.3 전체 테스트

## ❓ 확인 필요 사항

1. **portfolio4 (temp-next)** - 삭제해도 될까요?
2. **studio portfolio** - 참고 자료로 보관할까요, 삭제할까요?
3. **연결 방식** - 어떤 방식을 선호하시나요?
   - **A. rewrites** (추천): 단일 도메인에서 서브 경로로 다른 앱 연결
   - **B. 별도 빌드 통합**: 각 프로젝트를 빌드해서 public 폴더에 복사
   - **C. 모노레포**: 모든 프로젝트를 하나로 통합

## 📁 정리 후 예상 구조

```
claudecode-project/
├── portfolio/          # 메인 사이트 (withstudiogroup.com)
├── luxe-haven/         # /luxe-haven
├── dashboard/          # /dashboard
├── technova/           # /technova
├── photopick/          # /photopick
├── studio-site/        # /studio
├── _reference/         # 참고 자료 (배포 안함)
└── 가이드.txt
```

---
**진행하시겠습니까? 위 확인 사항에 대한 답변 부탁드립니다.**
