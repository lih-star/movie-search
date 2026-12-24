# 🎬영화 검색 사이트

TMDB API로 인기 영화와 검색 결과를 보여주는 사이트입니다.

**배포 링크**: https://movie-site-ashy-eta.vercel.app/

![메인 화면](./main.png)

---

## 주요 기능

- 인기 영화 목록과 검색기능 (무한 스크롤)
- 영화 상세 정보, 출연진, 트레일러
- 로그인 없는 즐겨찾기 (localStorage)
- 로딩 스켈레톤, 404 페이지

---

## 기술스택

- **React 19 / TypeScript / Vite / React Router**
- **CSS Module**
- **zod**
- **Vercel**

---

## 프로젝트 구조

```
/
 src/
├── api          # TMDB API 요청
├── assets       # 로고 등 정적 파일
├── components   # 재사용 컴포넌트 (카드, 검색창, 푸터 등)
├── hooks        # 즐겨찾기, 무한 스크롤 커스텀 훅
├── pages        # 라우트별 페이지
├── types        # zod 스키마와 타입
└── main.tsx     # 라우터 설정
```

---

## 실행방법

```
# 패키지 설치
npm install

# .env.example 참고하여 .env 작성

# 개발 서버 실행(localhost:5173)
npm run dev
```