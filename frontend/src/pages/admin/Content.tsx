import { ArrowLeft, LoaderCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import AboutTab from '@/components/admin/content/AboutTab'
import BimTab from '@/components/admin/content/BimTab'
import ContactTab from '@/components/admin/content/ContactTab'
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_BIM_CONTENT,
  DEFAULT_CONTACT_CONTENT,
  DEFAULT_CORE_VALUES,
  DEFAULT_HERO_CONTENT,
  DEFAULT_OUR_STORY_CONTENT,
  DEFAULT_TEAM_MEMBERS,
} from '@/components/admin/content/defaults'
import HeroTab from '@/components/admin/content/HeroTab'
import StoryTab from '@/components/admin/content/StoryTab'
import TeamTab from '@/components/admin/content/TeamTab'
import ValuesTab from '@/components/admin/content/ValuesTab'
import { api, uploadImage } from '@/lib/api'
import { toast } from '@/hooks/use-toast'
import type {
  AboutContent,
  BimContent,
  ContactContent,
  CoreValue,
  HeroContent,
  OurStoryContent,
  SettingKey,
  TeamMember,
} from '@/types'

const CONTENT_KEYS = ['hero_content', 'about_content', 'our_story_content', 'core_values', 'bim_content', 'team_members', 'contact_content'] as const

export default function Content() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingStory, setUploadingStory] = useState(false)
  const [uploadingTeamIndex, setUploadingTeamIndex] = useState<number | null>(null)
  const [hero, setHero] = useState<HeroContent>(DEFAULT_HERO_CONTENT)
  const [about, setAbout] = useState<AboutContent>(DEFAULT_ABOUT_CONTENT)
  const [story, setStory] = useState<OurStoryContent>(DEFAULT_OUR_STORY_CONTENT)
  const [values, setValues] = useState<CoreValue[]>(DEFAULT_CORE_VALUES)
  const [bim, setBim] = useState<BimContent>(DEFAULT_BIM_CONTENT)
  const [team, setTeam] = useState<TeamMember[]>(DEFAULT_TEAM_MEMBERS)
  const [contact, setContact] = useState<ContactContent>(DEFAULT_CONTACT_CONTENT)

  useEffect(() => {
    let active = true
    api
      .get<{ key: string; value: unknown }[]>(`/settings?keys=${CONTENT_KEYS.join(',')}`)
      .then(rows => {
        if (!active) return
        for (const row of rows) {
          if (row.key === 'hero_content') setHero(row.value as HeroContent)
          else if (row.key === 'about_content') setAbout(row.value as AboutContent)
          else if (row.key === 'our_story_content') setStory(row.value as OurStoryContent)
          else if (row.key === 'core_values') setValues(row.value as CoreValue[])
          else if (row.key === 'bim_content') setBim(row.value as BimContent)
          else if (row.key === 'team_members') setTeam(row.value as TeamMember[])
          else if (row.key === 'contact_content') setContact(row.value as ContactContent)
        }
      })
      .catch(error => {
        console.error('Error loading content:', error)
        toast({ title: 'Lỗi', description: 'Không thể tải nội dung', variant: 'destructive' })
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const save = async (key: SettingKey, value: unknown) => {
    setSaving(true)
    try {
      await api.put(`/settings/${key}`, { value })
      toast({ title: 'Thành công', description: 'Đã lưu nội dung' })
    } catch (error) {
      console.error('Error saving content:', error)
      toast({ title: 'Lỗi', description: 'Không thể lưu nội dung', variant: 'destructive' })
    } finally {
      setSaving(false)
    }
  }

  const uploadTeamImage = async (file: File, index: number) => {
    setUploadingTeamIndex(index)
    try {
      const url = await uploadImage(file, 'team-images')
      const next = [...team]
      next[index] = { ...next[index], image: url }
      setTeam(next)
      toast({ title: 'Thành công', description: 'Đã tải ảnh lên' })
    } catch (error) {
      console.error('Upload error:', error)
      toast({ title: 'Lỗi', description: 'Không thể tải ảnh lên', variant: 'destructive' })
    } finally {
      setUploadingTeamIndex(null)
    }
  }

  const uploadStoryImage = async (file: File) => {
    setUploadingStory(true)
    try {
      const url = await uploadImage(file, 'team-images')
      setStory({ ...story, image: url })
      toast({ title: 'Thành công', description: 'Đã tải ảnh lên' })
    } catch (error) {
      console.error('Upload error:', error)
      toast({ title: 'Lỗi', description: 'Không thể tải ảnh lên', variant: 'destructive' })
    } finally {
      setUploadingStory(false)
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
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/admin')} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại Dashboard
        </Button>
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Quản Lý Nội Dung</h1>
          <p className="text-muted-foreground">Chỉnh sửa nội dung hiển thị trên website</p>
        </div>
        <Tabs defaultValue="hero" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="hero">Trang Chủ</TabsTrigger>
            <TabsTrigger value="about">Về Chúng Tôi</TabsTrigger>
            <TabsTrigger value="story">Câu Chuyện</TabsTrigger>
            <TabsTrigger value="values">Giá Trị</TabsTrigger>
            <TabsTrigger value="bim">Công Nghệ</TabsTrigger>
            <TabsTrigger value="team">Đội Ngũ</TabsTrigger>
            <TabsTrigger value="contact">Liên Hệ</TabsTrigger>
          </TabsList>
          <TabsContent value="hero">
            <HeroTab value={hero} onChange={setHero} saving={saving} onSave={() => save('hero_content', hero)} />
          </TabsContent>
          <TabsContent value="about">
            <AboutTab value={about} onChange={setAbout} saving={saving} onSave={() => save('about_content', about)} />
          </TabsContent>
          <TabsContent value="story">
            <StoryTab
              value={story}
              onChange={setStory}
              saving={saving}
              onSave={() => save('our_story_content', story)}
              uploading={uploadingStory}
              onUploadImage={uploadStoryImage}
            />
          </TabsContent>
          <TabsContent value="values">
            <ValuesTab value={values} onChange={setValues} saving={saving} onSave={() => save('core_values', values)} />
          </TabsContent>
          <TabsContent value="bim">
            <BimTab value={bim} onChange={setBim} saving={saving} onSave={() => save('bim_content', bim)} />
          </TabsContent>
          <TabsContent value="team">
            <TeamTab
              value={team}
              onChange={setTeam}
              saving={saving}
              onSave={() => save('team_members', team)}
              uploadingIndex={uploadingTeamIndex}
              onUploadImage={uploadTeamImage}
            />
          </TabsContent>
          <TabsContent value="contact">
            <ContactTab value={contact} onChange={setContact} saving={saving} onSave={() => save('contact_content', contact)} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
