import type {
  AboutContent,
  BimContent,
  ContactContent,
  CoreValue,
  HeroContent,
  OurStoryContent,
  TeamMember,
} from '@/types'

// Exact literal defaults from the original bundle's AdminContent component (/tmp/lov.js).
export const DEFAULT_HERO_CONTENT: HeroContent = {
  title: 'ARCHITECTURE.\nURBAN.\nLANDSCAPE.',
  subtitle: 'Tạo ra những không gian đặc biệt thông qua thiết kế sáng tạo và kỹ thuật chuyên sâu',
  buttonPrimary: 'Xem Dự Án',
  buttonSecondary: 'Tìm Hiểu Thêm',
}

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  title: 'Về A.U.L Tropical Land',
  description:
    'Tiên phong trong tương lai của kiến trúc, quy hoạch đô thị và thiết kế cảnh quan thông qua sự đổi mới, chuyên môn và công nghệ thiết kế hiện đại.',
  stats: [
    { value: '15+', label: 'Năm Kinh Nghiệm' },
    { value: '200+', label: 'Dự Án Hoàn Thành' },
    { value: '50+', label: 'Khách Hàng Hài Lòng' },
    { value: '100%', label: 'Ứng Dụng Công Nghệ Thiết Kế' },
  ],
}

export const DEFAULT_CONTACT_CONTENT: ContactContent = {
  title: 'Liên Hệ',
  description: 'Sẵn sàng bắt đầu dự án tiếp theo? Chúng tôi rất muốn được nghe từ bạn.',
  addresses: [
    { title: 'Văn Phòng Chính', address: '123 Đường Bạch Đằng, Quận Hải Châu, Thành Phố Đà Nẵng, Việt Nam' },
  ],
  phone: '+84 236 3XXX XXX',
  email: 'info@aul-tropical.com',
  emergencyPhone: '+84 90 XXX XXXX',
}

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Nguyễn Văn A',
    role: 'Kiến Trúc Sư Trưởng',
    specialty: 'Kiến Trúc & Điều Phối Hồ Sơ',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
  },
  {
    name: 'Trần Thị B',
    role: 'Quy Hoạch Sư',
    specialty: 'Quy Hoạch Tổng Thể & Phát Triển',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
  },
  {
    name: 'Lê Văn C',
    role: 'Kiến Trúc Sư Cảnh Quan',
    specialty: 'Thiết Kế Cảnh Quan & Bền Vững',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
  },
  {
    name: 'Phạm Thị D',
    role: 'Kỹ Sư Thiết Kế & Diễn Họa',
    specialty: 'CAD, BIM & Diễn Họa 3D',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
  },
]

