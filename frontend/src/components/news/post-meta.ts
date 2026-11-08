import type { PostCategory } from '@/types'

export const postCategoryLabels: Record<PostCategory, string> = {
  construction: 'Tiến Độ Thi Công',
  news: 'Thời Sự',
  company: 'Tin Công Ty',
}

const dateFormatter = new Intl.DateTimeFormat('vi-VN', {
  timeZone: 'UTC', day: '2-digit', month: '2-digit', year: 'numeric',
})
export const postDate = (date: string): string => dateFormatter.format(new Date(date))
// Timeline month heading, e.g. "Tháng 11/2026" (Intl's vi-VN long month is lowercase "tháng 11 năm 2026").
export const postMonth = (date: string): string => {
  const value = new Date(date)
  return `Tháng ${value.getUTCMonth() + 1}/${value.getUTCFullYear()}`
}
export const postMonthKey = (date: string): string => date.slice(0, 7)
