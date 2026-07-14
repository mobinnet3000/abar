import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { calculate } from '../api'
import IMAGES from '../images'

export default function Calculator({ standalone = false }) {
  const ref = useScrollReveal()
  const [form, setForm] = useState({ daily_consumption: '', system_voltage: 48, backup_days: 2, sun_hours: 5 })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const token = localStorage.getItem('token')
      const res = await calculate(form, token)
      setResult(res.data)
    } catch { setResult(null) }
    setLoading(false)
  }

  return (
    <section className="calculator-section reveal" ref={ref}>
      {standalone && (
        <div className="calc-hero">
          <img src={IMAGES.solarField} alt="محاسبه‌گر نیروگاه خورشیدی" />
          <div className="calc-hero-overlay">
            <h1>محاسبه‌گر نیروگاه خورشیدی آفگرید</h1>
            <p>ظرفیت مورد نیاز، هزینه و بازگشت سرمایه پروژه خود را در چند ثانیه محاسبه کنید</p>
          </div>
        </div>
      )}
      {!standalone && <h2 className="section-label">محاسبه‌گر نیروگاه آفگرید</h2>}
      <div className="calc-layout">
        <form className="calc-form" onSubmit={handleSubmit}>
          <label>مصرف روزانه (کیلووات ساعت)
            <input name="daily_consumption" type="number" value={form.daily_consumption} onChange={handleChange} required placeholder="مثلاً ۱۰" />
          </label>
          <label>ولتاژ سیستم (ولت)
            <select name="system_voltage" value={form.system_voltage} onChange={handleChange}>
              <option value={24}>۲۴</option><option value={48}>۴۸</option>
            </select>
          </label>
          <label>روزهای پشتیبان (بدون آفتاب)
            <input name="backup_days" type="number" value={form.backup_days} onChange={handleChange} min={1} max={7} />
          </label>
          <label>ساعت آفتابی مفید روزانه
            <input name="sun_hours" type="number" value={form.sun_hours} onChange={handleChange} step="0.5" />
          </label>
          <button type="submit" className="btn-primary calc-btn" disabled={loading}>
            {loading ? 'در حال محاسبه...' : 'محاسبه کن'}
          </button>
        </form>

        {result ? (
          <div className="calc-result">
            <h3>نتیجه محاسبه</h3>
            <div className="result-grid">
              <div><span>ظرفیت باتری</span><strong>{result.battery_capacity_ah} Ah</strong></div>
              <div><span>تعداد باتری</span><strong>{result.battery_count}</strong></div>
              <div><span>ظرفیت پنل</span><strong>{result.panel_capacity_kw} kW</strong></div>
              <div><span>ظرفیت اینورتر</span><strong>{result.inverter_capacity_kw} kW</strong></div>
              <div className="highlight"><span>هزینه تقریبی</span><strong>{result.total_cost.toLocaleString()} تومان</strong></div>
              <div className="highlight"><span>صرفه‌جویی سالانه</span><strong>{result.annual_savings.toLocaleString()} تومان</strong></div>
              <div className="roi"><span>بازگشت سرمایه</span><strong>{result.roi_years} سال</strong></div>
            </div>
          </div>
        ) : (
          <div className="calc-placeholder">
            <img src={IMAGES.solarInstall} alt="نیروگاه خورشیدی" />
            <div className="calc-placeholder-overlay">
              <p>مقادیر را وارد کنید تا نتیجه محاسبه اینجا نمایش داده شود</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
