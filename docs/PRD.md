
마펫쯔(MPZ) 유기동물 입양 홍보 카드뉴스 자동 생성 시스템
Product Requirements Document (PRD) v3
Codex 개발용 / 한국어
1. 프로젝트 개요
1.1 목적

MPZ 내부 동물 데이터를 활용하여 유기동물 입양 홍보 카드뉴스를 자동 생성하는 관리자용 콘텐츠 제작 시스템을 구축한다.

현재는 보호센터 또는 운영자가:

동물 검색
이미지 저장
디자인 툴 이동
텍스트 수기 입력
카드뉴스 제작

과정을 반복해야 하며 콘텐츠 제작 시간이 오래 걸린다.

본 시스템은:

“동물 선택 → 자동 카드뉴스 생성 → 다운로드”

프로세스로 콘텐츠 제작을 자동화한다.

1.2 제품 정의

본 시스템은 AI 콘텐츠 생성 툴이 아니라 HTML/CSS 기반 콘텐츠 자동화 시스템이다.

시스템 역할:

MPZ 동물 데이터 조회
템플릿 선택
데이터 자동 주입
카드뉴스 이미지 생성
ZIP 다운로드

시스템이 하지 않는 것:

AI가 디자인 생성
AI가 템플릿 제작
SNS 자동 업로드
성과 분석
1.3 핵심 워크플로우
캠페인 생성
↓
템플릿 선택 또는 업로드
↓
동물 검색/선택
↓
표지 노출 동물 설정
↓
카드뉴스 생성
↓
미리보기 및 수정
↓
개별 다운로드 또는 ZIP 다운로드
1.4 UX Source of Truth

첨부된 JSX 프로토타입은 최종 디자인 기준이 아니다.

역할:

기능 흐름 참고용

개발 시:

레이아웃
UI 디자인
컴포넌트 구조

는 새롭게 설계 가능하다.

단 아래 흐름은 유지한다.

1. 캠페인 생성
2. 템플릿 선택/업로드
3. 동물 선택
4. 미리보기 및 수정
5. 다운로드
2. Scope 정의
2.1 MVP 범위 (포함)
캠페인
캠페인 생성
캠페인 수정
캠페인 이력 저장
템플릿
ZIP 업로드
템플릿 라이브러리
기존 템플릿 재사용
placeholder 검증
동물 선택
검색
필터
다중 선택
표지 포함 설정
카드뉴스 생성
HTML/CSS 렌더링
PNG 생성
미리보기
인라인 수정
다운로드
개별 PNG 다운로드
ZIP 다운로드
2.2 MVP 제외 범위 (Phase 2)

다음 기능은 MVP에서 제외한다.

SNS 자동 업로드
Threads 자동 발행
Instagram 자동 발행
Kakao 채널 업로드
AI 기능
AI 카피 생성
AI 템플릿 생성
AI 이미지 분석 태깅
편집기
드래그 앤 드롭 템플릿 편집기
분석
성과 대시보드
조회수
입양 전환율
운영 기능
콘텐츠 중복 경고 UI
자동 재추천
3. 시스템 UX 플로우
3.1 캠페인 생성

입력:

항목	필수	설명
캠페인명	O	카드뉴스 제목
부제목	X	표지 부제
출력 규격	O	이미지 사이즈

출력 규격:

1080x1350 (기본)
1080x1080
1080x1920
3.2 템플릿 선택/업로드

사용자는:

기존 템플릿 선택
새 템플릿 업로드

중 하나를 수행한다.

3.3 동물 선택

동물 선택 = 카드뉴스 자동 포함이다.

별도의:

카드뉴스 포함 버튼

은 존재하지 않는다.

선택 규칙:

선택된 순서 = 카드뉴스 페이지 순서

예:

몽이
초코
하루

생성:

1 표지
2 몽이
3 초코
4 하루
5 마무리
3.4 표지 포함 설정

선택된 동물에 한해:

□ 표지 포함

옵션 제공.

규칙:

여러 마리 선택 가능
개수 제한 없음
대표동물 개념 없음

예:

선택 동물

몽이
초코
하루
달이

표지 포함:

몽이
하루

표지:

몽이 + 하루
3.5 표지 생성 규칙

시스템은:

