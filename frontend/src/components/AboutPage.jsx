import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import { getCompany } from '../api'
import IMAGES from '../images'

const team = [
  { name: 'مهندس محمد رضایی', role: 'مدیرعامل', img: IMAGES.team1 },
  { name: 'مهندس سارا احمدی', role: 'مدیر فنی', img: IMAGES.team2 },
  { name: 'دکتر علی کریمی', role: 'مشاور ژئوتکنیک', img: IMAGES.team3 },
]

export default function AboutPage() {
  const ref = useScrollReveal()
  const [info, setInfo] = useState(null)

  useEffect(() => {
    getCompany().then(r => setInfo(r.data)).catch(() => {})
  }, [])

  return (
    <div className="about-page reveal" ref={ref}>
      <div className="about-page-hero">
        <img src={IMAGES.aboutCompany} alt="ابر انرژی" />
        <div className="about-page-hero-overlay">
          <h1>درباره ابر انرژی</h1>
          <p>پیشگام در انرژی خورشیدی و مطالعات ژئوتکنیک</p>
        </div>
      </div>

      <div className="about-page-content">
        <div className="about-page-split">
          <div className="about-page-text">
            <h2>{info?.name || 'ابر انرژی'}</h2>
            <p>{info?.short_description || 'شرکت ابر انرژی با بیش از یک دهه تجربه در زمینه طراحی، پیمانکاری و نظارت بر نیروگاه‌های خورشیدی و مطالعات ژئوتکنیک فعالیت می‌کند.'}</p>
            <p>{info?.full_description || 'تیم متخصص ما با بهره‌گیری از آخرین فناوری‌های روز دنیا، پروژه‌های موفق متعددی را به انجام رسانده است.'}</p>
            <blockquote>{info?.mission || 'ما متعهد به ارائه راهکارهای پایدار و اقتصادی برای تولید انرژی پاک هستیم.'}</blockquote>
          </div>
          <div className="about-page-image">
            <img src={IMAGES.solarInstall} alt="نصب پنل خورشیدی" loading="lazy" />
          </div>
        </div>

        <div className="about-page-stats">
          <div className="ap-stat"><strong>{info?.stats_projects || 150}+</strong><span>پروژه موفق</span></div>
          <div className="ap-stat"><strong>{info?.stats_customers || 500}+</strong><span>مشتری راضی</span></div>
          <div className="ap-stat"><strong>{info?.stats_experience || 12}+</strong><span>سال تجربه</span></div>
        </div>

        <div className="about-team">
          <h2 className="section-label">تیم ما</h2>
          <div className="team-grid">
            {team.map((m, i) => (
              <div className="team-card" key={i} style={{ '--i': i }}>
                <div className="team-img"><img src={m.img} alt={m.name} loading="lazy" /></div>
                <h3>{m.name}</h3>
                <span>{m.role}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-page-cta" style={{ backgroundImage: `linear-gradient(rgba(3,7,18,0.85),rgba(3,7,18,0.9)), url(${IMAGES.ctaSolar})` }}>
          <h2>آماده همکاری با شما هستیم</h2>
          <p>از مشاوره اولیه تا اجرای کامل پروژه</p>
          <div className="hero-actions" style={{ justifyContent: 'center' }}>
            <Link to="/services" className="btn-primary">مشاهده خدمات</Link>
            <Link to="/contact" className="btn-ghost">تماس با ما</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
