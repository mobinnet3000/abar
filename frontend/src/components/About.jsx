import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import { getCompany } from '../api'
import IMAGES from '../images'

export default function About() {
  const ref = useScrollReveal()
  const [info, setInfo] = useState(null)

  useEffect(() => {
    getCompany().then(r => setInfo(r.data)).catch(() => {})
  }, [])

  return (
    <section className="about reveal" ref={ref}>
      <h2 className="section-label">درباره ما</h2>
      <div className="about-content about-content-img">
        <div className="about-image">
          <img src={IMAGES.engineer} alt="مهندسان ابر انرژی" loading="lazy" />
        </div>
        <div className="about-body">
          <div className="about-text">
            <h3>{info?.name || 'ابر انرژی'}</h3>
            <p>{info?.short_description || 'شرکت ابر انرژی با بیش از یک دهه تجربه در زمینه طراحی، پیمانکاری و نظارت بر نیروگاه‌های خورشیدی، و همچنین انجام مطالعات ژئوتکنیک و آزمایشات بتن، یکی از پیشگامان صنعت انرژی تجدیدپذیر در کشور است.'}</p>
            <p>{info?.mission || 'ما متعهد به ارائه راهکارهای پایدار و اقتصادی برای تولید انرژی پاک هستیم.'}</p>
          </div>
          <div className="about-stats">
            <div><strong>{info?.stats_projects || 150}+</strong><span>پروژه</span></div>
            <div><strong>{info?.stats_customers || 500}+</strong><span>مشتری</span></div>
            <div><strong>{info?.stats_experience || 12}+</strong><span>سال تجربه</span></div>
          </div>
          <Link to="/about" className="service-all">درباره ما بیشتر بدانید ←</Link>
        </div>
      </div>
    </section>
  )
}
