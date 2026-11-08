import { Building2, Map, Trees, type LucideIcon } from 'lucide-react'

export interface ServiceDetailData {
  id: string
  icon: LucideIcon
  title: string
  titleVi: string
  description: string
  descriptionVi: string
  features: string[]
  capabilities: string[]
  grades: string[]
}

export const serviceDetails: ServiceDetailData[] = [
  {
    id: 'architecture',
    icon: Building2,
    title: 'Architecture',
    titleVi: 'Kiến Trúc',
    description: 'Comprehensive architectural design services from concept to construction documentation, using modern design software (CAD, BIM, 3D) for precision and efficiency.',
    descriptionVi: 'Dịch vụ thiết kế kiến trúc toàn diện từ ý tưởng đến hồ sơ thi công, ứng dụng nhiều phần mềm thiết kế hiện đại (CAD, BIM, 3D) để đạt độ chính xác và hiệu quả.',
    features: [
      'Schematic Design & Concept Development',
      'Design Development & Documentation',
      'Construction Documents & Detailing',
      'CAD Drafting, BIM (Revit) & 3D Modeling Coordination',
      'Photorealistic Rendering & Animation (Lumion, D5)',
      'Construction Administration & Site Supervision',
    ],
    capabilities: [
      'Residential Projects (Villas, Apartments, Townhouses)',
      'Commercial Buildings (Offices, Retail, Mixed-Use)',
      'Institutional Buildings (Schools, Healthcare, Government)',
      'Industrial Facilities & Warehouses',
      'Renovation & Adaptive Reuse Projects',
    ],
    grades: ['Grade I', 'Grade II', 'Grade III'],
  },
  {
    id: 'urban',
    icon: Map,
    title: 'Urban Planning',
    titleVi: 'Quy Hoạch Đô Thị',
    description: 'Strategic urban planning and master planning services that balance development needs with environmental sustainability and community well-being.',
    descriptionVi: 'Dịch vụ quy hoạch đô thị và quy hoạch tổng thể chiến lược cân bằng nhu cầu phát triển với tính bền vững môi trường và phúc lợi cộng đồng.',
    features: [
      'Master Planning & Urban Design',
      'Site Analysis & Feasibility Studies',
      'Zoning & Land Use Planning',
      'Infrastructure Planning & Coordination',
      'Environmental Impact Assessment',
      'Community Engagement & Stakeholder Consultation',
    ],
    capabilities: [
      'Residential Community Master Plans',
      'Commercial & Mixed-Use Developments',
      'Industrial Parks & Technology Zones',
      'Public Spaces & Urban Regeneration',
      'Transportation & Mobility Planning',
    ],
    grades: ['Grade I', 'Grade II'],
  },
  {
    id: 'landscape',
    icon: Trees,
    title: 'Landscape Design',
    titleVi: 'Thiết Kế Cảnh Quan',
    description: 'Sustainable landscape architecture that integrates natural systems with built environments, creating beautiful and functional outdoor spaces.',
    descriptionVi: 'Thiết kế kiến trúc cảnh quan bền vững tích hợp hệ thống tự nhiên với môi trường xây dựng, tạo ra không gian ngoài trời đẹp và chức năng.',
    features: [
      'Landscape Master Planning',
      'Hardscape & Softscape Design',
      'Planting Design & Species Selection',
      'Water Features & Irrigation Systems',
      'Outdoor Lighting & Furniture Design',
      'Sustainable Landscape Management Plans',
    ],
    capabilities: [
      'Residential Gardens & Private Estates',
      'Commercial Landscapes & Corporate Campuses',
      'Public Parks & Recreational Spaces',
      'Heritage Sites & Memorial Landscapes',
      'Rooftop Gardens & Green Walls',
    ],
    grades: ['Grade II', 'Grade III'],
  },
]

export interface ProcessStep { number: string; title: string; description: string }

export const processSteps: ProcessStep[] = [
  { number: '01', title: 'Khám Phá & Tóm Tắt', description: 'Tư vấn ban đầu để hiểu tầm nhìn, yêu cầu, ngân sách và tiến độ của bạn. Khảo sát địa điểm và phân tích ràng buộc.' },
  { number: '02', title: 'Thiết Kế Ý Tưởng', description: 'Phát triển các ý tưởng thiết kế ban đầu với phác thảo, sơ đồ và mô hình 3D sơ bộ. Trình bày nhiều phương án để xem xét.' },
  { number: '03', title: 'Phát Triển Thiết Kế', description: 'Hoàn thiện ý tưởng đã chọn với mô hình 3D/BIM chi tiết. Điều phối với kỹ sư và tư vấn. Diễn họa phối cảnh trực quan.' },
  { number: '04', title: 'Tài Liệu Hóa', description: 'Chuẩn bị tài liệu thi công toàn diện, thông số kỹ thuật và bản vẽ kỹ thuật cho phép xây dựng và thi công.' },
  { number: '05', title: 'Giấy Phép & Phê Duyệt', description: 'Điều hướng yêu cầu quy định, nộp giấy phép xây dựng và điều phối với cơ quan chức năng để phê duyệt dự án.' },
  { number: '06', title: 'Hỗ Trợ Thi Công', description: 'Cung cấp quản lý thi công, giám sát công trường, trả lời yêu cầu thông tin và đảm bảo ý định thiết kế được thực hiện tại công trường.' },
]

// Summary of the company's five practice areas (from the A.U.L company profile).
export interface Discipline { id: string; title: string; icon: 'Building2' | 'Map' | 'Trees' | 'Route' | 'Handshake'; points: string[] }

export const disciplines: Discipline[] = [
  {
    id: 'architecture',
    title: 'Kiến Trúc – Công Trình',
    icon: 'Building2',
    points: [
      'Thiết kế kiến trúc – công trình cấp I, II, III.',
      'Tư vấn lập dự án đầu tư xây dựng (vốn nhà nước, vốn khác…) từ lúc bắt đầu dự án đến khi ra giấy phép xây dựng, triển khai thi công.',
    ],
  },
  {
    id: 'planning',
    title: 'Quy Hoạch',
    icon: 'Map',
    points: [
      'Lập hồ sơ quy hoạch đô thị và nông thôn.',
      'Tư vấn các thủ tục pháp lý khác có liên quan đến công tác phê duyệt quy hoạch.',
    ],
  },
  {
    id: 'landscape',
    title: 'Cảnh Quan',
    icon: 'Trees',
    points: [
      'Tư vấn thiết kế cảnh quan.',
      'Lập dự án đầu tư xây dựng các khu công viên, khu vui chơi, cảnh quan các tuyến đường, hệ thống trang trí đô thị…',
    ],
  },
  {
    id: 'infrastructure',
    title: 'Hạ Tầng Kỹ Thuật',
    icon: 'Route',
    points: [
      'Tư vấn thiết kế hạ tầng kỹ thuật (cấp nước, thoát nước), giao thông (đường bộ).',
      'Lập dự án đầu tư xây dựng.',
    ],
  },
  {
    id: 'turnkey-consulting',
    title: 'Tư Vấn Trọn Gói',
    icon: 'Handshake',
    points: [
      'Tư vấn trọn gói, đồng hành cùng chủ đầu tư từ giai đoạn hình thành ý tưởng đến khi dự án đủ điều kiện khởi công xây dựng.',
      'Một đầu mối, một trách nhiệm, giúp rút ngắn thời gian chuẩn bị đầu tư.',
    ],
  },
]
