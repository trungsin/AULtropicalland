import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import logo from '@/assets/aul-logo.jpg'

const links = [
  { href: '/', label: 'Trang Chủ' },
  { href: '/about', label: 'Về Chúng Tôi' },
  { href: '/services', label: 'Dịch Vụ' },
  { href: '/portfolio', label: 'Dự Án' },
  { href: '/tin-tuc', label: 'Tin Tức' },
  { href: '/contact', label: 'Liên Hệ' },
]

// Detail pages highlight their section: /portfolio/:id and /project/:id → "Dự Án", /tin-tuc/:slug → "Tin Tức".
const isActive = (href: string, pathname: string) =>
  href === '/' ? pathname === '/' : pathname.startsWith(href) || (href === '/portfolio' && pathname.startsWith('/project/'))

// Active item gets the former "Liên Hệ" button look (primary background); others stay plain links.
const itemClass = (active: boolean) => cn(
  'font-body font-medium rounded-md transition-fast',
  active ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'text-muted-foreground hover:text-primary',
)

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3" onClick={() => setMenuOpen(false)}>
            <img src={logo} alt="A.U.L Tropical Land" className="h-12 w-auto" />
          </Link>
          <div className="hidden md:flex items-center gap-2">
            {links.map(link => {
              const active = isActive(link.href, pathname)
              return <Link key={link.href} to={link.href} aria-current={active ? 'page' : undefined} className={cn(itemClass(active), 'text-sm px-4 py-2')}>{link.label}</Link>
            })}
          </div>
          <button type="button" aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)} className="md:hidden p-2 hover:bg-muted rounded-lg transition-fast">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-2">
              {links.map(link => {
                const active = isActive(link.href, pathname)
                return <Link key={link.href} to={link.href} aria-current={active ? 'page' : undefined} onClick={() => setMenuOpen(false)} className={cn(itemClass(active), 'text-base px-4 py-2')}>{link.label}</Link>
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Header
