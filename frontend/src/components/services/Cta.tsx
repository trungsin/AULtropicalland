import { Button } from '@/components/ui/button'

export function Cta() {
  return (
    <section className="py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Sẵn Sàng Bắt Đầu Dự Án?</h2>
        <p className="text-lg md:text-xl text-primary-foreground/90 font-body max-w-2xl mx-auto mb-8">Đặt lịch tư vấn để thảo luận về yêu cầu, tiến độ và ngân sách của bạn. Chúng tôi sẽ cung cấp đề xuất chi tiết phù hợp với nhu cầu của bạn.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-medium">Đặt Lịch Tư Vấn</Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-medium">Xem Danh Mục Dự Án</Button>
        </div>
      </div>
    </section>
  )
}

export default Cta
