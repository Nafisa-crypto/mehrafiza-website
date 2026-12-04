
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
    const whatsappNumber = '919440539026'

    const message = encodeURIComponent(
        'Hello MEHRAFIZA, I would like to enquire about your architectural services.'
    )

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`

    return (
        <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact MEHRAFIZA on WhatsApp"
            className="fixed bottom-20 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#C6A46B] text-[#171717] shadow-xl transition-transform duration-300 hover:scale-110"
        >
            <MessageCircle size={26} strokeWidth={1.8} />
        </a>
    )
}
