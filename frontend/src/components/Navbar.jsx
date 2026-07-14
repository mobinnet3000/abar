import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const links = [
    { to: '/', label: 'خانه' },
    { to: '/services', label: 'خدمات' },
    { to: '/calculator', label: 'محاسبه‌گر' },
    { to: '/about', label: 'درباره ما' },
    { to: '/blog', label: 'مقالات' },
    { to: '/contact', label: 'تماس' },
  ]

  return (
    <nav className="navbar">
      <Link to="/" className="brand">☀️ ابر انرژی</Link>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {links.map(l => (
          <Link key={l.to} to={l.to} className={pathname === l.to ? 'active' : ''}
            onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
      </div>
      <div className="nav-left">
        <Link to="/panel" className="btn-outline">پنل کاربری</Link>
        <Link to="/admin" className="btn-outline">مدیریت</Link>
        <button className="menu-btn" onClick={() => setOpen(!open)}>☰</button>
      </div>
    </nav>
  )
}
