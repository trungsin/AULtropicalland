import { Link } from 'react-router-dom'

export function Cta() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Cùng Tạo Nên Điều Đặc Biệt</h2>
        <p className="text-lg md:text-xl text-primary-foreground/90 font-body max-w-2xl mx-auto mb-8">Sẵn sàng thảo luận về dự án kiến trúc, quy hoạch đô thị hoặc cảnh quan tiếp theo của bạn? Đội ngũ của chúng tôi sẵn sàng giúp biến tầm nhìn của bạn thành hiện thực.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary hover:bg-white/90 font-body font-medium rounded-sm transition-fast">Liên Hệ</Link>
          <Link to="/portfolio" className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white hover:bg-white/10 font-body font-medium rounded-sm transition-fast">Xem Dự Án</Link>
        </div>
      </div>
    </section>
  )
}

export default Cta