+7 more

같은 문구를 자동 생성하지 않는다.

표지 레이아웃은 템플릿이 책임진다.

시스템 역할:

cover_animals 배열 전달

만 수행한다.

3.6 카드뉴스 구조

총 페이지:

N + 2

N = 선택 동물 수

구조:

페이지	유형
1	표지
2~N+1	동물 소개
N+2	마무리
4. 기능 요구사항 (FR)
FR-001 캠페인 생성
목적

관리자가 콘텐츠 제작 단위인 캠페인을 생성한다.

입력
필드	타입
title	string
subtitle	string
outputSize	enum
완료 조건
title 필수
저장 성공 시 draft 생성
FR-002 템플릿 업로드
목적

관리자가 카드뉴스 템플릿을 업로드한다.

업로드 방식

ZIP 단일 업로드

구조:

template.zip
 ├ cover.html
 ├ animal.html
 ├ ending.html
 ├ style.css
 └ assets/
완료 조건
ZIP 압축 해제 성공
필수 파일 존재
placeholder 검증 통과
FR-003 템플릿 라이브러리
목적

업로드한 템플릿 재사용

기능:

목록 조회
선택
이름 표시
썸네일 표시
FR-004 동물 검색

지원:

이름
보호소
지역
품종
태그
성별
나이
몸무게
임보 가능 여부
FR-005 동물 선택
규칙

선택 = 카드뉴스 포함

추가 버튼 없음.

완료 조건

선택 순서 저장.

FR-006 표지 포함 설정
목적

표지 노출 동물 지정

규칙
선택된 동물만 가능
다중 선택 가능
제한 없음
예외

0개일 경우 생성 불가.

메시지:

표지에 노출할 동물을 최소 1마리 선택해주세요.

FR-007 카드뉴스 생성
목적

동물 데이터를 주입하여 카드뉴스 생성

프로세스

template load
↓
placeholder inject
↓
Playwright render
↓
PNG export
FR-008 미리보기

기능:

전체 페이지 확인
좌우 이동
페이지별 수정
FR-009 인라인 수정

수정 가능:

제목
부제
이름 표시값
보호소명
CTA 문구
FR-010 다운로드

지원:

개별 PNG
전체 ZIP

파일명 규칙:

01_cover.png
02_animal_mong.png
03_animal_choco.png
99_ending.png

5. 템플릿 시스템
5.1 목적

관리자는 카드뉴스 디자인 템플릿을 직접 업로드하여 재사용할 수 있어야 한다.

시스템은 디자인을 생성하지 않는다.

역할:

템플릿 업로드
↓
placeholder 검증
↓
데이터 주입
↓
PNG 렌더링
5.2 템플릿 정책

템플릿은:

재사용 가능한 자산(asset)

이다.

사용자는:

최초 업로드
저장
이후 캠페인에서 반복 사용

가능해야 한다.

시스템 기본 템플릿을 여러 개 제공하는 방식은 MVP 범위가 아니다.

5.3 템플릿 업로드 방식

업로드 방식:

ZIP 단일 업로드

구조:

template.zip
 ├ cover.html
 ├ animal.html
 ├ ending.html
 ├ style.css
 └ assets/
파일 설명
파일	설명
cover.html	표지 템플릿
animal.html	개별 동물 카드
ending.html	마지막 페이지
style.css	공통 스타일
assets	이미지/font 등 정적 리소스
5.4 템플릿 라이브러리

템플릿 업로드 후:

템플릿 라이브러리

에 저장된다.

이후:

캠페인 생성
↓
템플릿 선택
↓
기존 업로드 템플릿 목록 노출
표시 항목
항목	설명
썸네일	샘플 미리보기
템플릿명	사용자 지정 이름
생성일	업로드 시점
5.5 템플릿 업로드 플로우
새 템플릿 업로드 클릭
↓
템플릿명 입력
↓
ZIP 업로드
↓
압축 해제
↓
파일 유효성 검사
↓
placeholder 검증
↓
샘플 데이터 렌더링
↓
저장
5.6 Placeholder 규칙

문법:

{{variable_name}}

예:

{{animal_name}}
5.7 Placeholder 명세
공통
변수	설명
campaign_title	캠페인 제목
campaign_subtitle	부제
표지 (cover.html)
변수	설명
cover_animals	표지 포함 동물 배열

