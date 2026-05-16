import { site } from "@/lib/site"

export function WhatsappFab() {
  const text = encodeURIComponent(
    "Hi Gym Zone! I'd like to book a free trial day. My name is "
  )
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_30px_rgba(37,211,102,0.5)] transition-transform hover:scale-105 active:translate-y-px sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
        <path d="M19.05 4.91A10 10 0 0 0 4.84 19.06L4 22l3.05-.8a10 10 0 0 0 4.93 1.26h.01A10 10 0 0 0 19.05 4.91zM12 20.6h-.01a8.6 8.6 0 0 1-4.39-1.2l-.31-.19-1.81.48.48-1.77-.2-.32a8.6 8.6 0 1 1 16.18-4 8.55 8.55 0 0 1-9.94 7zm4.93-6.45c-.27-.13-1.6-.79-1.84-.88-.25-.09-.43-.13-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.13-1.14-.42-2.18-1.34a8.18 8.18 0 0 1-1.51-1.88c-.16-.27 0-.41.12-.55.12-.12.27-.32.4-.48.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.48-.07-.13-.61-1.47-.83-2.01-.22-.53-.45-.46-.61-.47h-.52a1 1 0 0 0-.72.34A3.06 3.06 0 0 0 5.5 8.45c0 1.34.97 2.63 1.1 2.81.13.18 1.9 2.9 4.6 4.06.64.28 1.14.44 1.53.57.64.2 1.22.18 1.68.11.51-.08 1.6-.65 1.83-1.27.22-.62.22-1.16.16-1.27-.07-.11-.25-.18-.52-.31z" />
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}
