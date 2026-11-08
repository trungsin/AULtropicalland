import { COMPANY_LEGAL as C, type LegalDocument } from './company-legal-info'

export const termsOfService: LegalDocument = {
  title: 'Điều Khoản Dịch Vụ',
  intro: `Các điều khoản dưới đây áp dụng khi bạn truy cập website ${C.website} do ${C.name} (mã số thuế ${C.taxCode}) quản lý. Việc tiếp tục sử dụng website đồng nghĩa với việc bạn đồng ý với các điều khoản này.`,
  updatedAt: '08/11/2026',
  sections: [
    {
      heading: 'Phạm vi áp dụng',
      paragraphs: ['Website cung cấp thông tin giới thiệu về công ty, lĩnh vực hoạt động, dự án tiêu biểu, tin tức và kênh để khách hàng gửi yêu cầu tư vấn. Các dịch vụ tư vấn, thiết kế cụ thể được thực hiện theo hợp đồng ký kết riêng giữa hai bên.'],
    },
    {
      heading: 'Thông tin trên website',
      items: [
        'Nội dung được cung cấp nhằm mục đích tham khảo. Chúng tôi nỗ lực cập nhật chính xác nhưng không bảo đảm thông tin luôn đầy đủ hoặc mới nhất tại mọi thời điểm.',
        'Hình ảnh phối cảnh, minh họa có thể khác với thực tế công trình sau khi thi công.',
        'Thông tin trên website không phải là báo giá, cam kết tiến độ hay ý kiến tư vấn chính thức cho một dự án cụ thể.',
      ],
    },
    {
      heading: 'Yêu cầu tư vấn và hợp đồng',
      items: [
        'Việc gửi biểu mẫu liên hệ không phát sinh nghĩa vụ hợp đồng cho bất kỳ bên nào.',
        'Phạm vi công việc, chi phí, tiến độ và trách nhiệm của các bên chỉ được xác lập khi hai bên ký hợp đồng hoặc văn bản thỏa thuận.',
        'Bạn chịu trách nhiệm về tính chính xác của thông tin cung cấp cho chúng tôi.',
      ],
    },
    {
      heading: 'Quyền sở hữu trí tuệ',
      items: [
        'Toàn bộ nội dung trên website, bao gồm logo, văn bản, bản vẽ, phối cảnh, hình ảnh dự án và hồ sơ năng lực, thuộc quyền sở hữu của công ty hoặc được sử dụng hợp pháp.',
        'Bạn được xem, tải hồ sơ năng lực để tìm hiểu dịch vụ. Mọi hình thức sao chép, chỉnh sửa, phân phối hoặc sử dụng vì mục đích thương mại khi chưa có sự đồng ý bằng văn bản của công ty đều không được phép.',
      ],
    },
    {
      heading: 'Hành vi không được phép',
      items: [
        'Gửi thông tin giả mạo, nội dung vi phạm pháp luật hoặc thư rác qua biểu mẫu liên hệ.',
        'Truy cập trái phép khu vực quản trị, can thiệp hoặc làm gián đoạn hoạt động của website.',
        'Thu thập dữ liệu tự động từ website trái với mục đích thông thường.',
      ],
    },
    {
      heading: 'Liên kết đến bên thứ ba',
      paragraphs: ['Website có thể chứa liên kết hoặc nội dung nhúng từ bên thứ ba (ví dụ Google Maps). Chúng tôi không chịu trách nhiệm về nội dung và chính sách của các trang đó.'],
    },
    {
      heading: 'Giới hạn trách nhiệm',
      paragraphs: ['Trong phạm vi pháp luật cho phép, công ty không chịu trách nhiệm đối với thiệt hại phát sinh từ việc sử dụng thông tin trên website mà không có tư vấn chính thức, hoặc do gián đoạn kỹ thuật nằm ngoài khả năng kiểm soát hợp lý của chúng tôi.'],
    },
    {
      heading: 'Bảo vệ dữ liệu cá nhân',
      paragraphs: ['Việc thu thập và xử lý dữ liệu cá nhân được thực hiện theo Chính Sách Bảo Mật đăng tải trên website.'],
    },
    {
      heading: 'Luật áp dụng và giải quyết tranh chấp',
      paragraphs: ['Điều khoản này được điều chỉnh bởi pháp luật Việt Nam. Tranh chấp phát sinh trước hết được giải quyết thông qua thương lượng; nếu không đạt được thỏa thuận, các bên có quyền đưa ra Tòa án có thẩm quyền tại Thành phố Đà Nẵng.'],
    },
    {
      heading: 'Sửa đổi điều khoản',
      paragraphs: ['Chúng tôi có thể cập nhật các điều khoản này khi cần thiết. Phiên bản mới có hiệu lực kể từ ngày đăng tải trên trang này.'],
    },
    {
      heading: 'Thông tin liên hệ',
      items: [
        `${C.name} — Mã số thuế: ${C.taxCode}`,
        `Trụ sở: ${C.headOffice}`,
        `Điện thoại: ${C.phones} — Email: ${C.email}`,
      ],
    },
  ],
}