예:

[
  {
    "name":"몽이",
    "image_url":"..."
  }
]

주의:

시스템은:

+7 more

같은 문구를 자동 생성하지 않는다.

레이아웃 책임:

템플릿

동물 소개 (animal.html)
변수	설명
animal_name	이름
image_url	대표 이미지
notice_no	공고번호
age	나이
gender	성별
weight	몸무게
region	지역
foster_available	임보 여부
shelter_name	보호센터명
마지막 페이지 (ending.html)
변수	설명
shelter_name	보호소
cta_text	CTA 문구
5.8 템플릿 검증 규칙

업로드 시 검사:

필수 파일

필수:

cover.html
animal.html
ending.html
style.css

없으면 실패.

메시지:

필수 템플릿 파일이 누락되었습니다.

placeholder 검증

필수 변수 누락 시 실패.

예:

animal_name 누락

메시지:

animal_name placeholder가 존재하지 않습니다.

5.9 템플릿 썸네일 생성

업로드 완료 시:

샘플 데이터로 렌더링 후 썸네일 생성.

용도:

템플릿 라이브러리 카드 표시
6. 데이터 자동 매핑
6.1 목적

동물 데이터를 template placeholder에 자동 주입한다.

6.2 매핑 규칙
DB 필드	Placeholder
animal.name	animal_name
animal.notice_no	notice_no
animal.age	age
animal.gender	gender
animal.weight	weight
animal.region	region
animal.image_url	image_url
animal.foster_available	foster_available
animal.shelter_name	shelter_name
6.3 이미지 처리 규칙

규칙:

원본 비율 유지
중앙 기준 crop
distortion 금지
6.4 선택 순서 규칙

선택 순서:

페이지 순서

예:

몽이
초코
하루

생성:

01 cover
02 몽이
03 초코
04 하루
05 ending
7. DB 설계
7.1 campaign
컬럼	타입
id	bigint pk
title	varchar
subtitle	varchar
template_id	bigint
output_width	int
output_height	int
status	enum
created_at	datetime
created_by	bigint

status:

draft
generated
failed
published

published는 Phase2 대비용.

7.2 template
컬럼	타입
id	bigint pk
name	varchar
zip_url	text
preview_url	text
created_at	datetime
created_by	bigint
7.3 campaign_animal

목적:

콘텐츠 생성 이력 저장

현재는 UI 미노출.

Phase2 중복 방지 기반.

컬럼	타입
campaign_id	bigint
animal_id	bigint
page_order	int
is_cover	boolean
created_at	datetime
7.4 template_asset
컬럼	타입
id	bigint
template_id	bigint
asset_url	text
8. API 설계
8.1 캠페인
Method	Endpoint
POST	/api/campaigns
GET	/api/campaigns
GET	/api/campaigns/:id
PATCH	/api/campaigns/:id
DELETE	/api/campaigns/:id
8.2 템플릿
Method	Endpoint
POST	/api/templates
GET	/api/templates
GET	/api/templates/:id
DELETE	/api/templates/:id
8.3 동물
Method	Endpoint
GET	/api/animals
GET	/api/animals/search

필터:

name
shelter
region
breed
gender
age
weight
tag
foster
8.4 카드뉴스 생성
Method	Endpoint
POST	/api/campaigns/:id/generate

응답:

{
  "success": true,
  "files": [
    {
      "page":1,
      "url":"..."
    }
  ]
}
8.5 다운로드
Method	Endpoint
GET	/download/page/:pageNo
GET	/download/zip

9. 렌더링 엔진 설계
9.1 목적

업로드된 HTML/CSS 템플릿에 동물 데이터를 주입하여 카드뉴스 PNG를 생성한다.

시스템은:

텍스트 기반 HTML 렌더링 엔진

이다.

이미지 생성 AI를 사용하지 않는다.

9.2 렌더링 플로우
캠페인 생성
↓
템플릿 선택
↓
동물 선택
↓
placeholder inject
↓
HTML render
↓
Playwright/Puppeteer screenshot
↓
PNG 생성
↓
미리보기
↓
다운로드
9.3 렌더링 기술

권장:

Playwright

대안:

