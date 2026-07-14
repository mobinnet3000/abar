import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import { SolarPanelIcon, DrillIcon } from './icons'
import IMAGES from '../images'

const categories = [
  {
    title: 'طراحی و پیمانکاری نیروگاه‌های خورشیدی',
    subtitle: 'راهکارهای جامع انرژی خورشیدی در مقیاس‌های مختلف',
    icon: SolarPanelIcon,
    items: [
      { slug: 'on-grid', title: 'نیروگاه آنگرید (متصل به شبکه)', img: IMAGES.solarRoof, desc: 'سیستم‌های متصل به شبکه سراسری برق با قابلیت تزریق انرژی مازاد. مناسب برای منازل، مجتمع‌ها و صنایع.' },
      { slug: 'off-grid', title: 'نیروگاه آفگرید (منفصل از شبکه)', img: IMAGES.battery, desc: 'سیستم‌های مستقل با باتری ذخیره‌ساز، مناسب برای مناطق دورافتاده، ویلاها و مکان‌های بدون دسترسی به شبکه.' },
      { slug: 'hybrid', title: 'نیروگاه هیبریدی', img: IMAGES.hybrid, desc: 'ترکیب هوشمند سیستم آنگرید و آفگرید با مدیریت خودکار انرژی. بهترین گزینه برای تأمین برق در هر شرایطی.' },
      { slug: 'large-scale', title: 'نیروگاه مقیاس بزرگ', img: IMAGES.largeScale, desc: 'طراحی و اجرای نیروگاه‌های خورشیدی مگاواتی برای صنایع، شهرک‌ها و مزارع خورشیدی با استانداردهای جهانی.' },
    ],
  },
  {
    title: 'مطالعات و آزمایشات ژئوتکنیک و بتن',
    subtitle: 'خدمات تخصصی فنی و مهندسی برای پروژه‌های نیروگاهی',
    icon: DrillIcon,
    items: [
      { slug: 'geotech', title: 'مطالعات ژئوتکنیک', img: IMAGES.geotech, desc: 'بررسی و تعیین نوع خاک، ظرفیت باربری، سطح آب زیرزمینی و ارائه توصیه‌های فنی برای فونداسیون سازه‌ها.' },
      { slug: 'concrete', title: 'آزمایشات بتن', img: IMAGES.concrete, desc: 'انجام کلیه آزمایشات استاندارد بتن شامل مقاومت فشاری، کششی، دوام و آزمایش‌های غیرمخرب برای تضمین کیفیت.' },
    ],
  },
]

export default function ServicesPage() {
  const ref = useScrollReveal()

  return (
    <div className="services-page reveal" ref={ref}>
      <div className="services-page-hero">
        <img src={IMAGES.solarField} alt="نیروگاه خورشیدی" />
        <div className="services-page-hero-overlay">
          <h1>خدمات تخصصی ابر انرژی</h1>
          <p>از طراحی تا اجرا — تمام خدمات مورد نیاز برای پروژه خورشیدی شما</p>
        </div>
      </div>

      {categories.map((cat, ci) => (
        <div key={ci} className="service-category">
          <div className="cat-header">
            <cat.icon />
            <div>
              <h2>{cat.title}</h2>
              <p>{cat.subtitle}</p>
            </div>
          </div>
          <div className="cat-items">
            {cat.items.map((item, ii) => (
              <Link to={`/services/${item.slug}`} key={ii} className="cat-item-card has-image" style={{ '--i': ii }}>
                <div className="cat-item-img">
                  <img src={item.img} alt={item.title} loading="lazy" />
                </div>
                <div className="cat-item-body">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <span className="cat-item-link">جزئیات بیشتر ←</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
