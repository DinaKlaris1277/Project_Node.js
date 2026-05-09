import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import { User } from './types';
import './App.css';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (newToken: string, newUser: User) => {
    setToken(newToken);
    setUser(newUser);
    localStorage.setItem('token', newToken);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  if (!user || !token) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      <header style={{ 
        background: 'linear-gradient(45deg, #4CAF50, #45a049)', 
        color: 'white', 
        padding: '20px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center' 
      }}>
        <h1>🎓 מערכת הגשת תרגילים</h1>
        <div>
          <span>שלום {user.name} ({user.role === 'Teacher' ? 'מורה' : 'תלמיד'})</span>
          <button 
            onClick={handleLogout}
            style={{ 
              marginLeft: '15px', 
              padding: '8px 16px', 
              backgroundColor: 'rgba(255,255,255,0.2)', 
              color: 'white', 
              border: '1px solid white', 
              borderRadius: '4px', 
              cursor: 'pointer' 
            }}
          >
            התנתק
          </button>
        </div>
      </header>
      
      {user.role === 'Teacher' ? <TeacherDashboard /> : <StudentDashboard />}
    </div>
  );
}

export default App;
