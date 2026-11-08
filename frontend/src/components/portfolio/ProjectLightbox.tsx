import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ProjectLightboxProps {
  images: string[]
  initialIndex: number
  isOpen: boolean
  onClose: () => void
  projectTitle: string
}

export function ProjectLightbox({ images, initialIndex, isOpen, onClose, projectTitle }: ProjectLightboxProps) {
  const [index, setIndex] = useState(initialIndex)
  const [zoom, setZoom] = useState(1)

  useEffect(() => { setIndex(initialIndex); setZoom(1) }, [initialIndex, isOpen])

  const prev = () => { setIndex(i => (i > 0 ? i - 1 : images.length - 1)); setZoom(1) }
  const next = () => { setIndex(i => (i < images.length - 1 ? i + 1 : 0)); setZoom(1) }

  useEffect(() => {
    if (!isOpen) return
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') prev()
      if (event.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, index])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset'
    return () => { document.body.style.overflow = 'unset' }
  }, [isOpen])

  const zoomIn = () => setZoom(z => Math.min(z + 0.5, 3))
  const zoomOut = () => setZoom(z => Math.max(z - 0.5, 1))

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/95 animate-in fade-in duration-200">
      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="text-white"><p className="text-sm text-white/60">{index + 1} / {images.length}</p></div>
        <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/10"><X className="h-6 w-6" /></Button>
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-4 overflow-hidden">
        <img src={images[index]} alt={`${projectTitle} - ${index + 1}`} className="max-w-full max-h-full object-contain transition-transform duration-200" style={{ transform: `scale(${zoom})` }} />
      </div>
      {images.length > 1 && (
        <>
          <Button variant="ghost" size="icon" onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 h-12 w-12"><ChevronLeft className="h-8 w-8" /></Button>
          <Button variant="ghost" size="icon" onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10 h-12 w-12"><ChevronRight className="h-8 w-8" /></Button>
        </>
      )}
      <div className="absolute bottom-24 right-4 flex flex-col gap-2">
        <Button variant="ghost" size="icon" onClick={zoomIn} disabled={zoom >= 3} className="text-white hover:bg-white/10"><ZoomIn className="h-5 w-5" /></Button>
        <Button variant="ghost" size="icon" onClick={zoomOut} disabled={zoom <= 1} className="text-white hover:bg-white/10"><ZoomOut className="h-5 w-5" /></Button>
      </div>
      {images.length > 1 && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent p-4">
          <div className="flex gap-2 overflow-x-auto justify-center pb-2">
            {images.map((image, i) => (
              <button key={i} onClick={() => { setIndex(i); setZoom(1) }} className={`flex-shrink-0 w-16 h-16 rounded-sm overflow-hidden border-2 transition-all ${i === index ? 'border-primary scale-110' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                <img src={image} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectLightbox
