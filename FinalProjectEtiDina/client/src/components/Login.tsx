import React, { useState } from 'react';
import { authService } from '../services/api';

interface LoginProps {
  onLogin: (token: string, user: any) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userId: '',
    name: '',
    role: 'Student'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        const response = await authService.login(formData.email, formData.password);
        localStorage.setItem('token', response.data.token);
        onLogin(response.data.token, response.data.user);
      } else {
        await authService.register(formData);
        setIsLogin(true);
        setError('נרשמת בהצלחה! כעת התחבר');
      }
    } catch (err: any) {
      console.error('Auth error:', err);
      setError(err.response?.data?.error || err.response?.data?.message || err.message || 'שגיאה לא ידועה');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2>{isLogin ? 'התחברות' : 'הרשמה'}</h2>
      
      {error && <div style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="תעודת זהות"
              value={formData.userId}
              onChange={(e) => setFormData({...formData, userId: e.target.value})}
              style={{ width: '100%', padding: '10px', margin: '5px 0', borderRadius: '4px', border: '1px solid #ddd' }}
              required
            />
            <input
              type="text"
              placeholder="שם מלא"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={{ width: '100%', padding: '10px', margin: '5px 0', borderRadius: '4px', border: '1px solid #ddd' }}
              required
            />
          </>
        )}
        
        <input
          type="email"
          placeholder="אימייל"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          style={{ width: '100%', padding: '10px', margin: '5px 0', borderRadius: '4px', border: '1px solid #ddd' }}
          required
        />
        
        <input
          type="password"
          placeholder="סיסמה"
          value={formData.password}
          onChange={(e) => setFormData({...formData, password: e.target.value})}
          style={{ width: '100%', padding: '10px', margin: '5px 0', borderRadius: '4px', border: '1px solid #ddd' }}
          required
        />
        
        {!isLogin && (
          <select
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
            style={{ width: '100%', padding: '10px', margin: '5px 0', borderRadius: '4px', border: '1px solid #ddd' }}
          >
            <option value="Student">תלמיד</option>
            <option value="Teacher">מורה</option>
          </select>
        )}
        
        <button
          type="submit"
          disabled={loading}
          style={{ width: '100%', padding: '12px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', margin: '10px 0' }}
        >
          {loading ? 'טוען...' : (isLogin ? 'התחבר' : 'הירשם')}
        </button>
      </form>
      
      <button
        onClick={() => setIsLogin(!isLogin)}
        style={{ background: 'none', border: 'none', color: '#4CAF50', cursor: 'pointer' }}
      >
        {isLogin ? 'עבור להרשמה' : 'עבור להתחברות'}
      </button>
    </div>
  );
};

export default Login;