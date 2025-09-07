import React, { useState, useEffect } from 'react';
import { auth } from '../Services/Firebase'
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged 
} from 'firebase/auth';

function FirebaseAuthTest() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // چک کردن وضعیت کاربر
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe(); // cleanup
  }, []);

  // ثبت نام
  const handleSignup = async () => {
    if (!email || !password) {
      setMessage('لطفاً ایمیل و پسورد را وارد کنید');
      return;
    }

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      setMessage(`کاربر جدید ساخته شد: ${userCredential.user.email}`);
      setEmail('');
      setPassword('');
    } catch (error) {
      setMessage(`خطا: ${error.message}`);
    }
    setLoading(false);
  };

  // ورود
  const handleLogin = async () => {
    if (!email || !password) {
      setMessage('لطفاً ایمیل و پسورد را وارد کنید');
      return;
    }

    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      setMessage(`خوش آمدید: ${userCredential.user.email}`);
      setEmail('');
      setPassword('');
    } catch (error) {
      setMessage(`خطا: ${error.message}`);
    }
    setLoading(false);
  };

  // خروج
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMessage('با موفقیت خارج شدید');
    } catch (error) {
      setMessage(`خطا: ${error.message}`);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>تست Firebase Authentication</h2>
      
      {/* نمایش وضعیت کاربر */}
      <div style={{ 
        padding: '10px', 
        backgroundColor: user ? '#d4edda' : '#f8d7da',
        border: `1px solid ${user ? '#c3e6cb' : '#f5c6cb'}`,
        borderRadius: '5px',
        marginBottom: '20px'
      }}>
        {user ? (
          <>
            <p><strong>شما وارد شده‌اید:</strong></p>
            <p>ایمیل: {user.email}</p>
            <p>UID: {user.uid}</p>
          </>
        ) : (
          <p><strong>شما وارد نشده‌اید</strong></p>
        )}
      </div>

      {/* فرم ورود/ثبت نام */}
      {!user && (
        <div>
          <input
            type="email"
            placeholder="ایمیل"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '10px', 
              marginBottom: '10px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
          <input
            type="password"
            placeholder="پسورد (حداقل 6 کاراکتر)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '10px', 
              marginBottom: '15px',
              border: '1px solid #ddd',
              borderRadius: '4px'
            }}
          />
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              onClick={handleSignup}
              disabled={loading}
              style={{
                flex: 1,
                padding: '10px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'در حال انجام...' : 'ثبت نام'}
            </button>
            
            <button 
              onClick={handleLogin}
              disabled={loading}
              style={{
                flex: 1,
                padding: '10px',
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'در حال انجام...' : 'ورود'}
            </button>
          </div>
        </div>
      )}

      {/* دکمه خروج */}
      {user && (
        <button 
          onClick={handleLogout}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          خروج
        </button>
      )}

      {/* نمایش پیام‌ها */}
      {message && (
        <div style={{
          marginTop: '15px',
          padding: '10px',
          backgroundColor: '#f8f9fa',
          border: '1px solid #dee2e6',
          borderRadius: '4px',
          fontSize: '14px'
        }}>
          {message}
        </div>
      )}
    </div>
  );
}

export default FirebaseAuthTest;