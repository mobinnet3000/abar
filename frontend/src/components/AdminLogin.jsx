import { useState } from 'react'
import axios from 'axios'

export default function AdminLogin({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/auth/', form)
      localStorage.setItem('admin_token', res.data.token)
      localStorage.setItem('admin_user', form.username)
      onLogin(res.data.token)
    } catch {
      setError('نام کاربری یا رمز عبور اشتباه است')
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-logo">☀️</div>
        <h2>پنل مدیریت ابر انرژی</h2>
        {error && <p className="login-error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input placeholder="نام کاربری" value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })} required />
          <input type="password" placeholder="رمز عبور" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })} required />
          <button type="submit" className="btn-primary" style={{ width: '100%' }}>ورود</button>
        </form>
      </div>
    </div>
  )
}
