import { Building2, Map, Trees, type LucideIcon } from 'lucide-react'

export const SERVICE_ICON_OPTIONS: { value: string; label: string; icon: LucideIcon }[] = [
  { value: 'Building2', label: 'Building (Kiến trúc)', icon: Building2 },
  { value: 'Map', label: 'Map (Quy hoạch)', icon: Map },
  { value: 'Trees', label: 'Trees (Cảnh quan)', icon: Trees },
]

export function getServiceIcon(value: string): LucideIcon {
  return SERVICE_ICON_OPTIONS.find(option => option.value === value)?.icon || Building2
}
