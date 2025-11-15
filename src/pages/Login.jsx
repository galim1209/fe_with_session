import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

// 로그인 컴포넌트
function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 로그인 제출 처리
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // API 호출
      const response = await axios.post('/api/user/login', {
        email: formData.email,
        password: formData.password
      });
      
      console.log('로그인 성공:', response.data);
      
      alert('로그인 성공!');
      navigate('/');
    } catch (error) {
      console.error('로그인 실패:', error);
      if (error.response) {
        alert(`로그인 실패: ${error.response.data?.message || error.response.statusText}`);
      } else if (error.request) {
        alert('서버에 연결할 수 없습니다. 다시 시도해주세요.');
      } else {
        alert('로그인 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-form-wrapper">
        <h1 className="signup-title">로그인</h1>
        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">이메일</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="이메일을 입력하세요"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">패스워드</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="패스워드를 입력하세요"
            />
          </div>
          
          <div className="form-button-group">
            <button type="submit" className="btn btn-submit">
              로그인
            </button>
            <button 
              type="button" 
              className="btn btn-cancel"
              onClick={() => navigate('/')}
            >
              취소
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login

