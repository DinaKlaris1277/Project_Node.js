import React, { useState, useEffect } from 'react';
import { studentService } from '../services/api';
import { Assignment, Submission } from '../types';

const StudentDashboard: React.FC = () => {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [averageGrade, setAverageGrade] = useState<number>(0);
  const [myAverageGrade, setMyAverageGrade] = useState<number>(0);
  const [submitForm, setSubmitForm] = useState({
    assignmentId: '',
    githubLink: '',
    partner: ''
  });

  useEffect(() => {
    loadAssignments();
    loadSubmissions();
  }, []);

  const loadAssignments = async () => {
    try {
      const response = await studentService.getAssignments();
      setAssignments(response.data);
    } catch (error) {
      console.error('Error loading assignments:', error);
    }
  };

  const loadSubmissions = async () => {
    try {
      const response = await studentService.getMySubmissions();
      setSubmissions(response.data.submissions);
      setAverageGrade(response.data.averageClassGrade);
      
      // חישוב הממוצע האישי
      const gradedSubmissions = response.data.submissions.filter((s: Submission) => s.grade !== null && s.grade !== undefined);
      if (gradedSubmissions.length > 0) {
        const total = gradedSubmissions.reduce((sum: number, s: Submission) => sum + (s.grade || 0), 0);
        setMyAverageGrade(total / gradedSubmissions.length);
      }
    } catch (error) {
      console.error('Error loading submissions:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await studentService.submitAssignment(submitForm);
      alert('תרגיל הוגש בהצלחה!');
      setSubmitForm({ assignmentId: '', githubLink: '', partner: '' });
      loadSubmissions();
    } catch (error) {
      alert('שגיאה בהגשת תרגיל');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      fontFamily: 'Arial, sans-serif',
      padding: '20px'
    },
    header: {
      textAlign: 'center' as const,
      color: 'white',
      marginBottom: '30px',
      fontSize: '2.5rem',
      textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '25px',
      borderRadius: '15px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      textAlign: 'center' as const,
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.2)'
    },
    statNumber: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#667eea',
      margin: '10px 0'
    },
    statLabel: {
      color: '#666',
      fontSize: '1.1rem',
      fontWeight: '500'
    },
    mainGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '25px',
      marginBottom: '30px'
    },
    card: {
      background: 'rgba(255, 255, 255, 0.95)',
      padding: '25px',
      borderRadius: '15px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.2)'
    },
    cardTitle: {
      color: '#333',
      fontSize: '1.5rem',
      marginBottom: '20px',
      borderBottom: '2px solid #667eea',
      paddingBottom: '10px'
    },
    assignmentItem: {
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '20px',
      margin: '15px 0',
      borderRadius: '12px',
      border: '1px solid rgba(102, 126, 234, 0.2)',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    },
    submissionItem: {
      background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      padding: '20px',
      margin: '15px 0',
      borderRadius: '12px',
      border: '1px solid rgba(252, 182, 159, 0.3)'
    },
    form: {
      display: 'flex',
      flexDirection: 'column' as const,
      gap: '15px'
    },
    input: {
      padding: '12px 15px',
      border: '2px solid #e1e5e9',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'border-color 0.3s ease',
      outline: 'none'
    },
    button: {
      padding: '15px 25px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '1.1rem',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    },
    link: {
      color: '#667eea',
      textDecoration: 'none',
      fontWeight: '500'
    },
    status: {
      padding: '5px 12px',
      borderRadius: '20px',
      fontSize: '0.9rem',
      fontWeight: 'bold'
    },
    statusOpen: {
      background: '#d4edda',
      color: '#155724'
    },
    statusClosed: {
      background: '#f8d7da',
      color: '#721c24'
    }
  };

  const totalSubmissions = submissions.length;
  const gradedSubmissions = submissions.filter(s => s.grade !== null && s.grade !== undefined).length;
  const pendingSubmissions = totalSubmissions - gradedSubmissions;

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>📚 לוח התלמיד שלי</h1>
      
      {/* סטטיסטיקות */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{myAverageGrade.toFixed(1)}</div>
          <div style={styles.statLabel}>הממוצע שלי</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{averageGrade.toFixed(1)}</div>
          <div style={styles.statLabel}>ממוצע כיתתי</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{totalSubmissions}</div>
          <div style={styles.statLabel}>סה"כ הגשות</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{pendingSubmissions}</div>
          <div style={styles.statLabel}>ממתינות לבדיקה</div>
        </div>
      </div>

      <div style={styles.mainGrid}>
        {/* תרגילים פתוחים */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>📝 תרגילים פתוחים</h2>
          {assignments.length === 0 ? (
            <p style={{textAlign: 'center', color: '#666', fontSize: '1.1rem'}}>אין תרגילים פתוחים כרגע</p>
          ) : (
            assignments.map(assignment => (
              <div key={assignment._id} style={styles.assignmentItem}>
                <h3 style={{color: '#333', marginBottom: '10px'}}>{assignment.title}</h3>
                <p style={{color: '#666', marginBottom: '10px'}}>{assignment.description}</p>
                <p style={{marginBottom: '5px'}}><strong>תאריך הגשה:</strong> {new Date(assignment.dueDate).toLocaleDateString('he-IL')}</p>
                <p style={{marginBottom: '10px'}}><strong>ID:</strong> {assignment._id}</p>
                <span style={{
                  ...styles.status,
                  ...(assignment.isOpen ? styles.statusOpen : styles.statusClosed)
                }}>
                  {assignment.isOpen ? '🟢 פתוח' : '🔴 סגור'}
                </span>
              </div>
            ))
          )}
        </div>

        {/* הגשת תרגיל */}
        <div style={styles.card}>
          <h2 style={styles.cardTitle}>📤 הגשת תרגיל חדש</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              placeholder="🆔 ID תרגיל"
              value={submitForm.assignmentId}
              onChange={(e) => setSubmitForm({...submitForm, assignmentId: e.target.value})}
              style={styles.input}
              required
            />
            <input
              type="url"
              placeholder="🔗 קישור GitHub"
              value={submitForm.githubLink}
              onChange={(e) => setSubmitForm({...submitForm, githubLink: e.target.value})}
              style={styles.input}
              required
            />
            <input
              type="text"
              placeholder="👥 בת זוג (אופציונלי)"
              value={submitForm.partner}
              onChange={(e) => setSubmitForm({...submitForm, partner: e.target.value})}
              style={styles.input}
            />
            <button 
              type="submit" 
              style={styles.button}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              🚀 הגש תרגיל
            </button>
          </form>
        </div>
      </div>

      {/* ההגשות שלי */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>📋 ההגשות שלי</h2>
        {submissions.length === 0 ? (
          <p style={{textAlign: 'center', color: '#666', fontSize: '1.1rem'}}>עדיין לא הגשת תרגילים</p>
        ) : (
          submissions.map(submission => (
            <div key={submission._id} style={styles.submissionItem}>
              <h4 style={{color: '#333', marginBottom: '15px'}}>
                📚 {submission.assignmentId?.title || 'תרגיל ללא כותרת'}
              </h4>
              <p style={{marginBottom: '8px'}}>
                <strong>🔗 קישור:</strong> 
                <a href={submission.githubLink} target="_blank" rel="noopener noreferrer" style={styles.link}>
                  {submission.githubLink}
                </a>
              </p>
              <p style={{marginBottom: '8px'}}><strong>👥 בת זוג:</strong> {submission.partner || 'אין'}</p>
              <p style={{marginBottom: '8px'}}>
                <strong>📊 ציון:</strong> 
                <span style={{
                  color: submission.grade ? (submission.grade >= 85 ? '#28a745' : submission.grade >= 70 ? '#ffc107' : '#dc3545') : '#6c757d',
                  fontWeight: 'bold',
                  fontSize: '1.1rem'
                }}>
                  {submission.grade || 'טרם נבדק'}
                </span>
              </p>
              <p style={{marginBottom: '0'}}><strong>💬 משוב:</strong> {submission.feedback || 'אין משוב'}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;