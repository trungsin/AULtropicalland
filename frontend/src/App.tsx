import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Toaster } from '@/components/ui/toaster'
import { Toaster as Sonner } from '@/components/ui/sonner'
import { RequireAdmin } from '@/lib/auth'
import { staticProjects } from '@/data/static-projects'
import HomePage from '@/pages/Index'
import About from '@/pages/About'
import Services from '@/pages/Services'
import Portfolio from '@/pages/Portfolio'
import PortfolioStaticDetail from '@/pages/PortfolioStaticDetail'
import ProjectDetail from '@/pages/ProjectDetail'
import Contact from '@/pages/Contact'
import News from '@/pages/News'
import NewsDetail from '@/pages/NewsDetail'
import Auth from '@/pages/Auth'
import NotFound from '@/pages/NotFound'
import LegalPage from '@/components/legal/LegalPage'
import { privacyPolicy } from '@/data/legal/privacy-policy'
import { termsOfService } from '@/data/legal/terms-of-service'
import Dashboard from '@/pages/admin/Dashboard'
import AdminContent from '@/pages/admin/Content'
import AdminProjects from '@/pages/admin/Projects'
import AdminPosts from '@/pages/admin/Posts'
import AdminServices from '@/pages/admin/Services'
import AdminSettings from '@/pages/admin/Settings'

function SiteLayout() {
  const { pathname } = useLocation()
  const staticProjectId = /^\/portfolio\/([^/]+)\/?$/.exec(pathname)?.[1]
  // The original missing-static-project state renders without either shared chrome.
  if (staticProjectId && !staticProjects.some(project => project.id === staticProjectId)) return <Outlet />
  return <div className="min-h-screen"><Header /><Outlet /><Footer /></div>
}

function AdminLayout() {
  return <RequireAdmin><Outlet /></RequireAdmin>
}

export default function App() {
  return <BrowserRouter>
    <Toaster />
    <Sonner />
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="portfolio/:projectId" element={<PortfolioStaticDetail />} />
        <Route path="project/:projectId" element={<ProjectDetail />} />
        <Route path="tin-tuc" element={<News />} />
        <Route path="tin-tuc/:slug" element={<NewsDetail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="chinh-sach-bao-mat" element={<LegalPage document={privacyPolicy} />} />
        <Route path="dieu-khoan-dich-vu" element={<LegalPage document={termsOfService} />} />
        <Route path="auth" element={<Auth />} />
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="posts" element={<AdminPosts />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
}
