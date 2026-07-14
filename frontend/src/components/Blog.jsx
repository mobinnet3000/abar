import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useScrollReveal from '../hooks/useScrollReveal'
import { getPosts } from '../api'
import IMAGES from '../images'

const blogImages = [IMAGES.blogSolar, IMAGES.blogRoi, IMAGES.blogGeo]

const fallback = [
  { id: 1, title: 'راهنمای انتخاب سیستم خورشیدی مناسب', excerpt: 'نکات کلیدی برای انتخاب بهترین سیستم خورشیدی', slug: 'solar-guide' },
  { id: 2, title: 'محاسبه بازگشت سرمایه نیروگاه خورشیدی', excerpt: 'روش محاسبه دقیق ROI برای سرمایه‌گذاری در نیروگاه‌ها', slug: 'roi-calculator' },
  { id: 3, title: 'اهمیت مطالعات ژئوتکنیک در نیروگاه‌ها', excerpt: 'چرا آزمایشات ژئوتکنیک قبل از احداث نیروگاه ضروری است', slug: 'geotech-importance' },
]

export default function Blog() {
  const ref = useScrollReveal()
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPosts()
      .then(r => { setPosts(r.data); setLoading(false) })
      .catch(() => { setPosts(fallback); setLoading(false) })
  }, [])

  return (
    <section className="blog-section reveal" ref={ref}>
      <h2 className="section-label">مقالات آموزشی</h2>
      {loading ? (
        <div className="loading-spinner" />
      ) : (
        <div className="blog-grid">
          {posts.map((p, i) => (
            <Link to={`/blog/${p.slug}`} key={p.id} className="blog-card" style={{ '--i': i }}>
              <div className="blog-card-img">
                <img src={p.image || blogImages[i % blogImages.length]} alt={p.title} loading="lazy" />
              </div>
              <div className="blog-card-body">
                <div className="blog-meta">مقالات آموزشی</div>
                <h3>{p.title}</h3>
                <p>{p.excerpt}</p>
                <span className="blog-readmore">مشاهده مقاله ←</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}
