
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react'

export default function Contact() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: '',
    })

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        try {
            await emailjs.send(
                'service_zb32h97',
                'template_6uq9dax',
                {
                    name: form.name,
                    email: form.email,
                    phone: form.phone,
                    project_type: form.projectType,
                    message: form.message,
                },
                {
                    publicKey: 'Ie5uhe7FEDQV5-TuV',
                }
            )

            alert('Thank you! Your enquiry has been sent successfully.')

            setForm({
                name: '',
                email: '',
                phone: '',
                projectType: '',
                message: '',
            })
        } catch (error) {
            const emailError = error as { status?: number; text?: string }

            console.error('EmailJS status:', emailError.status)
            console.error('EmailJS details:', emailError.text)

            alert('Sorry, your enquiry could not be sent. Please try again.')
        }
    }

    const inputClass =
        'w-full border-b border-[#D8D0C3] bg-transparent py-4 text-sm outline-none transition-colors placeholder:text-[#8C8173] focus:border-[#C6A46B]'

    return (
        <main className="bg-[#F4EFE5] text-[#171717]">
            <section className="bg-[#171717] px-6 py-24 text-white md:px-16 md:py-32">
                <div className="mx-auto max-w-7xl">
                    <p className="mb-5 text-xs tracking-[0.35em] text-[#C6A46B]">
                        GET IN TOUCH
                    </p>
                    <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
                        Let's talk about your vision.
                    </h1>
                    <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 md:text-base">
                        Have an idea, a space or a project in mind? We'd be glad to hear from you.
                    </p>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-16 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-16 md:py-28">
                <div>
                    <p className="mb-4 text-xs tracking-[0.3em] text-[#8C8173]">
                        CONTACT DETAILS
                    </p>
                    <h2 className="font-serif text-4xl leading-tight">
                        Start a conversation.
                    </h2>
                    <p className="mt-6 max-w-md text-sm leading-7 text-[#6F675D]">
                        Tell us a little about what you have in mind. You can reach out using
                        the contact details confirmed by the studio.
                    </p>

                    <div className="mt-12 space-y-8">
                        <div className="flex items-start gap-4">
                            <Mail className="mt-1 text-[#C6A46B]" size={21} />
                            <div>
                                <p className="text-xs tracking-widest text-[#8C8173]">EMAIL</p>
                                <p className="mt-2 text-sm">mehrafiza.projects@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <Phone className="mt-1 text-[#C6A46B]" size={21} />
                            <div>
                                <p className="text-xs tracking-widest text-[#8C8173]">PHONE</p>
                                <a
                                    href="tel:+919440539026"
                                    className="mt-2 inline-block text-sm transition-colors hover:text-[#C6A46B]"
                                >
                                    9440539026
                                </a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <MapPin className="mt-1 text-[#C6A46B]" size={21} />
                            <div>
                                <p className="text-xs tracking-widest text-[#8C8173]">LOCATION</p>
                                <p className="mt-2 text-sm">Studio location to be added</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-14 border-t border-[#D8D0C3] pt-7">
                        <p className="text-xs tracking-widest text-[#8C8173]">FOUNDER</p>
                        <p className="mt-2 font-serif text-2xl">Shaik Mohammad Rafi</p>
                    </div>
                </div>

                <div className="bg-white p-7 md:p-12">
                    <p className="mb-3 text-xs tracking-[0.3em] text-[#8C8173]">
                        PROJECT ENQUIRY
                    </p>
                    <h2 className="font-serif text-3xl md:text-4xl">
                        Tell us about your project.
                    </h2>

                    <form onSubmit={handleSubmit} className="mt-9 space-y-5">
                        <div>
                            <label className="text-xs text-[#6F675D]" htmlFor="name">
                                Your Name *
                            </label>
                            <input
                                id="name"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className={inputClass}
                                required
                            />
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <div>
                                <label className="text-xs text-[#6F675D]" htmlFor="email">
                                    Email Address *
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Your email"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            <div>
                                <label className="text-xs text-[#6F675D]" htmlFor="phone">
                                    Phone Number
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={form.phone}
                                    onChange={handleChange}
                                    placeholder="Your phone number"
                                    className={inputClass}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs text-[#6F675D]" htmlFor="projectType">
                                Project Type
                            </label>
                            <select
                                id="projectType"
                                name="projectType"
                                value={form.projectType}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select project type</option>
                                <option value="Residential">Residential</option>
                                <option value="Commercial">Commercial</option>
                                <option value="Interior Design">Interior Design</option>
                                <option value="Turnkey Interior Projects">Turnkey Interior Projects</option>
                                <option value="Space Planning">Space Planning</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div>
                            <label className="text-xs text-[#6F675D]" htmlFor="message">
                                Tell us about your project *
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Share your ideas, requirements or questions..."
                                rows={5}
                                className={`${inputClass} resize-none`}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="mt-5 inline-flex items-center gap-3 bg-[#171717] px-8 py-4 text-sm text-white transition-colors hover:bg-[#C6A46B] hover:text-[#171717]"
                        >
                            Send Enquiry <ArrowUpRight size={18} />
                        </button>

                        <p className="text-xs leading-6 text-[#8C8173]">
                            Your enquiry will be sent directly to the MEHRAFIZA team.
                            We appreciate your interest and will get back to you soon.
                        </p>
                    </form>
                </div>
            </section>
        </main>
    )
}
