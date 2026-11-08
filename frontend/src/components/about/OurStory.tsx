import { useSetting } from '@/lib/settings'
import type { OurStoryContent } from '@/types'

const defaultStory: OurStoryContent = {
  title: 'Câu Chuyện Của Chúng Tôi',
  paragraphs: [
    'A.U.L Tropical Land được thành lập với tầm nhìn chuyển đổi môi trường xây dựng thông qua sự tích hợp liền mạch của Kiến trúc, Quy hoạch đô thị và Thiết kế cảnh quan. Cách tiếp cận đa ngành của chúng tôi đảm bảo mỗi dự án đều toàn diện, bền vững và phù hợp với ngữ cảnh.',
    'Có trụ sở tại Việt Nam, chúng tôi mang đến sự hiểu biết sâu sắc về các nguyên tắc thiết kế khí hậu nhiệt đới kết hợp với các phương pháp hay nhất quốc tế. Danh mục dự án của chúng tôi trải dài từ cấp I đến cấp III, mỗi dự án được thực hiện với cùng mức độ cam kết và xuất sắc chuyên nghiệp.',
    'Điều làm nên sự khác biệt của chúng tôi là sự kết hợp giữa kinh nghiệm chuyên môn và công nghệ thiết kế hiện đại. Mỗi dự án được triển khai với bộ công cụ phù hợp, từ hồ sơ kỹ thuật, mô hình BIM đến diễn họa 3D, đảm bảo độ chính xác, cộng tác hiệu quả và trình bày ấn tượng.',
  ],
  image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
}

export function OurStory() {
  const story = useSetting('our_story_content', defaultStory)
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground">{story.title}</h2>
            <div className="space-y-4 text-base text-muted-foreground font-body leading-relaxed">
              {story.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </div>
          <div className="relative animate-fade-in-delayed">
            <img src={story.image} alt={story.title} className="w-full h-[500px] object-cover rounded-sm shadow-lg" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default OurStory
