import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import { getServicesByCategory } from '../api'
import { SolarPanelIcon, DrillIcon } from './icons'
import IMAGES from '../images'

const catConfig = {
  solar: { icon: SolarPanelIcon, label: 'طراحی و پیمانکاری نیروگاه‌های خورشیدی', img: IMAGES.solarPanels },
  geotech: { icon: DrillIcon, label: 'مطالعات و آزمایشات ژئوتکنیک و بتن', img: IMAGES.geotech },
}

const subItems = {
  solar: [
    { slug: 'on-grid', label: 'نیروگاه آنگرید (متصل به شبکه)' },
    { slug: 'off-grid', label: 'نیروگاه آفگرید (منفصل از شبکه)' },
    { slug: 'hybrid', label: 'نیروگاه هیبریدی' },
    { slug: 'large-scale', label: 'نیروگاه مقیاس بزرگ' },
  ],
  geotech: [
    { slug: 'geotech', label: 'مطالعات ژئوتکنیک خاک' },
    { slug: 'concrete', label: 'آزمایشات بتن' },
  ],
}

export default function Services() {
  const [data, setData] = useState(null)
  const ref = useScrollReveal()

  useEffect(() => {
    getServicesByCategory().then(r => setData(r.data)).catch(() => {})
  }, [])

  return (
    <section className="services reveal" ref={ref}>
      <h2 className="section-label">خدمات تخصصی</h2>
      <div className="services-grid">
        {Object.entries(catConfig).map(([key, cfg], idx) => {
          const Icon = cfg.icon
          return (
            <div key={key} className="service-card" style={{ '--i': idx }}>
              <div className="service-card-img">
                <img src={cfg.img} alt={cfg.label} loading="lazy" />
                <div className="service-icon"><Icon /></div>
              </div>
              <h3>{cfg.label}</h3>
              <ul>
                {subItems[key].map(item => (
                  <li key={item.slug}>
                    <Link to={`/services/${item.slug}`}>{item.label}</Link>
                  </li>
                ))}
              </ul>
              <Link to="/services" className="service-all">مشاهده همه ←</Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}
