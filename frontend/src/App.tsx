import { Routes, Route } from "react-router-dom";
import LandingPage from './pages/LandingPage';
import Form from './components/ui/ContactForm';
import AuthForm from './pages/auth';
import Community from './components/Community';
import Buy from './components/Buy';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth" element={<AuthForm />} />
      <Route path="/contact" element={<Form />} />
      <Route path="/explore" element={<Community />} />
      <Route path="/buy" element={<Buy />} />
    </Routes>
  );
}

export default App;
