import { LoaderCircle, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function SaveButton({ saving, onClick }: { saving: boolean; onClick: () => void }) {
  return (
    <Button onClick={onClick} disabled={saving}>
      {saving ? (
        <>
          <LoaderCircle className="h-4 w-4 mr-2 animate-spin" />
          Đang lưu...
        </>
      ) : (
        <>
          <Save className="h-4 w-4 mr-2" />
          Lưu thay đổi
        </>
      )}
    </Button>
  )
}