// "Công nghệ & phần mềm" section (About page). Stored under setting key `bim_content`; the field names
// `revit` / `d5render` are kept for compatibility but now hold two software groups (design, visualization).
export const DEFAULT_BIM_CONTENT: BimContent = {
  sectionTitle: 'Công Nghệ & Phần Mềm Thiết Kế',
  sectionDescription: 'Kết hợp linh hoạt nhiều phần mềm chuyên ngành, lựa chọn công cụ phù hợp với đặc thù từng dự án',
  revit: {
    title: 'Thiết Kế & Hồ Sơ Kỹ Thuật',
    subtitle: 'AutoCAD · Revit (BIM) · SketchUp · Civil 3D',
    description: 'Từ bản vẽ 2D đến mô hình 3D và BIM, chúng tôi chọn công cụ theo quy mô và yêu cầu của từng hồ sơ:',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&q=80',
    features: [
      'Hồ sơ thiết kế cơ sở, kỹ thuật, thi công đúng quy chuẩn Việt Nam',
      'Mô hình BIM cho dự án cần phối hợp đa bộ môn (kiến trúc, kết cấu, MEP)',
      'Thiết kế hạ tầng, san nền, giao thông trên nền tảng chuyên dụng',
      'Bóc tách khối lượng và kiểm soát xung đột trước khi thi công',
      'Đồng bộ dữ liệu giữa các giai đoạn và các đơn vị tư vấn',
    ],
  },
  d5render: {
    title: 'Diễn Họa & Trình Bày',
    subtitle: 'Lumion · D5 Render · 3ds Max · Photoshop',
    description: 'Hình ảnh trực quan giúp chủ đầu tư và cơ quan quản lý hình dung rõ dự án trước khi triển khai:',
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80',
    features: [
      'Phối cảnh kiến trúc, quy hoạch và cảnh quan chân thực',
      'Video, flycam mô phỏng phục vụ trình duyệt và quảng bá dự án',
      'Bản vẽ minh họa, bảng màu vật liệu và thuyết minh trực quan',
      'Trình bày tương tác để chủ đầu tư góp ý và phê duyệt nhanh',
      'Diễn họa chính xác bối cảnh và thảm thực vật nhiệt đới',
    ],
  },
  benefitsTitle: 'Giá Trị Mang Lại Cho Chủ Đầu Tư',
  benefits: [
    { value: 'Chính xác', label: 'Hồ sơ kỹ thuật đồng bộ, hạn chế sai sót và chỉnh sửa' },
    { value: 'Nhanh chóng', label: 'Rút ngắn thời gian phối hợp, thẩm định và phê duyệt' },
    { value: 'Trực quan', label: 'Hình ảnh rõ ràng giúp ra quyết định dễ dàng hơn' },
  ],
}

export const DEFAULT_CORE_VALUES: CoreValue[] = [
  {
    icon: 'Building2',
    title: 'Xuất Sắc',
    description:
      'Cung cấp các giải pháp kiến trúc chất lượng cao nhất thông qua sự chú ý tỉ mỉ đến từng chi tiết và tiêu chuẩn chuyên nghiệp.',
  },
  {
    icon: 'Lightbulb',
    title: 'Sáng Tạo',
    description: 'Ứng dụng công nghệ thiết kế tiên tiến và phương pháp sáng tạo để vượt qua giới hạn.',
  },
  {
    icon: 'Users',
    title: 'Hợp Tác',
    description:
      'Làm việc chặt chẽ với khách hàng, tư vấn và các bên liên quan để đạt được tầm nhìn và mục tiêu chung.',
  },
  {
    icon: 'Award',
    title: 'Chính Trực',
    description: 'Duy trì tính minh bạch, thực hành đạo đức và cam kết tuân thủ pháp luật trong mọi dự án.',
  },
]

export const DEFAULT_OUR_STORY_CONTENT: OurStoryContent = {
  title: 'Câu Chuyện Của Chúng Tôi',
  paragraphs: [
    'A.U.L Tropical Land được thành lập với tầm nhìn chuyển đổi môi trường xây dựng thông qua sự tích hợp liền mạch của Kiến trúc, Quy hoạch đô thị và Thiết kế cảnh quan. Cách tiếp cận đa ngành của chúng tôi đảm bảo mỗi dự án đều toàn diện, bền vững và phù hợp với ngữ cảnh.',
    'Có trụ sở tại Việt Nam, chúng tôi mang đến sự hiểu biết sâu sắc về các nguyên tắc thiết kế khí hậu nhiệt đới kết hợp với các phương pháp hay nhất quốc tế. Danh mục dự án của chúng tôi trải dài từ cấp I đến cấp III, mỗi dự án được thực hiện với cùng mức độ cam kết và xuất sắc chuyên nghiệp.',
    'Điều làm nên sự khác biệt của chúng tôi là sự kết hợp giữa kinh nghiệm chuyên môn và công nghệ thiết kế hiện đại. Mỗi dự án được triển khai với bộ công cụ phù hợp, từ hồ sơ kỹ thuật, mô hình BIM đến diễn họa 3D, đảm bảo độ chính xác, cộng tác hiệu quả và trình bày ấn tượng.',
  ],
  image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
}
