import useScrollReveal from '../hooks/useScrollReveal'
import IMAGES from '../images'

const projects = [
  { img: IMAGES.largeScale, title: 'نیروگاه ۵ مگاواتی یزد', cat: 'مقیاس بزرگ' },
  { img: IMAGES.solarRoof, title: 'سیستم آنگرید مسکونی تهران', cat: 'آنگرید' },
  { img: IMAGES.solarInstall, title: 'نیروگاه آفگرید کویر', cat: 'آفگرید' },
  { img: IMAGES.solarPanels, title: 'مزرعه خورشیدی اصفهان', cat: 'مقیاس بزرگ' },
  { img: IMAGES.hybrid, title: 'سیستم هیبریدی صنعتی', cat: 'هیبریدی' },
  { img: IMAGES.geotech, title: 'مطالعات ژئوتکنیک نیروگاه', cat: 'ژئوتکنیک' },
]

export default function Gallery() {
  const ref = useScrollReveal()

  return (
    <section className="gallery-section reveal" ref={ref}>
      <h2 className="section-label">نمونه پروژه‌ها</h2>
      <div className="gallery-grid">
        {projects.map((p, i) => (
          <div className="gallery-item" key={i} style={{ '--i': i }}>
            <img src={p.img} alt={p.title} loading="lazy" />
            <div className="gallery-overlay">
              <span className="gallery-cat">{p.cat}</span>
              <h3>{p.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
