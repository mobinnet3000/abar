import { useParams, Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import { SolarPanelIcon, DrillIcon, GridIcon, BatteryIcon, HybridIcon, ConcreteIcon } from './icons'
import IMAGES from '../images'

const serviceImages = {
  'on-grid': IMAGES.solarRoof,
  'off-grid': IMAGES.battery,
  hybrid: IMAGES.hybrid,
  'large-scale': IMAGES.largeScale,
  geotech: IMAGES.geotech,
  concrete: IMAGES.concrete,
}

const allServices = {
  'on-grid': {
    title: 'نیروگاه آنگرید (متصل به شبکه)',
    category: 'نیروگاه‌های خورشیدی',
    icon: GridIcon,
    desc: 'سیستم‌های متصل به شبکه سراسری برق با قابلیت تزریق انرژی مازاد به شبکه. این نیروگاه‌ها نیازی به باتری ندارند و در طول روز برق تولید کرده و مازاد آن به شبکه فروخته می‌شود.',
    features: ['کاهش قبوض برق تا ۹۰٪', 'درآمدزایی از فروش برق به شبکه', 'نیاز به فضای کمتر نسبت به آفگرید', 'تأمین برق در ساعات روز', 'عمر مفید بالای ۲۵ سال', 'کاهش هزینه‌های نگهداری'],
    tech: ['پنل خورشیدی مونوکریستال', 'اینورتر متصل به شبکه (Grid-tie)', 'ساختار فلزی گالوانیزه', 'سیستم مانیتورینگ هوشمند'],
    suitable: 'منازل مسکونی، مجتمع‌های تجاری، سوله‌های صنعتی، دفاتر کار',
  },
  'off-grid': {
    title: 'نیروگاه آفگرید (منفصل از شبکه)',
    category: 'نیروگاه‌های خورشیدی',
    icon: BatteryIcon,
    desc: 'سیستم کاملاً مستقل از شبکه برق با باتری ذخیره‌ساز. مناسب برای مکان‌هایی که به شبکه دسترسی ندارند یا هزینه اتصال به شبکه بسیار بالاست.',
    features: ['استقلال کامل از شبکه برق', 'مناسب مناطق دورافتاده', 'ذخیره انرژی برای مصرف شبانه', 'قابلیت توسعه‌پذیری', 'بدون نیاز به مجوزهای شبکه', 'آماده بهره‌برداری بلافاصله'],
    tech: ['پنل خورشیدی + شارژکنترلر', 'باتری لیتیوم یا سرب اسید', 'اینورتر آفگرید', 'سیستم مدیریت باتری (BMS)'],
    suitable: 'ویلاها، باغ‌ها، مناطق روستایی، کارگاه‌های دورافتاده',
  },
  hybrid: {
    title: 'نیروگاه هیبریدی',
    category: 'نیروگاه‌های خورشیدی',
    icon: HybridIcon,
    desc: 'ترکیب هوشمند سیستم آنگرید و آفگرید با مدیریت خودکار انرژی. بهترین گزینه برای اطمینان از تأمین برق در هر شرایطی — هم از شبکه و هم از باتری استفاده می‌کند.',
    features: ['تأمین برق ۲۴ ساعته مطمئن', 'مدیریت هوشمند مصرف', 'پشتیبان‌گیری خودکار', 'فروش برق مازاد به شبکه', 'کاهش مصرف سوخت ژنراتور', 'بازگشت سرمایه سریع‌تر'],
    tech: ['اینورتر هیبریدی دوطرفه', 'باتری لیتیوم', 'کنترلر هوشمند MPPT', 'سیستم مانیتورینگ آنلاین'],
    suitable: 'صنایع حساس، بیمارستان‌ها، مراکز داده، مجتمع‌های بزرگ',
  },
  'large-scale': {
    title: 'نیروگاه مقیاس بزرگ',
    category: 'نیروگاه‌های خورشیدی',
    icon: SolarPanelIcon,
    desc: 'طراحی و اجرای نیروگاه‌های خورشیدی مگاواتی برای صنایع، شهرک‌ها و مزارع خورشیدی با بالاترین استانداردهای جهانی و تضمین بازدهی.',
    features: ['ظرفیت از ۱ مگاوات تا ۵۰ مگاوات', 'طراحی مهندسی دقیق', 'استفاده از trackerهای خورشیدی', 'پشتیبانی فنی دائمی', 'گارانتی ۵ ساله', 'کمک به دریافت مجوزهای لازم'],
    tech: ['تراکر دو محوره', 'اینورترهای مرکزی', 'ترانسفورماتور MV', 'سیستم SCADA'],
    suitable: 'زمین‌های وسیع، شهرک‌های صنعتی، سرمایه‌گذاران انرژی',
  },
  geotech: {
    title: 'مطالعات ژئوتکنیک',
    category: 'ژئوتکنیک و بتن',
    icon: DrillIcon,
    desc: 'بررسی و تعیین نوع خاک، ظرفیت باربری، سطح آب زیرزمینی و ارائه توصیه‌های فنی برای فونداسیون سازه‌های نیروگاه. این مطالعات از نشست و آسیب به سازه‌ها جلوگیری می‌کند.',
    features: ['شناسایی کامل لایه‌های خاک', 'تعیین ظرفیت باربری مجاز', 'تحلیل پایداری شیروانی', 'بررسی سطح آب زیرزمینی', 'پیشنهاد نوع فونداسیون', 'مطابقت با استاندارد ASTM و BS'],
    tech: ['حفاری مکانیکی', 'SPT و CPT', 'آزمایش برش مستقیم', 'سه محوری'],
    suitable: 'تمامی پروژه‌های نیروگاهی قبل از ساخت',
  },
  concrete: {
    title: 'آزمایشات بتن',
    category: 'ژئوتکنیک و بتن',
    icon: ConcreteIcon,
    desc: 'انجام کلیه آزمایشات استاندارد بتن شامل مقاومت فشاری، کششی، دوام و آزمایش‌های غیرمخرب برای تضمین کیفیت سازه‌های بتنی در پروژه‌های نیروگاهی.',
    features: ['آزمایش مقاومت فشاری', 'آزمایش مقاومت خمشی و کششی', 'آزمایش دوام (تعیین درصد جذب آب)', 'آزمایش غیرمخرب (Ultrasonic)', 'آزمایش اسلامپ و کارایی', 'کنترل کیفیت بتن سخت شده'],
    tech: ['دستگاه جک بتن شکن', 'اولتراسونیک', 'چکش اشمیت', 'میکروسکوپ الکترونی'],
    suitable: 'تمامی سازه‌های بتنی پروژه‌ها',
  },
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const ref = useScrollReveal()
  const service = allServices[slug]

  if (!service) {
    return (
      <div className="not-found"><h1>۴۰۴</h1><p>خدمت مورد نظر یافت نشد</p>
        <Link to="/services" className="btn-primary">بازگشت به خدمات</Link></div>
    )
  }

  const Icon = service.icon

  return (
    <div className="service-detail-page reveal" ref={ref}>
      <Link to="/services" className="back-link">← بازگشت به خدمات</Link>

      <div className="sd-hero">
        <img src={serviceImages[slug]} alt={service.title} />
        <div className="sd-hero-overlay">
          <span className="sd-badge">{service.category}</span>
          <h1>{service.title}</h1>
        </div>
      </div>

      <div className="sd-header">
        <Icon />
        <div>
          <p>{service.desc}</p>
        </div>
      </div>

      <div className="sd-section">
        <h2>مشخصات فنی</h2>
        <div className="sd-tech">
          {service.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
        </div>
      </div>

      <div className="sd-section">
        <h2>ویژگی‌ها</h2>
        <div className="sd-features">
          {service.features.map(f => <div key={f} className="feature-item">✓ {f}</div>)}
        </div>
      </div>

      <div className="sd-section">
        <h2>مناسب برای</h2>
        <p className="sd-suitable">{service.suitable}</p>
      </div>

      <div className="sd-cta">
        <Link to="/contact" className="btn-primary">درخواست مشاوره</Link>
        <Link to="/calculator" className="btn-ghost">محاسبه هزینه</Link>
      </div>
    </div>
  )
}
