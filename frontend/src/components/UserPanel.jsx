import React, { useState } from 'react'
import axios from 'axios'

export default function UserPanel() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  const [calculations] = useState([
    { id: 1, date: '۱۴۰۵/۰۴/۲۰', consumption: '۱۲ kWh', roi: '۴.۵ سال' },
    { id: 2, date: '۱۴۰۵/۰۴/۱۵', consumption: '۸ kWh', roi: '۳.۲ سال' },
  ])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/auth/', loginForm)
      localStorage.setItem('token', res.data.token)
      setToken(res.data.token)
    } catch {
      setError('نام کاربری یا رمز عبور اشتباه است')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  if (!token) {
    return (
      <div className="panel-login-wrapper">
        <form className="panel-login" onSubmit={handleLogin}>
          <h2>ورود به پنل کاربری</h2>
          {error && <p className="login-error">{error}</p>}
          <input
            placeholder="نام کاربری"
            value={loginForm.username}
            onChange={e => setLoginForm({ ...loginForm, username: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="رمز عبور"
            value={loginForm.password}
            onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
            required
          />
          <button type="submit" className="btn-primary">ورود</button>
        </form>
      </div>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="panel-dashboard">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>داشبورد</h3>
              <button className="btn-outline" onClick={handleLogout}>خروج</button>
            </div>
            <div className="panel-cards">
              <div className="panel-card">
                <span>محاسبات ذخیره شده</span>
                <strong>{calculations.length}</strong>
              </div>
              <div className="panel-card">
                <span>پیام‌های ارسال شده</span>
                <strong>۳</strong>
              </div>
              <div className="panel-card">
                <span>وضعیت حساب</span>
                <strong>فعال</strong>
              </div>
            </div>
          </div>
        )
      case 'calculations':
        return (
          <div className="panel-calculations">
            <h3>محاسبات ذخیره شده</h3>
            <table className="panel-table">
              <thead>
                <tr><th>تاریخ</th><th>مصرف روزانه</th><th>بازگشت سرمایه</th></tr>
              </thead>
              <tbody>
                {calculations.map(c => (
                  <tr key={c.id}>
                    <td>{c.date}</td>
                    <td>{c.consumption}</td>
                    <td>{c.roi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      case 'profile':
        return (
          <div className="panel-profile">
            <h3>پروفایل کاربری</h3>
            <form className="profile-form">
              <label>نام<input type="text" defaultValue="کاربر ابر انرژی" /></label>
              <label>ایمیل<input type="email" defaultValue="user@eberenergy.ir" /></label>
              <label>تلفن<input type="tel" defaultValue="۰۹۱۲۳۴۵۶۷۸۹" /></label>
              <button type="submit" className="btn-primary">ذخیره تغییرات</button>
            </form>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="user-panel">
      <aside className="panel-sidebar">
        <div className="panel-user">
          <div className="panel-avatar">کاربر</div>
          <span>کاربر ابر انرژی</span>
        </div>
        <nav className="panel-nav">
          {['dashboard', 'calculations', 'profile'].map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'active' : ''}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'dashboard' ? 'داشبورد' : tab === 'calculations' ? 'محاسبات من' : 'پروفایل'}
            </button>
          ))}
        </nav>
      </aside>
      <main className="panel-main">{renderContent()}</main>
    </div>
  )
}
