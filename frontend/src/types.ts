export type ProjectCategory = 'Architecture' | 'Urban Planning' | 'Landscape'
export interface Project {
  id: string
  title: string
  subtitle?: string
  category: ProjectCategory
  year: string
  description?: string
  details?: string
  client?: string
  location?: string
  area?: string
  project_size?: string
  construction_cost?: string
  completion_date?: string
  architect?: string
  contractor?: string
  status: 'draft' | 'published'
  featured: boolean
  display_order: number
  image_url: string
  gallery_images: string[]
  created_at: string
  updated_at: string
}

export type PostCategory = 'construction' | 'news' | 'company'
export interface Post {
  id: string
  title: string
  slug: string
  category: PostCategory
  excerpt: string
  content: string
  cover_image: string
  gallery_images: string[]
  project_id: string | null
  status: 'draft' | 'published'
  published_at: string
  created_at: string
  updated_at: string
}

export interface StaticProject {
  id: string
  title: string
  titleVi: string
  category: ProjectCategory | 'Urban'
  year: string
  location: string
  client: string
  area: string
  grade: string
  thumbnail: string
  images: string[]
  description: string
  descriptionVi: string
  challenge: string
  solution: string
  specifications: { label: string; value: string }[]
  features: string[]
}

export interface Service {
  id: string
  title: string
  subtitle: string
  description: string
  features: string[]
  icon: string
  display_order: number
  active: boolean
  created_at: string
  updated_at: string
}

export interface ContactInquiry {
  id: string
  name: string
  email: string
  phone?: string
  project_type: string
  budget_range: string
  timeline: string
  message: string
  status: 'new' | 'contacted' | 'in_progress' | 'completed'
  created_at: string
  updated_at: string
}

export interface HeroContent { title: string; subtitle: string; buttonPrimary: string; buttonSecondary: string }
export interface AboutContent { title: string; description: string; stats: { value: string; label: string }[] }
export interface OurStoryContent { title: string; paragraphs: string[]; image: string }
export interface CoreValue { icon: string; title: string; description: string }
export interface BimProduct { title: string; subtitle: string; description: string; image: string; features: string[] }
export interface BimContent {
  sectionTitle: string
  sectionDescription: string
  revit: BimProduct
  d5render: BimProduct
  benefitsTitle: string
  benefits: { value: string; label: string }[]
}
export interface TeamMember { name: string; role: string; specialty: string; image: string; [key: string]: unknown }
export interface ContactAddress { title: string; address: string; location?: string }
export interface ContactContent {
  title?: string
  description?: string
  addresses: ContactAddress[]
  address?: string // Legacy admin setting stored a single address before addresses[] existed.
  phone: string
  email: string
  emergencyPhone?: string
}
export interface NotificationEmails { enabled: boolean; emails: string[] }
export interface EmailPreferences {
  send_customer_confirmation: boolean
  send_admin_notification: boolean
  send_status_updates: boolean
}
export interface SettingValues {
  hero_content: HeroContent
  about_content: AboutContent
  our_story_content: OurStoryContent
  core_values: CoreValue[]
  bim_content: BimContent
  team_members: TeamMember[]
  contact_content: ContactContent
  notification_emails: NotificationEmails
  email_preferences: EmailPreferences
}
export type SettingKey = keyof SettingValues
