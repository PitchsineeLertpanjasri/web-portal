import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Experiences from './pages/Experiences'
import ProjectsPage from './pages/ProjectsPage'
import Certificates from './pages/Certificates'
import Navbar from './components/Navbar'

//try edit
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen overflow-x-hidden bg-purple-50 text-slate-900">
        <Navbar />
        <main className="mx-auto min-h-screen max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/experiences" element={<Experiences />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/certificates" element={<Certificates />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
