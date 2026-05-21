import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import JoieLab from './pages/JoieReact/TheJoieLab_v2'
import StacyReact1 from './pages/StacyReact/StacyCovitz_v4'
import StacyReact2 from './pages/StacyReact2/StacyCovitz_v6'
import BilingualReact1 from './pages/BilingualReact/BilingualRoadmap_v1'
import BilingualReact2 from './pages/BilingualReact2/BilingualRoadmap_v2'
import Home from './pages/Home/Home'
import './index.css'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/joielab" element={<JoieLab />} />
          <Route path="/stacyreact1" element={<StacyReact1 />} />
          <Route path="/stacyreact2" element={<StacyReact2 />} />
          <Route path="/bilingualreact1" element={<BilingualReact1 />} />
          <Route path="/bilingualreact2" element={<BilingualReact2 />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
