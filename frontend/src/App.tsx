import LandingPage from './pages/LandingPage'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Form from './components/ui/ContactForm';

function App() {
  return (
    <Router>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/contact" element={<Form />} />
    </Routes>
  </Router>
  )
}

export default App
