<<<<<<< HEAD
# 🍪 한입 크기로 잘라먹는 타입스크립트 실습 레포지토리

이 레포지토리는 **인프런 강의 [한입 크기로 잘라먹는 타입스크립트](https://www.inflearn.com/course/%ED%95%9C%EC%9E%85-%ED%81%AC%EA%B8%B0-%ED%83%80%EC%9E%85%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8/dashboard)** 를 수강하며 **섹션 1** 실습 내용을 정리한 저장소입니다.
타입스크립트의 기초 개념과 환경 설정을 직접 실습하며 학습한 과정을 기록합니다.
=======
# 한 입 크기로 잘라먹는 TypeScript 학습 저장소

## 📘 개요

이 레포지토리는 **Inflearn – 한 입 크기로 잘라먹는 타입스크립트** 강의를 수강하며 학습한 내용과 실습 코드를 정리하기 위한 공간입니다.
현재 **섹션 1 ~ 섹션 2까지 수강 완료**했으며, 진행하면서 실습 파일과 정리 내용을 지속적으로 업데이트할 예정입니다.
>>>>>>> 1a6ee9dd88adda4fae047c6d8054a3aa0687f2d7

---

## 🎯 학습 목표

<<<<<<< HEAD
* 타입스크립트의 필요성과 등장 배경 이해
* 기본 환경 설정 (`ts-node`, `tsconfig.json`)
* 간단한 예제 코드로 타입스크립트 동작 방식 익히기
* 실습 중심으로 개념 정리 및 복습 자료화

---

## 📚 학습 범위 – 섹션 1

* 타입스크립트란 무엇인가
* 자바스크립트의 한계와 타입 시스템의 필요성
* 개발 환경 구축 및 실행 테스트
* `Hello TypeScript` 실습
* `tsconfig.json` 주요 옵션 이해

---

## 🗂 폴더 구조

```bash
/ (root)
├── section-1/               # 섹션 1 실습 코드
│   ├── hello-ts/            # "Hello TypeScript" 예제
│   ├── env-setup/           # 개발 환경 설정 실습
│   └── notes.md             # 개념 및 학습 정리 노트
└── README.md
=======
* TypeScript가 등장한 배경과 필요성 이해
* 기본 타입, 리터럴 타입, 배열/튜플, 객체, 타입 별칭 등 기초 문법 정리
* any, unknown, void, never 등 타입의 의미와 활용 이해
* 타입 시스템을 집합 관점으로 이해하고 타입 호환성 개념 학습
* 코드 실습을 통해 TypeScript의 타입 안정성과 가독성 체감
* 이후 함수 타입·인터페이스·클래스·제네릭 등 심화 문법까지 확장 예정

---

## 🚀 진행 현황

### ✔️ 완료

* **섹션 1 — 타입스크립트 개론**
* **섹션 2 — 타입스크립트 기본**

### ⏳ 진행 예정

* 섹션 3: 타입 이해하기(타입 호환, 추론, 단언, 좁히기 등)
* 섹션 4~6: 함수 타입, 인터페이스, 클래스
* 섹션 7~9: 제네릭, 타입 조작
* 섹션 10: 유틸리티 타입
* 섹션 11: React + TS 실습 프로젝트

---

## 📁 폴더 구조 예시

```
/
├── README.md
├── section1/
│   ├── ...
│   └── src/
│        └── index.ts
├── section2/
│   ├── ...
│   └── src/
│        ├── chapter1.ts
│        ├── chapter2.ts
│        └── ...
├── section3/   ← 수강 후 생성 예정
└── ...
>>>>>>> 1a6ee9dd88adda4fae047c6d8054a3aa0687f2d7
```

---

<<<<<<< HEAD
## 🚀 실행 방법

1. Node.js (버전 16 이상) 설치
2. 프로젝트 클론

   ```bash
   git clone https://github.com/your-username/typescript-practice.git
   cd typescript-practice/section-1
   ```
3. 의존성 설치

   ```bash
   npm install
   ```
4. 예제 실행

   ```bash
   npx ts-node hello-ts/index.ts
   ```
5. 또는 `tsc` 명령으로 컴파일 후 실행

   ```bash
   npx tsc
   node dist/hello-ts/index.js
   ```

---

## 📝 주요 학습 포인트

* 타입스크립트가 자바스크립트의 불안정성을 보완하는 이유
* 정적 타입 시스템의 장점과 컴파일 단계 검증
* 타입 선언의 기본 형태 (`string`, `number`, `boolean` 등)
* 타입스크립트 실행 환경 구성 실습 경험

---

## 🔭 향후 계획

| 섹션 | 주제          | 예정 내용               |
| -- | ----------- | ------------------- |
| 2  | 기본 타입       | 배열, 객체, 튜플 등 다루기    |
| 3  | 함수 타입       | 매개변수 및 반환 타입 정의     |
| 4  | 인터페이스 & 클래스 | 객체 지향 프로그래밍 적용      |
| 5+ | 고급 타입       | 제네릭, 유틸리티 타입, 타입 추론 |

---

## 💬 참고

* 강의 링크: [한입 크기로 잘라먹는 타입스크립트](https://www.inflearn.com/course/%ED%95%9C%EC%9E%85-%ED%81%AC%EA%B8%B0-%ED%83%80%EC%9E%85%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8/dashboard)
* Node.js 공식 사이트: [https://nodejs.org](https://nodejs.org)
* TypeScript 공식 문서: [https://www.typescriptlang.org/](https://www.typescriptlang.org/)

---

## 📌 작성자 메모

* 현재 섹션 1 완료 ✅
* 향후 섹션별로 실습 코드와 노트를 추가 업데이트 예정입니다.
* 학습용 개인 저장소로, 피드백이나 제안은 언제든 환영합니다.


자세한 내용 정리는 아래 블로그에 정리해두었습니다.
https://na-ong-iee.tistory.com/
=======
## 🛠 사용 방법

```bash
# 레포지토리 클론
git clone https://github.com/your-username/your-repo.git

# 원하는 섹션 폴더 이동 후 학습 코드 실행
cd section1
```

1. 강의 수강 시 작성한 코드를 섹션별 폴더에 정리
2. 수정·실험한 내용은 커밋 후 푸시

---

## 📝 앞으로의 계획

* 섹션별 실습 코드 정리 및 리팩토링
* 학습 내용 블로그/Notion 정리
* React + TypeScript 기반의 작은 프로젝트 제작
* 학습 진척도에 따라 GitHub 프로젝트 보드로 정리

---

## 💡 참고 및 팁

* 단순히 따라 쓰기보다 “왜 이렇게 동작하는가?”를 계속 생각하며 학습
* 강의 Q&A/커뮤니티를 활용해 오류 해결
* 타입 모델링 연습을 꾸준히 진행하면 이해가 빠르게 올라감
>>>>>>> 1a6ee9dd88adda4fae047c6d8054a3aa0687f2d7
