import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSetting } from '@/lib/settings'
import type { ContactContent } from '@/types'

const defaultContact: ContactContent = {
  addresses: [{ title: 'Văn Phòng Chính', address: 'Việt Nam' }],
  phone: '+84 XXX XXX XXX',
  email: 'info@aul-tropical.com',
}

// Footer link columns; every entry points to a real page (previously "#").
const services = [
  { label: 'Kiến Trúc', to: '/services' },
  { label: 'Quy Hoạch Đô Thị', to: '/services' },
  { label: 'Thiết Kế Cảnh Quan', to: '/services' },
  { label: 'Hạ Tầng Kỹ Thuật', to: '/services' },
  { label: 'Tư Vấn Trọn Gói', to: '/services' },
]
const company = [
  { label: 'Về Chúng Tôi', to: '/about' },
  { label: 'Dự Án', to: '/portfolio' },
  { label: 'Tin Tức', to: '/tin-tuc' },
  { label: 'Quy Trình', to: '/services' },
  { label: 'Tuyển Dụng', to: '/contact' },
  { label: 'Liên Hệ', to: '/contact' },
]
const linkClass = 'text-sm text-primary-foreground/80 hover:text-primary-foreground transition-fast font-body'

export function Footer() {
  const contact = useSetting('contact_content', defaultContact)
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <h2 className="text-2xl font-heading font-bold text-primary-foreground mb-6">AULTropicalLand</h2>
            <p className="text-sm text-primary-foreground/80 font-body leading-relaxed">Dịch vụ kiến trúc, quy hoạch đô thị và thiết kế cảnh quan chuyên nghiệp</p>
          </div>
          <div>
            <h4 className="text-base font-heading font-semibold mb-4">Dịch Vụ</h4>
            <ul className="space-y-3">
              {services.map(item => <li key={item.label}><Link to={item.to} className={linkClass}>{item.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-base font-heading font-semibold mb-4">Công Ty</h4>
            <ul className="space-y-3">
              {company.map(item => <li key={item.label}><Link to={item.to} className={linkClass}>{item.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-base font-heading font-semibold mb-4">Liên Hệ</h4>
            <ul className="space-y-4">
              {(contact.addresses ?? defaultContact.addresses).map((item, index) => (
                <li key={`${item.title}-${index}`} className="flex items-start">
                  <MapPin className="w-4 h-4 mr-3 mt-1 flex-shrink-0" />
                  <div><span className="text-xs text-primary-foreground font-body font-medium block mb-0.5">{item.title}</span>
                    <span className="text-sm text-primary-foreground/80 font-body">{item.address}</span></div>
                </li>
              ))}
              <li className="flex items-start"><Phone className="w-4 h-4 mr-3 mt-1 flex-shrink-0" /><span className="text-sm text-primary-foreground/80 font-body">{contact.phone}</span></li>
              <li className="flex items-start"><Mail className="w-4 h-4 mr-3 mt-1 flex-shrink-0" /><span className="text-sm text-primary-foreground/80 font-body">{contact.email}</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60 font-body">© 2024 A.U.L Tropical Land. All rights reserved.</p>
            <div className="flex gap-6">
              <Link to="/chinh-sach-bao-mat" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-fast font-body">Chính Sách Bảo Mật</Link>
              <Link to="/dieu-khoan-dich-vu" className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-fast font-body">Điều Khoản Dịch Vụ</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
