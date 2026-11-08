import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, Plus, X } from 'lucide-react'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/hooks/use-toast'
import { api } from '@/lib/api'
import type { EmailPreferences, NotificationEmails } from '@/types'

const emailSchema = z.string().trim().email({ message: 'Email không hợp lệ' })

const defaultNotificationEmails: NotificationEmails = { emails: [], enabled: true }
const defaultEmailPreferences: EmailPreferences = {
  send_customer_confirmation: true,
  send_admin_notification: true,
  send_status_updates: false,
}

export default function Settings() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [notificationEmails, setNotificationEmails] = useState<NotificationEmails>(defaultNotificationEmails)
  const [emailPreferences, setEmailPreferences] = useState<EmailPreferences>(defaultEmailPreferences)
  const [newEmail, setNewEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  useEffect(() => {
    let active = true
    api.get<{ key: string; value: unknown }[]>('/settings?keys=notification_emails,email_preferences')
      .then(results => {
        if (!active) return
        results.forEach(item => {
          if (item.key === 'notification_emails') setNotificationEmails(item.value as NotificationEmails)
          else if (item.key === 'email_preferences') setEmailPreferences(item.value as EmailPreferences)
        })
      })
      .catch(error => {
        console.error('Error loading settings:', error)
        toast({ title: 'Lỗi', description: 'Không thể tải cài đặt', variant: 'destructive' })
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const addEmail = () => {
    setEmailError('')
    if (!newEmail.trim()) { setEmailError('Vui lòng nhập email'); return }
    const result = emailSchema.safeParse(newEmail)
    if (!result.success) { setEmailError(result.error.errors[0].message); return }
    if (notificationEmails.emails.includes(newEmail.trim())) { setEmailError('Email này đã tồn tại'); return }
    setNotificationEmails(prev => ({ ...prev, emails: [...prev.emails, newEmail.trim()] }))
    setNewEmail('')
  }

  const removeEmail = (email: string) => {
    setNotificationEmails(prev => ({ ...prev, emails: prev.emails.filter(e => e !== email) }))
  }

  const saveSettings = async () => {
    if (notificationEmails.emails.length === 0 && notificationEmails.enabled) {
      toast({ title: 'Lỗi', description: 'Phải có ít nhất một email khi bật thông báo', variant: 'destructive' })
      return
    }
    setSaving(true)
    try {
      await api.put('/settings/notification_emails', { value: notificationEmails })
      await api.put('/settings/email_preferences', { value: emailPreferences })
      toast({ title: 'Thành công', description: 'Đã lưu cài đặt' })
    } catch (error) {
      console.error('Error saving settings:', error)
      toast({ title: 'Lỗi', description: 'Không thể lưu cài đặt', variant: 'destructive' })
    } finally {
      setSaving(false)
    }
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
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/admin')} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />Quay lại Dashboard
        </Button>
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Cài đặt Admin</h1>
          <p className="text-muted-foreground">Quản lý email thông báo và tùy chọn</p>
        </div>
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Email thông báo</CardTitle>
              <CardDescription>Quản lý danh sách email nhận thông báo khi có yêu cầu tư vấn mới</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Bật thông báo email</Label>
                  <p className="text-sm text-muted-foreground">Gửi email khi có yêu cầu tư vấn mới</p>
                </div>
                <Switch
                  checked={notificationEmails.enabled}
                  onCheckedChange={checked => setNotificationEmails(prev => ({ ...prev, enabled: checked }))}
                />
              </div>
              {notificationEmails.enabled && (
                <>
                  <div className="space-y-2">
                    <Label>Danh sách email</Label>
                    <div className="space-y-2">
                      {notificationEmails.emails.map(email => (
                        <div key={email} className="flex items-center justify-between p-2 bg-muted rounded-md">
                          <span className="text-sm">{email}</span>
                          <Button variant="ghost" size="sm" onClick={() => removeEmail(email)}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-email">Thêm email mới</Label>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <Input
                          id="new-email"
                          type="email"
                          placeholder="admin@example.com"
                          value={newEmail}
                          onChange={event => { setNewEmail(event.target.value); setEmailError('') }}
                          onKeyPress={event => { if (event.key === 'Enter') { event.preventDefault(); addEmail() } }}
                        />
                        {emailError && <p className="text-sm text-destructive mt-1">{emailError}</p>}
                      </div>
                      <Button onClick={addEmail} type="button">
                        <Plus className="h-4 w-4 mr-2" />Thêm
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tùy chọn email</CardTitle>
              <CardDescription>Cấu hình loại email sẽ được gửi tự động</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email xác nhận cho khách hàng</Label>
                  <p className="text-sm text-muted-foreground">Gửi email xác nhận khi khách hàng gửi yêu cầu</p>
                </div>
                <Switch
                  checked={emailPreferences.send_customer_confirmation}
                  onCheckedChange={checked => setEmailPreferences(prev => ({ ...prev, send_customer_confirmation: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Thông báo cho admin</Label>
                  <p className="text-sm text-muted-foreground">Gửi email thông báo cho admin khi có yêu cầu mới</p>
                </div>
                <Switch
                  checked={emailPreferences.send_admin_notification}
                  onCheckedChange={checked => setEmailPreferences(prev => ({ ...prev, send_admin_notification: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Cập nhật trạng thái</Label>
                  <p className="text-sm text-muted-foreground">Gửi email cho khách hàng khi trạng thái thay đổi</p>
                </div>
                <Switch
                  checked={emailPreferences.send_status_updates}
                  onCheckedChange={checked => setEmailPreferences(prev => ({ ...prev, send_status_updates: checked }))}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end">
            <Button onClick={saveSettings} disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />Đang lưu...
                </>
              ) : 'Lưu cài đặt'}
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
