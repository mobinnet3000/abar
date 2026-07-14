import { useState, useEffect } from 'react'
import AdminLogin from './AdminLogin'
import API from '../api'

function StatCard({ label, value, color }) {
  return (
    <div className="admin-stat" style={{ borderColor: color }}>
      <span>{label}</span>
      <strong style={{ color }}>{value}</strong>
    </div>
  )
}

function Table({ cols, rows, onDelete, onToggle }) {
  if (!rows || rows.length === 0) return <p className="empty-state">موردی یافت نشد</p>
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead><tr>{cols.map(c => <th key={c.key}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id || i}>
              {cols.map(c => (
                <td key={c.key}>
                  {c.render ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function AdminDashboard() {
  const [token, setToken] = useState(localStorage.getItem('admin_token'))
  const [tab, setTab] = useState('dashboard')
  const [services, setServices] = useState([])
  const [posts, setPosts] = useState([])
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState({})

  const authHeaders = { headers: { Authorization: `Token ${token}` } }

  const fetchAll = async () => {
    setLoading({ ...loading, [tab]: true })
    try {
      if (tab === 'dashboard' || tab === 'services') {
        const r = await API.get('/services/')
        setServices(r.data)
      }
      if (tab === 'dashboard' || tab === 'posts') {
        const r = await API.get('/posts/')
        setPosts(r.data)
      }
      if (tab === 'dashboard' || tab === 'contacts') {
        const r = await API.get('/contact/').catch(() => ({ data: [] }))
        setContacts(r.data || [])
      }
    } catch (e) { console.error(e) }
    setLoading({ ...loading, [tab]: false })
  }

  useEffect(() => { if (token) fetchAll() }, [tab, token])

  const handleLogout = () => {
    localStorage.removeItem('admin_token')
    localStorage.removeItem('admin_user')
    setToken(null)
  }

  if (!token) return <AdminLogin onLogin={setToken} />

  const adminUser = localStorage.getItem('admin_user') || 'مدیر'

  const serviceCols = [
    { key: 'title', label: 'عنوان' },
    { key: 'category', label: 'دسته', render: (r) => r.category === 'solar' ? 'نیروگاهی' : 'ژئوتکنیک' },
    { key: 'items', label: 'زیرمجموعه', render: (r) => `${r.items?.length || 0} آیتم` },
  ]

  const postCols = [
    { key: 'title', label: 'عنوان' },
    { key: 'published', label: 'وضعیت', render: (r) => r.published ? 'منتشر شده' : 'پیش‌نویس' },
    { key: 'created_at', label: 'تاریخ', render: (r) => new Date(r.created_at).toLocaleDateString('fa-IR') },
  ]

  const contactCols = [
    { key: 'name', label: 'نام' },
    { key: 'email', label: 'ایمیل' },
    { key: 'created_at', label: 'تاریخ', render: (r) => new Date(r.created_at).toLocaleDateString('fa-IR') },
    { key: 'read', label: 'وضعیت', render: (r) => r.read ? 'خوانده شده' : 'جدید' },
  ]

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">☀️ ابر انرژی</div>
        <div className="admin-user">سلام، {adminUser}</div>
        <nav className="admin-nav">
          {[
            { key: 'dashboard', label: 'داشبورد', icon: '📊' },
            { key: 'services', label: 'خدمات', icon: '⚡' },
            { key: 'posts', label: 'مقالات', icon: '📝' },
            { key: 'contacts', label: 'پیام‌ها', icon: '✉️' },
          ].map(item => (
            <button key={item.key} className={tab === item.key ? 'active' : ''} onClick={() => setTab(item.key)}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
        <button className="admin-logout" onClick={handleLogout}>خروج</button>
      </aside>
      <main className="admin-main">
        {tab === 'dashboard' && (
          <div className="admin-dashboard">
            <h2>داشبورد مدیریت</h2>
            <div className="admin-stats">
              <StatCard label="خدمات" value={services.length} color="#06b6d4" />
              <StatCard label="مقالات" value={posts.length} color="#22c55e" />
              <StatCard label="پیام‌های جدید" value={contacts.filter(c => !c.read).length} color="#f59e0b" />
              <StatCard label="کل پیام‌ها" value={contacts.length} color="#8b5cf6" />
            </div>
          </div>
        )}
        {tab === 'services' && (
          <div><h2>مدیریت خدمات</h2>
            <a href="http://127.0.0.1:8000/admin/core/service/" target="_blank" className="btn-outline" style={{ display:'inline-block',marginBottom:16 }}>
              مدیریت در Django Admin
            </a>
            <Table cols={serviceCols} rows={services} />
          </div>
        )}
        {tab === 'posts' && (
          <div><h2>مدیریت مقالات</h2>
            <a href="http://127.0.0.1:8000/admin/core/post/" target="_blank" className="btn-outline" style={{ display:'inline-block',marginBottom:16 }}>
              مدیریت در Django Admin
            </a>
            <Table cols={postCols} rows={posts} />
          </div>
        )}
        {tab === 'contacts' && (
          <div><h2>پیام‌های دریافتی</h2>
            <Table cols={contactCols} rows={contacts} />
          </div>
        )}
      </main>
    </div>
  )
}
