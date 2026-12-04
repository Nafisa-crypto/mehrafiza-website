
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const projects = [
    {
        number: '01',
        title: 'Contemporary Residence',
        category: 'RESIDENTIAL ARCHITECTURE',
        location: 'Project location placeholder',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
        size: 'large',
    },
    {
        number: '02',
        title: 'Modern Living Spaces',
        category: 'INTERIOR DESIGN',
        location: 'Project location placeholder',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
        size: 'small',
    },
    {
        number: '03',
        title: 'Minimalist Architecture',
        category: 'ARCHITECTURAL DESIGN',
        location: 'Project location placeholder',
        image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85',
        size: 'small',
    },
    {
        number: '04',
        title: 'Elegant Residential Concept',
        category: 'RESIDENTIAL DESIGN',
        location: 'Project location placeholder',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85',
        size: 'large',
    },
]

export default function Projects() {
    return (
        <main className="bg-[#F4EFE5] text-[#171717]">
            <section className="bg-[#171717] px-6 py-24 text-white md:px-16 md:py-32">
                <div className="mx-auto max-w-7xl">
                    <p className="mb-5 text-xs tracking-[0.35em] text-[#C6A46B]">
                        SELECTED WORK
                    </p>
                    <h1 className="max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
                        Spaces that tell a story.
                    </h1>
                    <p className="mt-7 max-w-xl text-sm leading-7 text-white/65 md:text-base">
                        A collection of architectural ideas, spatial concepts and design possibilities.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 md:px-16 md:py-28">
                <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <p className="mb-4 text-xs tracking-[0.3em] text-[#8C8173]">
                            THE PORTFOLIO
                        </p>
                        <h2 className="font-serif text-4xl md:text-5xl">
                            A study in design.
                        </h2>
                    </div>
                    <p className="max-w-md text-sm leading-7 text-[#6F675D]">
                        Explore a selection of visual references representing the kinds of
                        spaces and design directions this portfolio may feature.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {projects.map((project) => (
                        <article key={project.number} className="group">
                            <div className="relative overflow-hidden bg-[#DDD5C8]">
                                <img
                                    src={project.image}
                                    alt={`Illustrative architecture reference for ${project.title}`}
                                    className="h-[300px] w-full object-cover transition-transform duration-700 group-hover:scale-105 md:h-[420px]"
                                />
                                <div className="absolute left-4 top-4 bg-[#171717]/80 px-4 py-2 text-xs tracking-widest text-white">
                                    CONCEPT IMAGE
                                </div>
                            </div>

                            <div className="flex items-start justify-between gap-4 border-b border-[#D8D0C3] py-6">
                                <div>
                                    <p className="mb-3 text-[10px] tracking-[0.25em] text-[#8C8173]">
                                        {project.number} / {project.category}
                                    </p>
                                    <h3 className="font-serif text-2xl md:text-3xl">
                                        {project.title}
                                    </h3>
                                    <p className="mt-2 text-xs text-[#8C8173]">
                                        {project.location}
                                    </p>
                                </div>
                                <ArrowUpRight
                                    size={22}
                                    strokeWidth={1.2}
                                    className="mt-2 shrink-0 text-[#C6A46B]"
                                />
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mt-10 text-center text-xs leading-6 text-[#8C8173]">
                    Portfolio preview — all images are illustrative references, not verified MEHRAFIZA projects.
                </p>
            </section>

            <section className="bg-[#E9E1D5] px-6 py-20 text-center md:px-16 md:py-24">
                <p className="mb-5 text-xs tracking-[0.3em] text-[#8C8173]">
                    HAVE A PROJECT IN MIND?
                </p>
                <h2 className="mx-auto max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
                    Let's create something meaningful.
                </h2>
                <Link
                    to="/contact"
                    className="mt-9 inline-flex items-center gap-3 bg-[#C6A46B] px-8 py-4 text-sm text-[#171717] transition-colors duration-300 hover:bg-[#171717] hover:text-white"
                >
                    Start a Conversation <ArrowUpRight size={18} />
                </Link>
            </section>
        </main>
    )
}
