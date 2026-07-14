import { Routes, Route, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import ServicesPage from './components/ServicesPage'
import ServiceDetail from './components/ServiceDetail'
import Calculator from './components/Calculator'
import About from './components/About'
import AboutPage from './components/AboutPage'
import Blog from './components/Blog'
import BlogDetail from './components/BlogDetail'
import Contact from './components/Contact'
import Footer from './components/Footer'
import UserPanel from './components/UserPanel'
import AdminDashboard from './components/AdminDashboard'
import Particles from './components/Particles'
import ScrollProgress from './components/ScrollProgress'
import Gallery from './components/Gallery'

function Home() {
  return (
    <>
      <Particles />
      <Hero />
      <Services />
      <Gallery />
      <Calculator />
      <About />
      <Blog />
      <Contact />
    </>
  )
}

function NotFound() {
  return (
    <div className="not-found">
      <h1>۴۰۴</h1>
      <p>صفحه‌ای که دنبال آن هستید یافت نشد</p>
      <Link to="/" className="btn-primary">بازگشت به خانه</Link>
    </div>
  )
}

export default function App() {
  return (
    <div className="app">
      <ScrollProgress />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/calculator" element={<Calculator standalone />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/panel" element={<UserPanel />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
