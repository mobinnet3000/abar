import { useRef } from 'react'
import { Link } from 'react-router-dom'
import useMouseGlow from '../hooks/useMouseGlow'
import useCountUp from '../hooks/useCountUp'
import IMAGES from '../images'

function HeroImage() {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(1000px) rotateY(${px * 12}deg) rotateX(${-py * 12}deg) scale(1.02)`
  }
  const handleLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)'
  }

  return (
    <div className="hero-image-wrap" onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <div className="hero-image-card" ref={ref}>
        <img src={IMAGES.heroSolar} alt="نیروگاه خورشیدی" loading="eager" />
        <div className="hero-image-badge">
          <span className="live-dot" />
          نیروگاه فعال
        </div>
        <div className="hero-image-stat">
          <strong>۲.۵ مگاوات</strong>
          <span>تولید امروز</span>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const heroRef = useRef(null)
  useMouseGlow(heroRef)

  const [projects, projRef] = useCountUp(150)
  const [customers, custRef] = useCountUp(500)
  const [years, yearRef] = useCountUp(12)

  return (
    <section className="hero" ref={heroRef}>
      <div className="glow-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <div className="hero-decor">
        <svg className="decor-sun" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="40" fill="url(#sunGrad)" opacity="0.15" />
          <circle cx="100" cy="100" r="25" fill="url(#sunGrad)" opacity="0.25" />
          <circle cx="100" cy="100" r="12" fill="#FBBF24" opacity="0.4" />
          {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>(
            <line key={i} x1="100" y1="30" x2="100" y2="50" stroke="#FBBF24" opacity="0.2" strokeWidth="2" strokeLinecap="round"
              transform={`rotate(${a},100,100)`} />
          ))}
          <defs>
            <radialGradient id="sunGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <span className="badge">طراحی &#8226; مهندسی &#8226; اجرا</span>
          <h1>
            <span className="gradient-text">انرژی خورشیدی</span>
            <br />برای فردایی بهتر
          </h1>
          <p className="hero-desc">
            طراحی، پیمانکاری و نظارت بر نیروگاه‌های خورشیدی — از مطالعات ژئوتکنیک تا بهره‌برداری
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn-primary">خدمات ما</Link>
            <Link to="/calculator" className="btn-ghost">محاسبه‌گر آنلاین</Link>
          </div>
          <div className="hero-stats">
            <div ref={projRef}><strong>{projects}+</strong><span>پروژه موفق</span></div>
            <div ref={custRef}><strong>{customers}+</strong><span>مشتری راضی</span></div>
            <div ref={yearRef}><strong>{years}</strong><span>سال تجربه</span></div>
          </div>
        </div>

        <HeroImage />
      </div>
    </section>
  )
}
