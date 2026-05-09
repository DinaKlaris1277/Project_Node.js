import React, { useState, useEffect } from 'react';
import { teacherService } from '../services/api';
import { Submission } from '../types';
import './animations.css';

interface AverageData {
  averageGrade: number;
  submissionCount: number;
  details?: Array<{ title: string }>;
}

const TeacherDashboard: React.FC = () => {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [averages, setAverages] = useState<AverageData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [gradingSubmission, setGradingSubmission] = useState<string | null>(null);
  const [gradeForm, setGradeForm] = useState({ grade: '', feedback: '' });
  const [assignmentForm, setAssignmentForm] = useState({
    title: '',
    description: '',
    dueDate: ''
  });

  useEffect(() => {
    loadSubmissions();
    loadAverages();
  }, []);

  const loadSubmissions = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await teacherService.getAllSubmissions();
      setSubmissions(response.data);
    } catch (error: any) {
      setError('שגיאה בטעינת הגשות: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const loadAverages = async () => {
    try {
      const response = await teacherService.getAverages();
      setAverages(response.data);
    } catch (error: any) {
      setError('שגיאה בטעינת ממוצעים: ' + (error.response?.data?.error || error.message));
    }
  };

  const handleCreateAssignment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError('');
      await teacherService.createAssignment({
        ...assignmentForm,
        dueDate: new Date(assignmentForm.dueDate).toISOString()
      });
      alert('תרגיל נוצר בהצלחה!');
      setAssignmentForm({ title: '', description: '', dueDate: '' });
    } catch (error: any) {
      setError('שגיאה ביצירת תרגיל: ' + (error.response?.data?.error || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleGradeSubmission = async (submission: Submission) => {
    try {
      const grade = parseFloat(gradeForm.grade);
      if (isNaN(grade) || grade < 0 || grade > 100) {
        alert('ציון חייב להיות מספר בין 0 ל-100');
        return;
      }
      
      await teacherService.gradeSubmission(
        submission.studentId.userId,
        submission.assignmentId._id,
        grade,
        gradeForm.feedback
      );
      
      alert('ציון נשמר בהצלחה!');
      setGradingSubmission(null);
      setGradeForm({ grade: '', feedback: '' });
      loadSubmissions();
    } catch (error: any) {
      alert('שגיאה בשמירת ציון: ' + (error.response?.data?.error || error.message));
    }
  };

  return (
    <>
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      
      <div className="animated-bg" style={{ 
        minHeight: '100vh',
        padding: '20px',
        position: 'relative',
        zIndex: 2
      }}>
        <div className="slide-in" style={{ 
          maxWidth: '1400px', 
          margin: '0 auto',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderRadius: '25px',
          padding: '40px',
          boxShadow: '0 30px 60px rgba(0,0,0,0.2)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '40px',
          paddingBottom: '25px',
          borderBottom: '3px solid rgba(102, 126, 234, 0.2)'
        }}>
          <div className="pulse-icon" style={{
            width: '80px',
            height: '80px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: '25px',
            fontSize: '32px',
            boxShadow: '0 15px 35px rgba(102, 126, 234, 0.4)'
          }}>
            👩🏫
          </div>
          <h1 style={{
            margin: 0,
            fontSize: '3rem',
            background: 'linear-gradient(135deg, #667eea, #764ba2, #f093fb)',
            backgroundSize: '200% 200%',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: 'bold',
            textShadow: '0 4px 8px rgba(0,0,0,0.1)'
          }}>🌟 לוח בקרה למורה 🌟</h1>
        </div>
      
        {error && (
          <div style={{ 
            backgroundColor: '#fee2e2', 
            color: '#dc2626', 
            padding: '16px', 
            borderRadius: '12px', 
            marginBottom: '24px',
            border: '1px solid #fecaca',
            display: 'flex',
            alignItems: 'center',
            boxShadow: '0 4px 6px rgba(220, 38, 38, 0.1)'
          }}>
            <span style={{ marginLeft: '8px', fontSize: '20px' }}>⚠️</span>
            {error}
          </div>
        )}
      
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', marginBottom: '30px' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '30px', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)',
            color: 'white'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '28px', marginLeft: '12px' }}>➕</span>
              <h2 style={{ margin: 0, fontSize: '1.5rem' }}>יצירת תרגיל חדש</h2>
            </div>
            <form onSubmit={handleCreateAssignment}>
              <input
                type="text"
                placeholder="כותרת התרגיל"
                value={assignmentForm.title}
                onChange={(e) => setAssignmentForm({...assignmentForm, title: e.target.value})}
                style={{ 
                  width: '100%', 
                  padding: '15px', 
                  margin: '10px 0', 
                  borderRadius: '12px', 
                  border: 'none',
                  fontSize: '16px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                required
              />
              <textarea
                placeholder="תיאור התרגיל"
                value={assignmentForm.description}
                onChange={(e) => setAssignmentForm({...assignmentForm, description: e.target.value})}
                style={{ 
                  width: '100%', 
                  padding: '15px', 
                  margin: '10px 0', 
                  borderRadius: '12px', 
                  border: 'none', 
                  minHeight: '100px',
                  fontSize: '16px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                  resize: 'vertical'
                }}
                required
              />
              <input
                type="datetime-local"
                value={assignmentForm.dueDate}
                onChange={(e) => setAssignmentForm({...assignmentForm, dueDate: e.target.value})}
                style={{ 
                  width: '100%', 
                  padding: '15px', 
                  margin: '10px 0', 
                  borderRadius: '12px', 
                  border: 'none',
                  fontSize: '16px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}
                required
              />
              <button 
                type="submit" 
                disabled={loading}
                style={{ 
                  width: '100%',
                  padding: '15px 25px', 
                  backgroundColor: loading ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.9)', 
                  color: loading ? '#ccc' : '#667eea', 
                  border: 'none', 
                  borderRadius: '12px', 
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '18px',
                  fontWeight: 'bold',
                  marginTop: '10px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  transition: 'all 0.3s ease'
                }}
              >
                {loading ? '🔄 יוצר...' : '✨ צור תרגיל'}
              </button>
            </form>
          </div>

          <div style={{ 
            backgroundColor: 'white',
            padding: '30px', 
            borderRadius: '20px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <span style={{ fontSize: '28px', marginLeft: '12px' }}>📊</span>
              <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#333' }}>ממוצעי ציונים</h2>
            </div>
            <button 
              onClick={loadAverages}
              style={{ 
                padding: '12px 20px', 
                background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
                color: 'white', 
                border: 'none', 
                borderRadius: '25px', 
                cursor: 'pointer',
                marginBottom: '20px',
                fontSize: '16px',
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(33, 150, 243, 0.3)'
              }}
            >
              🔄 רענן ממוצעים
            </button>
            {averages.length === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '40px',
                color: '#666',
                fontSize: '18px'
              }}>
                <span style={{ fontSize: '48px', display: 'block', marginBottom: '16px' }}>📈</span>
                אין נתוני ממוצעים
              </div>
            ) : (
              averages.map((avg: AverageData, index: number) => {
                const assignmentTitle = avg.details?.[0]?.title || `תרגיל ${index + 1}`;
                const averageGrade = avg.averageGrade;
                const submissionCount = avg.submissionCount || 0;
                
                return (
                  <div key={index} style={{ 
                    background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
                    padding: '20px', 
                    margin: '15px 0', 
                    borderRadius: '15px',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.08)',
                    border: '1px solid #e9ecef'
                  }}>
                    <h4 style={{ 
                      margin: '0 0 15px 0', 
                      color: '#333',
                      fontSize: '18px',
                      fontWeight: 'bold'
                    }}>📝 {assignmentTitle}</h4>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p style={{ 
                          margin: '8px 0', 
                          fontSize: '18px', 
                          fontWeight: 'bold',
                          color: '#2c3e50'
                        }}>
                          🎯 ממוצע: {averageGrade ? averageGrade.toFixed(2) : 'אין נתונים'}
                        </p>
                        <p style={{ 
                          margin: '8px 0', 
                          fontSize: '16px', 
                          color: '#6c757d'
                        }}>
                          📄 מספר הגשות: {submissionCount}
                        </p>
                      </div>
                      <div style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: averageGrade >= 80 
                          ? 'linear-gradient(45deg, #4CAF50, #45a049)' 
                          : averageGrade >= 60 
                          ? 'linear-gradient(45deg, #FF9800, #F57C00)' 
                          : 'linear-gradient(45deg, #f44336, #d32f2f)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '20px',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                      }}>
                        {averageGrade ? averageGrade.toFixed(0) : '?'}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div style={{ 
          backgroundColor: 'white',
          padding: '30px', 
          borderRadius: '20px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '25px' }}>
            <span style={{ fontSize: '28px', marginLeft: '12px' }}>📚</span>
            <h2 style={{ margin: 0, fontSize: '1.8rem', color: '#333' }}>כל ההגשות</h2>
          </div>
          <button 
            onClick={loadSubmissions}
            style={{ 
              padding: '12px 20px', 
              background: 'linear-gradient(45deg, #2196F3, #21CBF3)',
              color: 'white', 
              border: 'none', 
              borderRadius: '25px', 
              cursor: 'pointer',
              marginBottom: '25px',
              fontSize: '16px',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(33, 150, 243, 0.3)'
            }}
          >
            🔄 רענן הגשות
          </button>
          
          {loading && (
            <div style={{
              textAlign: 'center',
              padding: '40px',
              fontSize: '18px',
              color: '#666'
            }}>
              <span style={{ fontSize: '48px', display: 'block', marginBottom: '16px' }}>🔄</span>
              טוען...
            </div>
          )}
          
          {submissions.length === 0 && !loading ? (
            <div style={{
              textAlign: 'center',
              padding: '60px',
              color: '#666',
              fontSize: '18px'
            }}>
              <span style={{ fontSize: '64px', display: 'block', marginBottom: '20px' }}>📄</span>
              אין הגשות עדיין
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '25px' }}>
              {submissions.map((submission: Submission) => (
                <div key={submission._id} style={{ 
                  background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
                  padding: '25px', 
                  borderRadius: '20px',
                  boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                  border: '1px solid #e9ecef'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '15px',
                    paddingBottom: '15px',
                    borderBottom: '2px solid #f0f0f0'
                  }}>
                    <span style={{ fontSize: '24px', marginLeft: '10px' }}>👨🎓</span>
                    <h4 style={{ margin: 0, fontSize: '18px', color: '#2c3e50' }}>
                      {submission.studentId?.name || 'לא ידוע'}
                    </h4>
                  </div>
                  
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ fontSize: '16px', marginLeft: '8px' }}>📝</span>
                    <strong>תרגיל:</strong> {submission.assignmentId?.title || 'לא ידוע'}
                  </div>
                  
                  <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
                    <span style={{ fontSize: '20px', marginLeft: '8px' }}>🐙</span>
                    <strong>קישור:</strong> 
                    <a 
                      href={submission.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{
                        color: '#0366d6',
                        textDecoration: 'none',
                        marginRight: '8px',
                        fontWeight: 'bold'
                      }}
                    >
                      GitHub Repository
                    </a>
                  </div>
                  
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ fontSize: '16px', marginLeft: '8px' }}>👥</span>
                    <strong>בת זוג:</strong> {submission.partner || 'אין'}
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    marginBottom: '12px',
                    padding: '10px',
                    backgroundColor: submission.grade ? '#e8f5e8' : '#fff3cd',
                    borderRadius: '10px'
                  }}>
                    <span style={{ fontSize: '20px', marginLeft: '8px' }}>
                      {submission.grade ? '🎆' : '⏳'}
                    </span>
                    <strong>ציון:</strong> 
                    <span style={{
                      marginRight: '8px',
                      fontSize: '18px',
                      fontWeight: 'bold',
                      color: submission.grade ? '#2e7d32' : '#f57c00'
                    }}>
                      {submission.grade || 'טרם נבדק'}
                    </span>
                  </div>
                  
                  {submission.feedback && (
                    <div style={{ 
                      marginBottom: '15px',
                      padding: '12px',
                      backgroundColor: '#f0f8ff',
                      borderRadius: '10px',
                      borderRight: '4px solid #2196F3'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '16px', marginLeft: '8px' }}>💬</span>
                        <strong>משוב:</strong>
                      </div>
                      <p style={{ margin: 0, color: '#333', lineHeight: '1.5' }}>
                        {submission.feedback}
                      </p>
                    </div>
                  )}
                  
                  <div style={{ marginBottom: '15px', fontSize: '14px', color: '#6c757d' }}>
                    <span style={{ fontSize: '16px', marginLeft: '8px' }}>📅</span>
                    <strong>תאריך הגשה:</strong> {new Date(submission.submittedAt).toLocaleDateString('he-IL')}
                  </div>
                  
                  {gradingSubmission === submission._id ? (
                    <div style={{ 
                      marginTop: '20px', 
                      padding: '20px', 
                      background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
                      borderRadius: '15px',
                      border: '2px solid #2196F3'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
                        <span style={{ fontSize: '20px', marginLeft: '8px' }}>✏️</span>
                        <strong style={{ color: '#1976d2' }}>עריכת ציון</strong>
                      </div>
                      <input
                        type="number"
                        placeholder="ציון (0-100)"
                        value={gradeForm.grade}
                        onChange={(e) => setGradeForm({...gradeForm, grade: e.target.value})}
                        style={{ 
                          width: '100%', 
                          padding: '12px', 
                          margin: '8px 0', 
                          borderRadius: '10px', 
                          border: '2px solid #e0e0e0',
                          fontSize: '16px'
                        }}
                        min="0"
                        max="100"
                      />
                      <textarea
                        placeholder="משוב לתלמיד..."
                        value={gradeForm.feedback}
                        onChange={(e) => setGradeForm({...gradeForm, feedback: e.target.value})}
                        style={{ 
                          width: '100%', 
                          padding: '12px', 
                          margin: '8px 0', 
                          borderRadius: '10px', 
                          border: '2px solid #e0e0e0', 
                          minHeight: '80px',
                          fontSize: '16px',
                          resize: 'vertical'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                        <button 
                          onClick={() => handleGradeSubmission(submission)}
                          style={{ 
                            flex: 1,
                            padding: '12px 20px', 
                            background: 'linear-gradient(45deg, #4CAF50, #45a049)',
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '25px', 
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 15px rgba(76, 175, 80, 0.3)'
                          }}
                        >
                          ✅ שמור ציון
                        </button>
                        <button 
                          onClick={() => {
                            setGradingSubmission(null);
                            setGradeForm({ grade: '', feedback: '' });
                          }}
                          style={{ 
                            flex: 1,
                            padding: '12px 20px', 
                            background: 'linear-gradient(45deg, #f44336, #d32f2f)',
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '25px', 
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            boxShadow: '0 4px 15px rgba(244, 67, 54, 0.3)'
                          }}
                        >
                          ❌ בטל
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => {
                        setGradingSubmission(submission._id);
                        setGradeForm({ 
                          grade: submission.grade?.toString() || '', 
                          feedback: submission.feedback || '' 
                        });
                      }}
                      style={{ 
                        width: '100%',
                        padding: '15px 20px', 
                        background: submission.grade 
                          ? 'linear-gradient(45deg, #FF9800, #F57C00)' 
                          : 'linear-gradient(45deg, #2196F3, #1976D2)',
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '25px', 
                        cursor: 'pointer',
                        marginTop: '15px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        boxShadow: '0 4px 15px rgba(33, 150, 243, 0.3)'
                      }}
                    >
                      {submission.grade ? '✏️ ערוך ציון' : '➕ הוסף ציון'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </>
  );
};

export default TeacherDashboard;