import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import ProfileSetup from './pages/ProfileSetup'
import PasswordCheck from './pages/PasswordCheck'
import ComparisonView from './pages/ComparisonView'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight:'100vh', display:'flex', flexDirection:'column', background:'#fdf6ee' }}>
        <Header />
        <div style={{ flex:1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/profile" element={<ProfileSetup />} />
            <Route path="/check" element={<PasswordCheck />} />
            <Route path="/compare" element={<ComparisonView />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
