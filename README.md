# 🧑‍💻 신지호 포트폴리오

[![deploy](https://github.com/jihosheesh/jihosheesh.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/jihosheesh/jihosheesh.github.io/actions/workflows/deploy.yml)

> AX 엔지니어 신지호의 프로젝트와 경력을 코드 에디터처럼 둘러보는 포트폴리오 사이트입니다.


## 🌟 Highlights

- 프로젝트 11개를 요약부터 보고, 궁금한 항목만 펼쳐서 읽을 수 있습니다.
- 파일 탐색기, 탭, 검색, 터미널로 이동합니다. 터미널에 `open skope`를 입력하면 온톨로지 기반 에이전트 맵이 열립니다.
- 이력서를 사이트에서 바로 보고 PDF로 저장할 수 있습니다.
- PC, 태블릿, 휴대폰 화면에 맞춰 보입니다.


## ℹ️ Overview

SKALA 최종 프로젝트인 온톨로지 기반 에이전트 맵, 직접 운영하는 투자 브리핑 서비스 브리픽을 비롯한 프로젝트를 정리한 사이트입니다. 프로젝트마다 어떤 과제였는지, 어떤 문제를 어떻게 해결했는지 순서로 볼 수 있습니다. 서버 없이 정적 파일로 빌드해 GitHub Pages에 배포합니다.

### ✍️ Authors

신지호 ([@jihosheesh](https://github.com/jihosheesh))

### 🧱 Built With

React 18, Vite 6, CSS, GitHub Actions, GitHub Pages

### 🗂️ Project Structure

| 경로 | 내용 |
| --- | --- |
| `src/data.js` | 소개, 기술 스택, 경력, 프로젝트 순서, 브리픽 |
| `src/skope.js` 등 | 프로젝트별 상세 내용 |
| `src/editor/` | 코드 에디터 화면 |
| `src/shared/` | 프로젝트 상세 화면, 이력서, 아이콘 |
| `resume/` | 이력서 원본 HTML |


## 🚀 Usage

https://jihosheesh.github.io 에서 볼 수 있습니다. 주소 뒤에 프로젝트 이름을 붙이면 바로 열립니다.

```text
https://jihosheesh.github.io/#skope
https://jihosheesh.github.io/#briefpick
```

![프로필과 기술 스택이 보이는 포트폴리오 첫 화면](docs/home.webp)


## ⬇️ Installation

Node.js 22가 필요합니다.

```bash
git clone https://github.com/jihosheesh/jihosheesh.github.io.git
cd jihosheesh.github.io
npm ci
npm run dev
```


## 🛠️ Development

`main`에 올리면 [deploy.yml](.github/workflows/deploy.yml)이 빌드해서 배포합니다. 빌드 결과는 아래 명령으로 미리 볼 수 있습니다.

```bash
npm run build
npm run preview
```


## 💭 Feedback and Contributing

오류나 제안은 [Issues](https://github.com/jihosheesh/jihosheesh.github.io/issues)에 남겨 주세요.


## 📖 Further reading

- [브리픽](https://briefpick.app)
- [ShortCut 저장소](https://github.com/jihosheesh/shortcut)
- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard), [Galmuri](https://github.com/quiple/galmuri), [VT323](https://fonts.google.com/specimen/VT323) (OFL)
- 아이콘: [Lucide](https://lucide.dev) (ISC), [Simple Icons](https://simpleicons.org) (CC0)
