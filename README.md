# 커서 사용법 전자책

커서(Cursor) AI 코드 에디터 사용법을 배우는 전자책 형태의 웹 애플리케이션입니다.

## 기능

- 📚 Markdown 기반 챕터 시스템
- 🔍 실시간 검색 기능
- 🔖 북마크 기능
- 📊 읽기 진행도 추적
- 📱 반응형 디자인 (모바일/태블릿/데스크톱)
- 🌙 다크 모드 지원

## 기술 스택

- **프레임워크**: Next.js 14 (App Router)
- **언어**: TypeScript
- **스타일링**: Tailwind CSS
- **Markdown 처리**: remark, remark-html, gray-matter
- **검색**: Fuse.js
- **상태 관리**: React Hooks + localStorage

## 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
npm start
```

## 프로젝트 구조

```
cursor-ebook/
├── app/                 # Next.js App Router
│   ├── book/           # 챕터 페이지
│   └── page.tsx        # 홈 페이지
├── components/         # React 컴포넌트
├── content/            # Markdown 컨텐츠
│   └── chapters/      # 챕터 파일들
├── lib/                # 유틸리티 함수
└── public/             # 정적 파일
```

## 배포

### Vercel 배포

1. GitHub에 코드 푸시
2. [Vercel](https://vercel.com)에 로그인
3. "Add New Project" 클릭
4. GitHub 저장소 선택
5. 자동으로 Next.js 감지 및 배포

자세한 내용은 [Vercel 배포 가이드](https://vercel.com/docs)를 참고하세요.

## 라이선스

MIT
