import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, DollarSign, Loader2, Mail, Phone, Settings } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useToast } from '@/hooks/use-toast'
import { api } from '@/lib/api'
import { logout } from '@/lib/auth'
import type { ContactInquiry } from '@/types'

function statusBadgeClass(status: ContactInquiry['status']): string {
  switch (status) {
    case 'new': return 'bg-blue-500'
    case 'contacted': return 'bg-yellow-500'
    case 'in_progress': return 'bg-orange-500'
    case 'completed': return 'bg-green-500'
    default: return 'bg-gray-500'
  }
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([])

  useEffect(() => {
    let active = true
    api.get<ContactInquiry[]>('/contact-inquiries')
      .then(data => { if (active) setInquiries(data) })
      .catch(error => {
        console.error('Error fetching inquiries:', error)
        toast({ title: 'Error', description: 'Failed to load inquiries', variant: 'destructive' })
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const updateStatus = async (id: string, status: ContactInquiry['status']) => {
    try {
      await api.patch(`/contact-inquiries/${id}`, { status })
      setInquiries(prev => prev.map(inquiry => (inquiry.id === id ? { ...inquiry, status } : inquiry)))
      toast({ title: 'Status Updated', description: 'Inquiry status has been updated successfully.' })
    } catch (error) {
      console.error('Error updating status:', error)
      toast({ title: 'Error', description: 'Failed to update status', variant: 'destructive' })
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    )
  }

  return (
    <main className="flex-1 py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Quản lý yêu cầu tư vấn và khách hàng tiềm năng</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button onClick={() => navigate('/admin/projects')} variant="outline">
              <Settings className="h-4 w-4 mr-2" />Quản lý dự án
            </Button>
            <Button onClick={() => navigate('/admin/posts')} variant="outline">
              <Settings className="h-4 w-4 mr-2" />Quản lý tin tức
            </Button>
            <Button onClick={() => navigate('/admin/services')} variant="outline">
              <Settings className="h-4 w-4 mr-2" />Quản lý dịch vụ
            </Button>
            <Button onClick={() => navigate('/admin/content')} variant="outline">
              <Settings className="h-4 w-4 mr-2" />Quản lý nội dung
            </Button>
            <Button onClick={() => navigate('/admin/settings')} variant="outline">
              <Settings className="h-4 w-4 mr-2" />Cài đặt
            </Button>
            <Button onClick={handleLogout} variant="outline">Đăng xuất</Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Total Inquiries</CardDescription>
              <CardTitle className="text-3xl">{inquiries.length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>New</CardDescription>
              <CardTitle className="text-3xl">{inquiries.filter(i => i.status === 'new').length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>In Progress</CardDescription>
              <CardTitle className="text-3xl">{inquiries.filter(i => i.status === 'in_progress').length}</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>Completed</CardDescription>
              <CardTitle className="text-3xl">{inquiries.filter(i => i.status === 'completed').length}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Contact Inquiries</CardTitle>
            <CardDescription>Review and manage incoming inquiries</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Budget</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inquiries.map(inquiry => (
                  <TableRow key={inquiry.id}>
                    <TableCell className="font-medium">{inquiry.name}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 text-sm">
                        <div className="flex items-center gap-1"><Mail className="h-3 w-3" />{inquiry.email}</div>
                        {inquiry.phone && <div className="flex items-center gap-1"><Phone className="h-3 w-3" />{inquiry.phone}</div>}
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="outline">{inquiry.project_type}</Badge></TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1"><DollarSign className="h-3 w-3" />{inquiry.budget_range}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1"><Clock className="h-3 w-3" />{inquiry.timeline}</div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />{new Date(inquiry.created_at).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Select value={inquiry.status} onValueChange={value => updateStatus(inquiry.id, value as ContactInquiry['status'])}>
                        <SelectTrigger className="w-32">
                          <SelectValue>
                            <Badge className={statusBadgeClass(inquiry.status)}>{inquiry.status}</Badge>
                          </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="contacted">Contacted</SelectItem>
                          <SelectItem value="in_progress">In Progress</SelectItem>
                          <SelectItem value="completed">Completed</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {inquiries.length === 0 && <div className="text-center py-8 text-muted-foreground">No inquiries yet</div>}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
