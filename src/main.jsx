// react 패키지로부터 StrictMode를 가져오기
import { StrictMode } from 'react'
// react-dom 패키지로부터 createRoot라는 함수를 가져오기
import { createRoot } from 'react-dom/client'

// react-router-dom 패키지로부터 BrowserRouter를 가져오기
import { BrowserRouter } from 'react-router-dom'

// index.css 파일을 가져오기
import './index.css'
// App.jsx 파일을 가져오기
import App from './App.jsx' // App 컴포넌트를 가져오기

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
