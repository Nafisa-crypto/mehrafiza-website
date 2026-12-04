
import { ArrowUpRight, Building2, Home, Sofa, Ruler, Layers, Box } from 'lucide-react'
import { Link } from 'react-router-dom'

const services = [
    {
        number: '01',
        title: 'Architectural Design',
        description: 'Thoughtful architectural concepts that balance aesthetics, functionality and the character of each space.',
        icon: Building2,
    },
    {
        number: '02',
        title: 'Residential Architecture',
        description: 'Design concepts for homes that bring together comfort, practical planning and considered details.',
        icon: Home,
    },
    {
        number: '03',
        title: 'Commercial Architecture',
        description: 'Functional and visually coherent concepts for professional and commercial environments.',
        icon: Layers,
    },
    {
        number: '04',
        title: 'Interior Design',
        description: 'Interior concepts that consider materials, lighting, proportions and the experience of a space.',
        icon: Sofa,
    },
    {
        number: '05',
        title: 'Space Planning',
        description: 'Organised layouts that make thoughtful use of available space and movement.',
        icon: Ruler,
    },
    {
        number: '06',
        title: '3D Visualisation',
        description: 'Visual representations that help communicate and explore design concepts.',
        icon: Box,
    },

    {
        number: '07',
        title: 'Turnkey Interior Projects',
        description: 'Complete interior project solutions, bringing together design coordination, material selection and execution to deliver spaces from concept to completion.',
        icon: Building2,
    },
]

export default function Services() {
    return (
        <main className="bg-[#F4EFE5] text-[#171717]">
            <section className="relative flex min-h-[55vh] items-center overflow-hidden bg-[#171717] px-6 py-24 text-white md:px-16">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.85),rgba(0,0,0,0.25)),url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')] bg-cover bg-center" />
                <div className="relative mx-auto w-full max-w-7xl">
                    <p className="mb-5 text-xs tracking-[0.35em] text-[#C6A46B]">WHAT WE DO</p>
                    <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
                        Design shaped around the way you live.
                    </h1>
                    <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 md:text-base">
                        Exploring spaces through thoughtful planning, creative ideas and attention to detail.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 md:px-16 md:py-28">
                <div className="mb-14 max-w-2xl">
                    <p className="mb-4 text-xs tracking-[0.3em] text-[#8C8173]">OUR SERVICES</p>
                    <h2 className="font-serif text-4xl leading-tight md:text-5xl">
                        From the first idea to a considered space.
                    </h2>
                    <p className="mt-6 text-sm leading-7 text-[#6F675D]">
                        Every project begins with understanding its purpose, people and possibilities.
                        Our service areas are outlined below.
                    </p>
                </div>

                <div className="grid gap-px bg-[#D8D0C3] sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => {
                        const Icon = service.icon

                        return (
                            <article
                                key={service.number}
                                className="group min-h-72 bg-[#F4EFE5] p-8 transition-colors duration-300 hover:bg-white md:p-10"
                            >
                                <div className="mb-12 flex items-center justify-between">
                                    <span className="text-xs tracking-widest text-[#8C8173]">
                                        {service.number}
                                    </span>
                                    <Icon size={27} strokeWidth={1.2} className="text-[#C6A46B]" />
                                </div>

                                <h3 className="font-serif text-2xl">{service.title}</h3>
                                <p className="mt-4 text-sm leading-7 text-[#6F675D]">
                                    {service.description}
                                </p>
                                <div className="mt-7 h-px w-10 bg-[#C6A46B] transition-all duration-300 group-hover:w-20" />
                            </article>
                        )
                    })}
                </div>
            </section>

            <section className="bg-[#171717] px-6 py-20 text-white md:px-16 md:py-24">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">
                    <div className="max-w-2xl">
                        <p className="mb-5 text-xs tracking-[0.3em] text-[#C6A46B]">LET'S CREATE</p>
                        <h2 className="font-serif text-4xl leading-tight md:text-6xl">
                            Have a space in mind?
                        </h2>
                        <p className="mt-6 max-w-lg text-sm leading-7 text-white/65">
                            Tell us about your vision and start a conversation with MEHRAFIZA.
                        </p>
                    </div>

                    <Link
                        to="/contact"
                        className="inline-flex w-fit items-center gap-3 border border-[#C6A46B] px-7 py-4 text-sm text-white transition-colors hover:bg-[#C6A46B] hover:text-[#171717]"
                    >
                        Discuss Your Project <ArrowUpRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    )
}
