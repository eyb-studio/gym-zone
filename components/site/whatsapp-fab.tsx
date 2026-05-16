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
      <svg
        viewBox="0 0 32 32"
        className="size-5"
        aria-hidden
        role="img"
      >
        <path
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16.003 0C7.174 0 .002 7.17 0 15.992a15.96 15.96 0 0 0 2.137 7.997L0 32l8.205-2.151a15.991 15.991 0 0 0 7.79 1.983h.008c8.832 0 16.005-7.172 16.008-15.994a15.9 15.9 0 0 0-4.685-11.318A15.882 15.882 0 0 0 16.003 0Zm0 29.123h-.005a13.31 13.31 0 0 1-6.776-1.855l-.486-.288-5.034 1.32 1.343-4.91-.317-.504a13.293 13.293 0 0 1-2.038-7.094c.002-7.337 5.972-13.305 13.317-13.305 3.553 0 6.892 1.387 9.404 3.903 2.51 2.518 3.892 5.86 3.891 9.413-.003 7.337-5.973 13.32-13.299 13.32Zm7.292-9.97c-.4-.2-2.365-1.166-2.732-1.3-.366-.134-.633-.2-.9.2-.266.4-1.032 1.3-1.265 1.566-.234.267-.467.3-.867.1-.4-.2-1.687-.622-3.213-1.983-1.187-1.059-1.989-2.368-2.223-2.769-.233-.4-.025-.617.175-.817.18-.18.4-.467.6-.7.2-.234.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.9-2.166-1.233-2.966-.325-.778-.655-.673-.9-.685a17.293 17.293 0 0 0-.767-.014c-.267 0-.7.1-1.067.5-.367.4-1.4 1.366-1.4 3.333 0 1.967 1.434 3.866 1.633 4.132.2.267 2.821 4.307 6.832 6.04 2.546 1.099 3.541 1.193 4.815 1.005.776-.114 2.366-.967 2.7-1.9.333-.934.333-1.733.233-1.9-.1-.167-.367-.267-.767-.467Z"
        />
      </svg>
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}
