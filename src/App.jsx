import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import Sidebar from './components/Sidebar';
import Blogs from './pages/Blogs';
import Gallery from './pages/Gallery';
import PhotoGallery from './pages/PhotoGallery';
import VideoGallery from './pages/VideoGallery';
import BlogDetail from './pages/BlogDetail';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import SofaSet from './pages/SofaSet';
import Bed from './pages/Bed';
import DiningTable from './pages/DiningTable';
import { QuoteProvider } from './context/QuoteContext';
import QuoteModal from './components/QuoteModal';

function App() {
  return (
    <QuoteProvider>
      <Router>
        <div className="flex flex-col min-h-screen" style={{ overflowX: 'hidden' }}>
          <Sidebar />
          <div className="flex-grow pl-0 lg:pl-[60px]" style={{ overflowX: 'hidden', minWidth: 0 }}>
            <Navbar />
            <main className="w-full">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/contact-us" element={<ContactUs />} />
                <Route path="/blogs" element={<Blogs />} />
                <Route path="/blog/:id" element={<BlogDetail />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:serviceId" element={<ServiceDetail />} />
                <Route path="/office-interior-designer" element={<ServiceDetail />} />
                
                <Route path="/sofa-set" element={<SofaSet />} />
                <Route path="/sofa-set/:serviceId" element={<ServiceDetail />} />
                
                <Route path="/bed" element={<Bed />} />
                <Route path="/bed/:serviceId" element={<ServiceDetail />} />
                
                <Route path="/dining-table" element={<DiningTable />} />
                <Route path="/dining-table/:serviceId" element={<ServiceDetail />} />

                <Route path="/gallery" element={<PhotoGallery />} />
                <Route path="/photo-gallery" element={<PhotoGallery />} />
                <Route path="/video-gallery" element={<VideoGallery />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </div>
        <FloatingButtons />
        <QuoteModal />
      </Router>
    </QuoteProvider>
  );
}

export default App;

