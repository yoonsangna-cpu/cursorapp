---
title: "고급 기능"
order: 4
description: "커맨드 팔레트, 단축키, 설정 등 고급 기능을 배웁니다."
---

# 고급 기능

## 커맨드 팔레트

커맨드 팔레트는 커서의 모든 기능에 빠르게 접근할 수 있는 방법입니다.

### 열기
- **단축키**: `Cmd/Ctrl + Shift + P`
- **메뉴**: View > Command Palette

### 유용한 커맨드

- `> Cursor: Chat` - AI 채팅 열기
- `> Cursor: Settings` - 설정 열기
- `> Cursor: Toggle Tab Autocomplete` - 자동 완성 토글
- `> File: New File` - 새 파일 생성
- `> Git: Commit` - Git 커밋

## 주요 단축키

### AI 기능
- `Cmd/Ctrl + L` - 채팅 열기
- `Cmd/Ctrl + K` - 인라인 편집
- `Cmd/Ctrl + Shift + L` - 코드 생성
- `Tab` - 자동 완성 수락
- `Esc` - 자동 완성 취소

### 편집
- `Cmd/Ctrl + /` - 주석 토글
- `Alt + Shift + F` - 코드 포맷팅
- `Cmd/Ctrl + D` - 다음 일치 항목 선택
- `Cmd/Ctrl + Shift + K` - 줄 삭제

### 네비게이션
- `Cmd/Ctrl + P` - 파일 빠른 열기
- `Cmd/Ctrl + Shift + F` - 전체 검색
- `Cmd/Ctrl + B` - 사이드바 토글
- `Cmd/Ctrl + \` - 분할 편집기

## 설정 커스터마이징

### 설정 열기
- **단축키**: `Cmd/Ctrl + ,`
- **메뉴**: Cursor > Settings

### 주요 설정 항목

#### AI 설정
- **Model**: 사용할 AI 모델 선택
- **Tab Autocomplete**: 자동 완성 활성화/비활성화
- **Inline Edit**: 인라인 편집 활성화/비활성화

#### 편집기 설정
- **Font Size**: 폰트 크기
- **Tab Size**: 탭 크기
- **Word Wrap**: 자동 줄바꿈

#### 테마 설정
- **Color Theme**: 색상 테마 선택
- **Icon Theme**: 아이콘 테마 선택

## 워크스페이스 설정

프로젝트별로 다른 설정을 적용할 수 있습니다.

### `.cursor` 폴더
프로젝트 루트에 `.cursor` 폴더를 만들어 프로젝트별 설정을 저장할 수 있습니다.

### 예시 설정 파일
```json
{
  "model": "gpt-4",
  "tabAutocomplete": true,
  "inlineEdit": true
}
```

## 확장 프로그램

커서는 VS Code 확장 프로그램과 호환됩니다.

### 확장 프로그램 설치
1. 왼쪽 사이드바에서 확장 프로그램 아이콘 클릭
2. 검색창에 원하는 확장 프로그램 이름 입력
3. Install 버튼 클릭

### 추천 확장 프로그램
- **Prettier**: 코드 포맷터
- **ESLint**: 코드 린터
- **GitLens**: Git 기능 강화
- **Thunder Client**: API 테스트

## 멀티 커서 편집

여러 위치를 동시에 편집할 수 있습니다.

### 사용 방법
1. `Cmd/Ctrl + D` - 다음 일치 항목에 커서 추가
2. `Alt + Click` - 클릭한 위치에 커서 추가
3. `Cmd/Ctrl + Shift + L` - 모든 일치 항목에 커서 추가

## 다음 단계

커서를 더 효율적으로 사용하는 팁과 트릭을 배워보겠습니다.
