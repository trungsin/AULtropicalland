import { COMPANY_LEGAL as C, type LegalDocument } from './company-legal-info'

// Reflects what the site actually does: contact form stored in our own database (VPS), staff email
// notifications, IP-based anti-spam, no analytics/advertising cookies; third parties = Cloudflare,
// Google Fonts, Google Maps embed, Unsplash images.
export const privacyPolicy: LegalDocument = {
  title: 'Chính Sách Bảo Mật',
  intro: `${C.name} cam kết tôn trọng và bảo vệ dữ liệu cá nhân của khách hàng khi truy cập website ${C.website} và sử dụng dịch vụ tư vấn của chúng tôi, phù hợp với Nghị định 13/2023/NĐ-CP về bảo vệ dữ liệu cá nhân và các quy định pháp luật liên quan.`,
  updatedAt: '08/11/2026',
  sections: [
    {
      heading: 'Đơn vị kiểm soát và xử lý dữ liệu',
      items: [
        `Tên đơn vị: ${C.name} (${C.englishName})`,
        `Mã số thuế: ${C.taxCode}`,
        `Địa chỉ trụ sở: ${C.headOffice}`,
        `Điện thoại: ${C.phones} — Email: ${C.email}`,
      ],
    },
    {
      heading: 'Dữ liệu chúng tôi thu thập',
      paragraphs: ['Chúng tôi chỉ thu thập những dữ liệu cần thiết để phản hồi yêu cầu tư vấn của bạn:'],
      items: [
        'Thông tin bạn tự cung cấp qua biểu mẫu liên hệ: họ tên, email, số điện thoại (không bắt buộc), loại dự án, ngân sách dự kiến, tiến độ mong muốn và nội dung yêu cầu.',
        'Thông tin kỹ thuật tự động: địa chỉ IP, loại trình duyệt và thời điểm truy cập trong nhật ký máy chủ, dùng để vận hành, bảo mật và chống gửi thư rác.',
        'Website không sử dụng cookie quảng cáo hoặc công cụ theo dõi hành vi (analytics) của bên thứ ba.',
      ],
    },
    {
      heading: 'Mục đích sử dụng dữ liệu',
      items: [
        'Liên hệ, tư vấn và gửi đề xuất dịch vụ theo yêu cầu của bạn.',
        'Chuẩn bị báo giá, hợp đồng và thực hiện dự án khi hai bên đồng ý hợp tác.',
        'Bảo đảm an toàn, ngăn chặn truy cập trái phép và lạm dụng website.',
        'Thực hiện nghĩa vụ theo yêu cầu của cơ quan nhà nước có thẩm quyền.',
      ],
      note: 'Chúng tôi không bán, cho thuê hoặc trao đổi dữ liệu cá nhân của bạn cho bên thứ ba vì mục đích thương mại.',
    },
    {
      heading: 'Chia sẻ dữ liệu và dịch vụ bên thứ ba',
      paragraphs: ['Dữ liệu chỉ được truy cập bởi nhân sự phụ trách của công ty. Website sử dụng một số dịch vụ hạ tầng của bên thứ ba, có thể nhận địa chỉ IP của bạn khi tải trang:'],
      items: [
        'Cloudflare: phân phối nội dung và bảo vệ website.',
        'Google Fonts và Google Maps: hiển thị phông chữ và bản đồ văn phòng.',
        'Unsplash: một số hình ảnh minh họa.',
      ],
    },
    {
      heading: 'Lưu trữ và bảo mật',
      items: [
        'Dữ liệu được lưu trên máy chủ do công ty quản lý, truyền tải qua kết nối mã hóa HTTPS và chỉ tài khoản quản trị được cấp quyền mới truy cập được.',
        'Yêu cầu tư vấn được lưu trữ trong thời gian cần thiết để trao đổi và thực hiện dịch vụ, tối đa 24 tháng kể từ lần liên hệ cuối nếu không phát sinh hợp đồng, sau đó được xóa hoặc ẩn danh.',
        'Hồ sơ gắn với hợp đồng được lưu theo thời hạn mà pháp luật về kế toán, xây dựng yêu cầu.',
      ],
    },
    {
      heading: 'Quyền của bạn',
      paragraphs: ['Theo quy định pháp luật, bạn có quyền:'],
      items: [
        'Được biết về việc xử lý dữ liệu và yêu cầu cung cấp bản sao dữ liệu của mình.',
        'Yêu cầu chỉnh sửa, cập nhật dữ liệu không chính xác.',
        'Rút lại sự đồng ý, yêu cầu hạn chế xử lý hoặc xóa dữ liệu.',
        'Khiếu nại, tố cáo hoặc khởi kiện theo quy định pháp luật.',
      ],
    },
    {
      heading: 'Cách thực hiện yêu cầu',
      paragraphs: [`Vui lòng gửi yêu cầu đến ${C.email} hoặc gọi ${C.phones}. Chúng tôi sẽ xác minh danh tính và phản hồi trong thời hạn theo quy định pháp luật.`],
    },
    {
      heading: 'Thay đổi chính sách',
      paragraphs: ['Chính sách này có thể được cập nhật khi quy định pháp luật hoặc hoạt động của website thay đổi. Phiên bản mới có hiệu lực kể từ ngày đăng tải trên trang này.'],
    },
  ],
}
