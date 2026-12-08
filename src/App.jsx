import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Features from "./pages/Features.jsx";
import Pricing from "./pages/Pricing.jsx";
import Download from "./pages/Download.jsx";
import Contact from "./pages/Contact.jsx";
import Blog from "./pages/Blog.jsx";
import Login from "./pages/Login.jsx";
import BookNow from "./pages/BookNow.jsx";
import AITools from "./pages/AITools.jsx";
import Marketing from "./pages/Marketing.jsx";
import WebDevelopment from "./pages/WebDevelopment";
import GraphicDesigning from "./pages/GraphicDesigning";
import FeaturedBlogs from "./pages/FeaturedBlogs";













import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import "./App.css";

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="app-shell">
      {!isAdminRoute && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/download" element={<Download />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/login" element={<Login />} />
          <Route path="/book-now" element={<BookNow />} />
          <Route path="/ai-tools" element={<AITools />} />
          <Route path="/digital-marketing" element={<Marketing />} />
          <Route path="/web-development" element={<WebDevelopment />} />
          <Route path="/graphic-designing" element={<GraphicDesigning />} />

          <Route path="/featured-blogs" element={<FeaturedBlogs />} />




          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard section="overview" />} />
          <Route path="/admin/contacts" element={<AdminDashboard section="contacts" />} />
          <Route path="/admin/inquiries" element={<AdminDashboard section="inquiries" />} />
          <Route path="/admin/blogs" element={<AdminDashboard section="blogs" />} />

          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </div>
  );
}
