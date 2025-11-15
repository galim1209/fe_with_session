import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

// 회원가입 컴포넌트
function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    nick_name: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 회원가입 제출 처리
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 패스워드 일치 확인
    if (formData.password !== formData.confirmPassword) {
      alert('패스워드가 일치하지 않습니다.');
      return;
    }
    
    try {
      // API 호출
      const response = await axios.post('/api/user/signup', {
        email: formData.email,
        password: formData.password,
        nick_name: formData.nick_name
      });
      
      console.log('회원가입 성공:', response.data);

      // 숙제 : 회원가입 성공시 회원 가입 성공 페이지로 이동하게 하기, 실패하면 alert말고 실패 메시지를 하단에 표시하기
      // 숙제 2 : gnb로 만들기 global navigation bar 만들기 
      alert('회원가입이 완료되었습니다!');
      navigate('/');
    } catch (error) {
      console.error('회원가입 실패:', error);
      if (error.response) {
        alert(`회원가입 실패: ${error.response.data?.message || error.response.statusText}`);
      } else if (error.request) {
        alert('서버에 연결할 수 없습니다. 다시 시도해주세요.');
      } else {
        alert('회원가입 중 오류가 발생했습니다.');
      }
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-form-wrapper">
        <h1 className="signup-title">회원가입</h1>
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
          
          <div className="form-group">
            <label htmlFor="confirmPassword">패스워드 확인</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="패스워드를 다시 입력하세요"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="nick_name">사용자 이름</label>
            <input
              type="text"
              id="nick_name"
              name="nick_name"
              value={formData.nick_name}
              onChange={handleChange}
              required
              placeholder="사용자 이름을 입력하세요"
            />
          </div>
          
          <div className="form-button-group">
            <button type="submit" className="btn btn-submit">
              회원가입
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

export default Signup

