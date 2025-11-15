import { useState, useEffect } from 'react'
import {Routes, Route, useNavigate} from 'react-router-dom'
import axios from 'axios'

import './App.css'
// pages 폴더에서 컴포넌트들을 가져오기
import Signup from './pages/Signup.jsx'
import Login from './pages/Login.jsx'

// Home 컴포넌트 정의
function Home() {
  const navigate = useNavigate();
  const [nickName, setNickName] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // 세션 정보 복구
  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await axios.get('/api/user/session');
        if (response.data && response.data.nick_name) {
          setNickName(response.data.nick_name);
        }
      } catch (error) {
        // 세션이 없거나 만료된 경우
        console.log('세션 없음 또는 만료됨');
        setNickName(null);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkSession();
  }, []);
  
  // 로그아웃 처리
  const handleLogout = async () => {
    try {
      await axios.post('/api/user/logout');
    } catch (error) {
      console.error('로그아웃 실패:', error);
    } finally {
      setNickName(null);
      navigate('/');
    }
  };
  
  if (isLoading) {
    return (
      <div className="home-container">
        <div className="welcome-content">
          <p className="welcome-description">로딩 중...</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="home-container">
      <div className="welcome-content">
        <h1 className="welcome-title">환영합니다!</h1>
        {nickName ? (
          <>
            <p className="welcome-description">
              {nickName} 환영합니다!
            </p>
            <div className="button-group">
              <button 
                className="btn btn-logout"
                onClick={handleLogout}
              >
                로그아웃
              </button>
              <button 
                className="btn btn-signup"
                onClick={() => navigate('/signup')}
              >
                회원가입
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="welcome-description">
              서비스를 이용하시려면 로그인 또는 회원가입을 해주세요.
            </p>
            <div className="button-group">
              <button 
                className="btn btn-login"
                onClick={() => navigate('/login')}
              >
                로그인
              </button>
              <button 
                className="btn btn-signup"
                onClick={() => navigate('/signup')}
              >
                회원가입
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function App() {
  // state(상태)를 정의하고 초기화 한다. (초기값 = 0)
  // const [count, setCount] = useState(0); // count라는 상태를 정의하고 초기값, setCount는 count를 업데이트하는 함수이다.

  // 상태 정의하기
  // const [상태명, 상태를 변경하는 함수명] = useState(초기값);
  
  //  상태(state)의 특징 
  // 상태값이 변경되며 페이지의 해당 컴포넌트가 다시 렌더링된다.
  
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </div>
  )
}
// App 컴포넌트를 내보내기
export default App
