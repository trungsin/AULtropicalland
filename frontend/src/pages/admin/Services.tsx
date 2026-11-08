import { ArrowLeft, Building2, LoaderCircle, SquarePen, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import ServiceFormDialog, {
  emptyServiceForm,
  type ServiceFormState,
} from '@/components/admin/services/ServiceFormDialog'
import { getServiceIcon } from '@/components/admin/services/service-icons'
import { api } from '@/lib/api'
import { toast } from '@/hooks/use-toast'
import type { Service } from '@/types'

export default function Services() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [services, setServices] = useState<Service[]>([])
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState<Service | null>(null)
  const [form, setForm] = useState<ServiceFormState>(emptyServiceForm())

  const loadServices = async () => {
    try {
      const data = await api.get<Service[]>('/services?all=true')
      setServices(data)
    } catch (error) {
      console.error('Error loading services:', error)
      toast({ title: 'Lỗi', description: 'Không thể tải dịch vụ', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadServices()
  }, [])

  const resetForm = () => {
    setForm(emptyServiceForm())
    setEditing(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.subtitle || !form.description) {
      toast({ title: 'Lỗi', description: 'Vui lòng điền đầy đủ thông tin bắt buộc', variant: 'destructive' })
      return
    }
    setSaving(true)
    try {
      const payload = { ...form, features: form.features.filter(feature => feature.trim() !== '') }
      if (editing) {
        await api.put(`/services/${editing.id}`, payload)
        toast({ title: 'Thành công', description: 'Đã cập nhật dịch vụ' })
      } else {
        await api.post('/services', payload)
        toast({ title: 'Thành công', description: 'Đã thêm dịch vụ mới' })
      }
      setDialogOpen(false)
      resetForm()
      await loadServices()
    } catch (error) {
      console.error('Error saving service:', error)
      toast({ title: 'Lỗi', description: 'Không thể lưu dịch vụ', variant: 'destructive' })
    } finally {
      setSaving(false)
    }
  }

  const openEdit = (service: Service) => {
    setEditing(service)
    setForm({
      title: service.title,
      subtitle: service.subtitle,
      description: service.description,
      features: service.features.length > 0 ? service.features : [''],
      icon: service.icon,
      display_order: service.display_order,
      active: service.active,
    })
    setDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc muốn xóa dịch vụ này?')) return
    try {
      await api.delete(`/services/${id}`)
      toast({ title: 'Thành công', description: 'Đã xóa dịch vụ' })
      await loadServices()
    } catch (error) {
      console.error('Error deleting service:', error)
      toast({ title: 'Lỗi', description: 'Không thể xóa dịch vụ', variant: 'destructive' })
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoaderCircle className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <main className="flex-1 py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/admin')} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại Dashboard
        </Button>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Quản Lý Dịch Vụ</h1>
            <p className="text-muted-foreground">Thêm, sửa, xóa dịch vụ</p>
          </div>
          <ServiceFormDialog
            open={dialogOpen}
            onOpenChange={open => {
              setDialogOpen(open)
              if (!open) resetForm()
            }}
            editing={editing}
            form={form}
            onFormChange={setForm}
            saving={saving}
            onSubmit={handleSubmit}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => {
            const Icon = getServiceIcon(service.icon)
            return (
              <Card key={service.id}>
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center mb-2">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{service.title}</CardTitle>
                  <CardDescription>{service.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{service.description}</p>
                  {service.features.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold mb-2">Tính năng:</p>
                      <ul className="text-xs space-y-1">
                        {service.features.slice(0, 3).map((feature, index) => (
                          <li className="flex items-start" key={index}>
                            <span className="inline-block w-1 h-1 bg-primary rounded-full mt-1.5 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-sm mb-4">
                    <span className="text-muted-foreground">Trạng thái:</span>
                    <span className={service.active ? 'text-green-600' : 'text-gray-600'}>
                      {service.active ? 'Kích hoạt' : 'Tắt'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => openEdit(service)} className="flex-1">
                      <SquarePen className="h-4 w-4 mr-1" />
                      Sửa
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(service.id)} className="flex-1">
                      <Trash2 className="h-4 w-4 mr-1" />
                      Xóa
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
        {services.length === 0 && (
          <Card className="p-12">
            <div className="text-center text-muted-foreground">
              <Building2 className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Chưa có dịch vụ nào. Nhấn "Thêm Dịch Vụ" để bắt đầu.</p>
            </div>
          </Card>
        )}
      </div>
    </main>
  )
}
