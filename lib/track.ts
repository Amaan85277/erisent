type EnquiryEvent = 'whatsapp_tap' | 'call_tap' | 'form_send'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

/** Queues an enquiry event. Nothing leaves the browser until an analytics tool is added. */
export function track(event: EnquiryEvent) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event })
}
