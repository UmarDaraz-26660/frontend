import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen" style={{ overflowX: 'hidden' }}>
        <Sidebar />
        <div className="flex-grow pl-[60px]" style={{ overflowX: 'hidden', minWidth: 0 }}>
          <Navbar />
          <main className="w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/contact-us" element={<ContactUs />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
      <FloatingButtons />
    </Router>
  );
}

export default App;
