import { useState } from 'react'
import { LandingPage } from '@/components/LandingPage'
import AdminPanel from '@/routes/admin'
import AdminLogin from '@/routes/admin-login'
import { getToken } from '@/lib/auth'

type Page = 'home' | 'admin-login' | 'admin'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    if (window.location.hash === '#/admin') {
      return getToken() ? 'admin' : 'admin-login'
    }
    if (window.location.hash === '#/admin/login') {
      return 'admin-login'
    }
    return 'home'
  })

  const handleNavigate = (page: Page) => {
    setCurrentPage(page)
    if (page === 'home') {
      window.location.hash = '#/'
    } else if (page === 'admin-login') {
      window.location.hash = '#/admin/login'
    } else if (page === 'admin') {
      window.location.hash = '#/admin'
    }
  }

  // Handle hash changes
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash
    if (hash === '#/admin') {
      setCurrentPage(getToken() ? 'admin' : 'admin-login')
    } else if (hash === '#/admin/login') {
      setCurrentPage('admin-login')
    } else {
      setCurrentPage('home')
    }
  })

  if (currentPage === 'admin-login') {
    return <AdminLogin onSuccess={() => handleNavigate('admin')} />
  }

  if (currentPage === 'admin') {
    if (!getToken()) {
      return <AdminLogin onSuccess={() => handleNavigate('admin')} />
    }
    return <AdminPanel onLogout={() => handleNavigate('home')} />
  }

  return <LandingPage onAdminClick={() => handleNavigate('admin-login')} />
}
