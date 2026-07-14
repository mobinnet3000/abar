import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h4>☀️ ابر انرژی</h4>
          <p>طراحی، پیمانکاری و مطالعات ژئوتکنیک نیروگاه‌های خورشیدی</p>
        </div>
        <div>
          <h4>خدمات</h4>
          <Link to="/services">نیروگاه خورشیدی</Link>
          <Link to="/services">ژئوتکنیک و بتن</Link>
          <Link to="/calculator">محاسبه‌گر</Link>
        </div>
        <div>
          <h4>دسترسی سریع</h4>
          <Link to="/">خانه</Link>
          <Link to="/blog">مقالات</Link>
          <Link to="/contact">تماس</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} ابر انرژی — تمامی حقوق محفوظ است</p>
      </div>
    </footer>
  )
}
