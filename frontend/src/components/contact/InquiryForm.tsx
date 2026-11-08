import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { ChevronLeft, ChevronRight, CircleCheck } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { api, ApiError } from '@/lib/api'

const inquirySchema = z.object({
  name: z.string().trim().min(2, { message: 'Name must be at least 2 characters' }).max(100, { message: 'Name must be less than 100 characters' }),
  email: z.string().trim().email({ message: 'Please enter a valid email address' }).max(255, { message: 'Email must be less than 255 characters' }),
  // Original enforced min(10) on the empty default, so the "(Optional)" field blocked step 1; empty is allowed here.
  phone: z.string().trim().max(20, { message: 'Phone number is too long' })
    .refine(value => value === '' || value.length >= 10, { message: 'Please enter a valid phone number' }),
  projectType: z.enum(['architecture', 'urban', 'landscape', 'other'], { required_error: 'Please select a project type' }),
  budgetRange: z.enum(['under-500m', '500m-1b', '1b-3b', '3b-5b', 'over-5b', 'discuss'], { required_error: 'Please select a budget range' }),
  timeline: z.enum(['urgent', '1-3months', '3-6months', '6-12months', 'over-12months', 'flexible'], { required_error: 'Please select a timeline' }),
  message: z.string().trim().min(10, { message: 'Message must be at least 10 characters' }).max(2000, { message: 'Message must be less than 2000 characters' }),
})
type InquiryFormValues = z.infer<typeof inquirySchema>
const stepFields: Record<number, (keyof InquiryFormValues)[]> = { 1: ['name', 'email', 'phone'], 2: ['projectType', 'budgetRange', 'timeline'], 3: ['message'] }
const totalSteps = 3

export function InquiryForm() {
  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: '', email: '', phone: '', projectType: undefined, budgetRange: undefined, timeline: undefined, message: '' },
  })

  const goNext = async () => { if (await form.trigger(stepFields[step])) setStep(current => current + 1) }
  const goPrevious = () => { if (step > 1) setStep(current => current - 1) }

  const onSubmit = async (values: InquiryFormValues) => {
    setSubmitting(true)
    try {
      await api.post('/contact-inquiries', {
        name: values.name, email: values.email, phone: values.phone,
        projectType: values.projectType, budget: values.budgetRange, timeline: values.timeline, message: values.message,
      })
      toast.success('Thank you for your inquiry!', { description: "We'll get back to you within 24 hours." })
      form.reset()
      setStep(1)
    } catch (error) {
      console.error('Error submitting form:', error instanceof ApiError ? error.message : error)
      toast.error('Something went wrong', { description: 'Please try again or contact us directly.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="p-8 bg-card border-border">
      <div className="mb-8">
        <h2 className="text-3xl font-heading font-bold text-foreground mb-2">Project Inquiry Form</h2>
        <p className="text-sm text-muted-foreground font-body">Step {step} of {totalSteps}</p>
        <div className="w-full h-2 bg-muted rounded-full mt-4"><div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${(step / totalSteps) * 100}%` }} /></div>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Full Name *</FormLabel>
                  <FormControl><Input placeholder="Nguyễn Văn A" {...field} className="font-body" /></FormControl>
                  <FormMessage className="font-body text-xs" />
                </FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Email Address *</FormLabel>
                  <FormControl><Input type="email" placeholder="email@example.com" {...field} className="font-body" /></FormControl>
                  <FormMessage className="font-body text-xs" />
                </FormItem>
              )} />
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Phone Number (Optional)</FormLabel>
                  <FormControl><Input type="tel" placeholder="+84 90 123 4567" {...field} className="font-body" /></FormControl>
                  <FormMessage className="font-body text-xs" />
                </FormItem>
              )} />
            </div>
          )}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <FormField control={form.control} name="projectType" render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Project Type *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger className="font-body"><SelectValue placeholder="Select project type" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="architecture" className="font-body">Architecture (Kiến Trúc)</SelectItem>
                      <SelectItem value="urban" className="font-body">Urban Planning (Quy Hoạch)</SelectItem>
                      <SelectItem value="landscape" className="font-body">Landscape Design (Cảnh Quan)</SelectItem>
                      <SelectItem value="other" className="font-body">Other / Multiple Services</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-body text-xs" />
                </FormItem>
              )} />
              <FormField control={form.control} name="budgetRange" render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Budget Range (VND) *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger className="font-body"><SelectValue placeholder="Select budget range" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="under-500m" className="font-body">Under 500 million VND</SelectItem>
                      <SelectItem value="500m-1b" className="font-body">500 million - 1 billion VND</SelectItem>
                      <SelectItem value="1b-3b" className="font-body">1 - 3 billion VND</SelectItem>
                      <SelectItem value="3b-5b" className="font-body">3 - 5 billion VND</SelectItem>
                      <SelectItem value="over-5b" className="font-body">Over 5 billion VND</SelectItem>
                      <SelectItem value="discuss" className="font-body">Prefer to Discuss</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-body text-xs" />
                </FormItem>
              )} />
              <FormField control={form.control} name="timeline" render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Expected Timeline *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger className="font-body"><SelectValue placeholder="Select timeline" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="urgent" className="font-body">Urgent (Within 1 month)</SelectItem>
                      <SelectItem value="1-3months" className="font-body">1-3 Months</SelectItem>
                      <SelectItem value="3-6months" className="font-body">3-6 Months</SelectItem>
                      <SelectItem value="6-12months" className="font-body">6-12 Months</SelectItem>
                      <SelectItem value="over-12months" className="font-body">Over 12 Months</SelectItem>
                      <SelectItem value="flexible" className="font-body">Flexible Timeline</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage className="font-body text-xs" />
                </FormItem>
              )} />
            </div>
          )}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-body">Project Description *</FormLabel>
                  <FormControl><Textarea placeholder="Please tell us about your project, including site location, key requirements, and any specific goals or constraints..." className="min-h-[200px] font-body resize-none" {...field} /></FormControl>
                  <div className="flex justify-between items-center">
                    <FormMessage className="font-body text-xs" />
                    <span className="text-xs text-muted-foreground font-body">{field.value?.length || 0} / 2000</span>
                  </div>
                </FormItem>
              )} />
              <div className="bg-band rounded-sm p-4">
                <h4 className="text-sm font-body font-semibold text-foreground mb-2">What happens next?</h4>
                <ul className="space-y-2 text-xs text-muted-foreground font-body">
                  <li className="flex items-start gap-2"><CircleCheck className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>We'll review your inquiry within 24 hours</span></li>
                  <li className="flex items-start gap-2"><CircleCheck className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>A team member will contact you to schedule a consultation</span></li>
                  <li className="flex items-start gap-2"><CircleCheck className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" /><span>We'll prepare a preliminary proposal and timeline</span></li>
                </ul>
              </div>
            </div>
          )}
          <div className="flex justify-between pt-6">
            <Button type="button" variant="outline" onClick={goPrevious} disabled={step === 1} className="font-body"><ChevronLeft className="w-4 h-4 mr-2" />Previous</Button>
            {step < totalSteps ? (
              <Button type="button" onClick={goNext} className="font-body">Next<ChevronRight className="w-4 h-4 ml-2" /></Button>
            ) : (
              <Button type="submit" disabled={submitting} className="font-body">{submitting ? 'Submitting...' : 'Submit Inquiry'}</Button>
            )}
          </div>
        </form>
      </Form>
    </Card>
  )
}

export default InquiryForm
