import { createClient } from '@supabase/supabase-js'
export type Enquiry = { name:string; email:string; phone:string; type:string; message:string }
export async function submitEnquiry(payload: Enquiry): Promise<string> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  if (url && key) {
    const supabase = createClient(url, key)
    const { error } = await supabase.from('enquiries').insert({
      name: payload.name, email: payload.email, phone: payload.phone, type: payload.type, message: payload.message
    })
    if (error) throw error
    return 'Thank you. Your enquiry has been submitted successfully.'
  }
  const subject = encodeURIComponent(`Portfolio enquiry — ${payload.type}`)
  const body = encodeURIComponent(`Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone || 'Not provided'}\nEnquiry: ${payload.type}\n\nMessage:\n${payload.message}`)
  window.location.href = `mailto:hello@subhadipdigitalsolutions.com?subject=${subject}&body=${body}`
  return 'Your email application has been opened with the enquiry details. Please send the email to complete your enquiry.'
}