Puppeteer

선정 이유:

HTML/CSS fidelity 높음
screenshot 안정성
font rendering 우수
retina 대응
9.4 렌더링 규칙
출력 해상도

기본:

1080x1350

지원:

1080x1080
1080x1920
고해상도 처리

렌더링:

deviceScaleFactor = 2

기본 적용

목적:

Retina 품질 확보

웹폰트

권장:

Pretendard
Noto Sans KR

CDN 또는 self-host 가능.

이미지 처리

규칙:

object-fit: cover
object-position: center

원칙:

비율 유지
찌그러짐 금지
중앙 기준 crop
9.5 렌더링 순서

시스템 순서:

1 cover
2 animal page
3 animal page
4 animal page
...
N ending
9.6 파일 생성 규칙

표지:

01_cover.png

동물:

02_animal_몽이.png
03_animal_초코.png

마무리:

99_ending.png
9.7 ZIP 생성 규칙

렌더링 완료 후:

campaign.zip

자동 생성

구조:

campaign.zip
 ├ 01_cover.png
 ├ 02_animal_몽이.png
 ├ 03_animal_초코.png
 └ 99_ending.png
9.8 렌더링 실패 처리

실패 시:

campaign.status

failed

오류 로그 저장.

10. 화면 요구사항
10.1 캠페인 생성 화면

구성:

캠페인명
부제목
템플릿 선택/업로드
출력 규격
다음 버튼

규칙:

캠페인명 필수
템플릿 필수
10.2 템플릿 선택 화면

구성:

템플릿 리스트
새 템플릿 업로드

카드 표시:

썸네일
템플릿명
생성일
10.3 동물 선택 화면

레이아웃:

좌측: 검색/필터
우측: 동물 카드
동물 카드

표시:

사진
이름
품종
나이
지역
태그

선택 규칙:

선택 = 카드뉴스 포함
표지 포함

추가 옵션:

□ 표지 포함
상단 상태바

예:

12마리 선택됨
총 14페이지 생성 예정
표지 포함 3마리
10.4 미리보기 화면

지원:

전체 페이지 미리보기
좌우 이동
개별 수정

수정 가능:

제목
부제
동물 이름
보호소명
CTA 문구
10.5 다운로드 화면

버튼:

개별 PNG 다운로드
전체 ZIP 다운로드
재생성
11. 예외 처리
11.1 표지 포함 동물 없음

조건:

cover count = 0

행동:

생성 차단

메시지:

표지에 노출할 동물을 최소 1마리 선택해주세요.

11.2 템플릿 누락

조건:

cover.html 없음

메시지:

필수 템플릿 파일이 누락되었습니다.

11.3 placeholder 누락

예:

animal_name 없음

메시지:

필수 placeholder가 존재하지 않습니다.

11.4 이미지 누락

규칙:

기본 placeholder 이미지 사용

또는:

이미지 없음 배지

노출.

11.5 렌더링 실패

상태:

failed

로그 기록.

재시도 가능.

12. 비기능 요구사항
12.1 성능

목표:

1장당 1~3초
12.2 대량 렌더링

권장:

worker queue

적용.

12.3 가상 스크롤

300마리 이상 대응:

virtual scroll
12.4 로깅

기록:

campaign_id
render_time
error_log
template_id
12.5 캐싱

동물 이미지:

cache

활용.

13. 개발 순서
Phase 1
1주차
DB
API
Campaign CRUD
Template CRUD
2주차
템플릿 업로드
ZIP 검증
placeholder 검사
3주차
동물 검색
선택
필터
표지 포함
4주차
Playwright 렌더링
PNG 생성
ZIP 생성
5주차
미리보기
인라인 수정
다운로드
6주차
QA
버그 수정
실데이터 테스트
14. Phase 2 로드맵

향후 확장 기능

콘텐츠 이력 기반 중복 방지

예:

최근 제작됨
7일 내 제작
총 3회 제작
SNS 자동 발행

지원:

Instagram
Threads
Kakao
AI 카피 생성

예:

짧은 다리지만 누구보다 큰 사랑을 줄 아이
AI 템플릿 생성

레퍼런스 업로드 기반.

성과 대시보드
조회수
다운로드
입양 연결
END OF DOCUMENT