import { useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import { sendContact } from '../api'

export default function Contact() {
  const ref = useScrollReveal()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await sendContact(form)
      setSent(true)
      setForm({ name: '', email: '', phone: '', message: '' })
    } catch {}
  }

  return (
    <section className="contact-section reveal" ref={ref}>
      <h2 className="section-label">تماس با ما</h2>
      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" placeholder="نام و نام خانوادگی" value={form.name} onChange={handleChange} required />
          <input name="email" type="email" placeholder="ایمیل" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="تلفن (اختیاری)" value={form.phone} onChange={handleChange} />
          <textarea name="message" rows={5} placeholder="پیام شما" value={form.message} onChange={handleChange} required />
          <button type="submit" className="btn-primary">{sent ? '✓ ارسال شد' : 'ارسال پیام'}</button>
        </form>
        <div className="contact-info">
          <div><strong>📍 آدرس</strong><span>تهران، ایران</span></div>
          <div><strong>📞 تلفن</strong><span>۰۲۱-۱۲۳۴۵۶۷۸</span></div>
          <div><strong>✉️ ایمیل</strong><span>info@eberenergy.ir</span></div>
        </div>
      </div>
    </section>
  )
}
