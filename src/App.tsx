import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import RobotsPage from './pages/RobotsPage';
import RobotDetailPage from './pages/RobotDetailPage';
import MembershipPage from './pages/MembershipPage';
import MemberDetailPage from './pages/MemberDetailPage';
import ImpactPage from './pages/ImpactPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import DonatePage from './pages/DonatePage';
import DemoPage from './pages/DemoPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white text-zinc-900">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/robots" element={<RobotsPage />} />
            <Route path="/robots/:slug" element={<RobotDetailPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/membership/:memberSlug" element={<MemberDetailPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/category/:categorySlug" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/demo" element={<DemoPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}
