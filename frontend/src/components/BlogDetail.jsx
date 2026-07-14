import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { getPost } from '../api'
import IMAGES from '../images'

const blogImageMap = {
  'solar-guide': IMAGES.blogSolar,
  'roi-calculator': IMAGES.blogRoi,
  'geotech-importance': IMAGES.blogGeo,
}

const fallbackPosts = {
  'solar-guide': {
    title: 'راهنمای انتخاب سیستم خورشیدی مناسب',
    excerpt: 'نکات کلیدی برای انتخاب بهترین سیستم خورشیدی',
    content: 'برای انتخاب سیستم خورشیدی مناسب باید به عواملی مانند میزان مصرف روزانه (بر اساس قبض برق)، فضای موجود برای نصب پنل‌ها، بودجه در نظر گرفته شده و نوع کاربرد توجه کرد.\n\nسیستم‌های آنگرید برای مناطق دارای شبکه برق مناسب‌ترین گزینه هستند. این سیستم‌ها نیازی به باتری ندارند و مازاد تولید به شبکه فروخته می‌شود.\n\nسیستم‌های آفگرید برای مناطق دورافتاده بدون دسترسی به شبکه ایده‌آل هستند. با وجود هزینه اولیه بالاتر به دلیل نیاز به باتری، استقلال کامل از شبکه را فراهم می‌کنند.\n\nسیستم‌های هیبریدی ترکیبی از هر دو هستند و با مدیریت هوشمند، بهترین بازدهی را در شرایط مختلف ارائه می‌دهند.',
    created_at: '۱۴۰۵/۰۳/۱۲',
  },
}

export default function BlogDetail() {
  const { slug } = useParams()
  const ref = useScrollReveal()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPost(slug)
      .then(r => { setPost(r.data); setLoading(false) })
      .catch(() => { setPost(fallbackPosts[slug] || null); setLoading(false) })
  }, [slug])

  if (loading) return <div className="loading-spinner" />

  if (!post) {
    return (
      <div className="not-found"><h1>۴۰۴</h1><p>مقاله مورد نظر یافت نشد</p>
        <Link to="/blog" className="btn-primary">بازگشت به مقالات</Link></div>
    )
  }

  return (
    <article className="blog-detail reveal" ref={ref}>
      <Link to="/blog" className="back-link">← بازگشت به مقالات</Link>
      <div className="blog-detail-img">
        <img src={post.image || blogImageMap[slug] || IMAGES.blogSolar} alt={post.title} />
      </div>
      <h1>{post.title}</h1>
      <div className="blog-detail-meta">{post.created_at}</div>
      <div className="blog-detail-content">
        {post.content.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
      </div>
      <div className="sd-cta">
        <Link to="/contact" className="btn-primary">درخواست مشاوره</Link>
        <Link to="/calculator" className="btn-ghost">محاسبه هزینه</Link>
      </div>
    </article>
  )
}
