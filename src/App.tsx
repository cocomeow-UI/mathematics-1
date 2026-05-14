import { useState } from 'react';
import './App.css';

function App() {
  // 체크리스트 상태를 관리하는 배열
  // 각 항목의 완료 여부를 boolean 값으로 저장합니다.
  const [checklist, setChecklist] = useState([
    { id: 1, text: 'React 컴포넌트가 무엇인지 이해했다', checked: false },
    { id: 2, text: 'npm run dev로 로컬 환경에서 실행해봤다', checked: false },
    { id: 3, text: '내 코드를 GitHub 저장소에 push해봤다', checked: false },
    { id: 4, text: 'Vercel을 연결하여 웹에 배포하는 과정을 이해했다', checked: false },
  ]);

  // 체크박스 클릭 시 상태를 토글하는 함수
  const toggleCheck = (id: number) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  // 학습 시작 버튼 스크롤 이동 함수
  const scrollToLearn = () => {
    const section = document.getElementById('learn-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-container">
      {/* 1. 메인 화면 (Hero Section) */}
      <header className="hero-section">
        <h1 className="hero-title">교육대학원생을 위한<br/>웹 앱 개발 입문</h1>
        <p className="hero-subtitle">
          코딩을 처음 접하는 분들도 쉽게 이해할 수 있는<br/>
          웹 개발 기초와 배포 프로세스 가이드입니다.
        </p>
        <button className="start-button" onClick={scrollToLearn}>
          학습 시작하기
        </button>
      </header>

      <main>
        {/* 2. 학습 섹션 (기본 개념) */}
        <section id="learn-section" className="content-section bg-light">
          <h2 className="section-title">기본 개념 알아보기</h2>
          <div className="card-grid">
            <div className="card">
              <h3>🌐 웹 앱이란?</h3>
              <p>설치가 필요 없이 인터넷 브라우저(크롬, 사파리 등)만 있으면 언제 어디서든 접속해서 사용할 수 있는 프로그램입니다.</p>
            </div>
            <div className="card">
              <h3>🎨 프론트엔드와 백엔드</h3>
              <p><strong>프론트엔드</strong>는 사용자가 직접 보고 누르는 화면(버튼, 글씨, 그림)을 만들고, <strong>백엔드</strong>는 보이지 않는 곳에서 데이터를 저장하고 처리합니다.</p>
            </div>
            <div className="card">
              <h3>⚛️ React의 역할</h3>
              <p>화면을 구성하는 조각(컴포넌트)을 만들어서 레고 블록처럼 조립해 웹 앱을 쉽고 빠르게 만들 수 있게 도와주는 도구입니다.</p>
            </div>
            <div className="card">
              <h3>📘 TypeScript를 쓰는 이유</h3>
              <p>JavaScript에 '타입(자료의 종류)'을 지정해 주어, 코드를 작성할 때 실수를 미리 방지하고 더 안전하게 개발할 수 있게 해줍니다.</p>
            </div>
            <div className="card">
              <h3>🐙 GitHub에 코드를 올리는 이유</h3>
              <p>작업한 코드를 안전하게 백업하고, 과거의 기록을 남기며, 다른 사람들과 협업하거나 배포(Vercel 등)를 하기 위한 저장소 역할을 합니다.</p>
            </div>
            <div className="card">
              <h3>🚀 Vercel로 배포하는 흐름</h3>
              <p>내 컴퓨터에만 있던 웹 앱을 전 세계 누구나 접속할 수 있도록 인터넷에 올려주는 서비스입니다. GitHub과 연결하면 코드를 수정할 때마다 자동으로 반영됩니다.</p>
            </div>
          </div>
        </section>

        {/* 3. 개발 흐름 안내 섹션 (단계별 가이드) */}
        <section className="content-section">
          <h2 className="section-title">개발부터 배포까지의 흐름</h2>
          <div className="step-container">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>프로젝트 만들기</h3>
                <p>Vite를 사용하여 기본 뼈대가 되는 React 프로젝트를 생성합니다.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>컴포넌트 작성하기</h3>
                <p>App.tsx 파일에서 화면에 보여줄 내용(HTML, CSS, JavaScript)을 작성합니다.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>로컬에서 실행하기</h3>
                <p><code>npm run dev</code> 명령어로 내 컴퓨터에서 웹 앱이 잘 작동하는지 확인합니다.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>GitHub에 push하기</h3>
                <p>완성된 코드를 GitHub 저장소에 업로드(push)합니다.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Vercel에 연결해서 배포하기</h3>
                <p>Vercel 사이트에서 내 GitHub 저장소를 선택하면 클릭 몇 번으로 배포가 완료됩니다!</p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 체크리스트 섹션 */}
        <section className="content-section bg-light">
          <h2 className="section-title">학습 체크리스트</h2>
          <p className="section-description">오늘 배운 내용을 스스로 점검해보세요!</p>
          <div className="checklist-container">
            {checklist.map((item) => (
              <label 
                key={item.id} 
                className={`checklist-item ${item.checked ? 'checked' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={item.checked}
                  onChange={() => toggleCheck(item.id)}
                />
                <span className="checklist-text">{item.text}</span>
              </label>
            ))}
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>교육대학원생을 위한 웹 앱 개발 기초 안내 - Created with React & Vite</p>
      </footer>
    </div>
  );
}

export default App;
