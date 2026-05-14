# 교육대학원생을 위한 웹 앱 개발 입문 🚀

웹 앱 개발의 기본 개념부터 배포까지, 초보자도 쉽게 따라하며 배울 수 있도록 구성된 교육용 웹 애플리케이션 프로젝트입니다.

## ✨ 프로젝트 주요 특징

- **React + TypeScript + Vite**: 현대적이고 빠른 프론트엔드 개발 환경 사용
- **교육용 콘텐츠 제공**: 프론트엔드/백엔드 개념, React, TypeScript의 역할 설명
- **단계별 가이드**: 로컬 개발부터 GitHub, Vercel 배포까지의 흐름 안내
- **체크리스트 기능**: 학습 진행 상황을 스스로 점검할 수 있는 인터랙티브 체크리스트 제공
- **반응형 디자인**: 모바일과 데스크톱 환경 모두에 최적화된 화면 구성

---

## 💻 로컬에서 실행하는 방법

1. **프로젝트 클론 및 이동**
   ```bash
   git clone <자신의_GitHub_Repository_주소>
   cd <프로젝트_폴더명>
   ```

2. **패키지 설치**
   ```bash
   npm install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   ```
   실행 후 브라우저에서 `http://localhost:5173` (또는 터미널에 표시된 주소)로 접속하여 확인합니다.

---

## 🌐 GitHub에 코드를 올리고 Vercel로 배포하기

이 프로젝트는 별도의 설정 없이 GitHub에 코드를 올리기만 하면 Vercel을 통해 정적 웹사이트로 배포할 수 있도록 구성되어 있습니다. (`npm run build`가 정상 작동합니다)

### 1단계: GitHub에 코드 올리기 (Push)
1. GitHub에서 새로운 Repository를 생성합니다.
2. 터미널에서 다음 명령어를 순서대로 실행합니다:
   ```bash
   git init
   git add .
   git commit -m "첫 번째 웹 앱 커밋"
   git branch -M main
   git remote add origin <자신의_GitHub_Repository_주소>
   git push -u origin main
   ```

### 2단계: Vercel에 배포하기
1. [Vercel](https://vercel.com/)에 접속하여 GitHub 계정으로 로그인합니다.
2. 대시보드에서 **Add New** > **Project**를 클릭합니다.
3. 방금 코드를 올린 GitHub Repository를 찾아 **Import** 버튼을 클릭합니다.
4. **Framework Preset**이 `Vite`로 자동 설정되어 있는지 확인합니다.
5. **Deploy** 버튼을 클릭하면 Vercel이 자동으로 코드를 빌드(`npm run build`)하고 배포를 진행합니다.
6. 배포가 완료되면 제공된 URL을 통해 완성된 웹 앱을 확인할 수 있습니다! 🎉

---

## 🛠 사용된 기술
- React
- TypeScript
- Vite
- CSS3 (Vanilla)
