
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const steps = [
    {
        number: '01',
        title: 'Initial Conversation',
        description:
            'We begin by understanding your vision, requirements, preferences and expectations for the project.',
    },
    {
        number: '02',
        title: 'Understanding the Space',
        description:
            'We explore the project brief, available space, practical requirements and design possibilities.',
    },
    {
        number: '03',
        title: 'Concept Development',
        description:
            'Ideas begin to take shape through design concepts, spatial planning and creative exploration.',
    },
    {
        number: '04',
        title: 'Design Refinement',
        description:
            'The proposed direction is reviewed and refined around the project requirements and feedback.',
    },
    {
        number: '05',
        title: 'Design Presentation',
        description:
            'The developed design is presented in a clear format to help communicate the overall vision.',
    },
    {
        number: '06',
        title: 'Execution & Coordination',
        description: 'The approved design moves into execution through coordination of materials, workmanship and on-site activities.',
    },
    {
        number: '07',
        title: 'Final Handover',
        description: 'The completed space is reviewed, finishing details are addressed and the project is handed over to the client',
    }
]

export default function Process() {
    return (
        <main className="bg-[#F4EFE5] text-[#171717]">
            <section className="relative flex min-h-[55vh] items-center overflow-hidden bg-[#171717] px-6 py-24 text-white md:px-16">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.85),rgba(0,0,0,0.2)),url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85')] bg-cover bg-center" />
                <div className="relative mx-auto w-full max-w-7xl">
                    <p className="mb-5 text-xs tracking-[0.35em] text-[#C6A46B]">
                        HOW WE WORK
                    </p>
                    <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
                        Every great space begins with an idea.
                    </h1>
                    <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 md:text-base">
                        A considered approach to understanding, exploring and developing spaces.
                    </p>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-6 py-20 md:px-16 md:py-28">
                <div className="mb-16 max-w-2xl">
                    <p className="mb-4 text-xs tracking-[0.3em] text-[#8C8173]">
                        OUR APPROACH
                    </p>
                    <h2 className="font-serif text-4xl leading-tight md:text-5xl">
                        A thoughtful journey from vision to design.
                    </h2>
                    <p className="mt-6 text-sm leading-7 text-[#6F675D]">
                        Each project is different. Our process is intended to create clarity,
                        encourage collaboration and keep the design direction connected to
                        the original vision.
                    </p>
                </div>

                <div className="border-t border-[#D8D0C3]">
                    {steps.map((step) => (
                        <article
                            key={step.number}
                            className="grid gap-5 border-b border-[#D8D0C3] py-10 md:grid-cols-[100px_1fr_1.2fr] md:items-start md:gap-10 md:py-14"
                        >
                            <span className="text-sm tracking-widest text-[#C6A46B]">
                                {step.number}
                            </span>

                            <h3 className="font-serif text-2xl md:text-3xl">
                                {step.title}
                            </h3>

                            <p className="max-w-lg text-sm leading-7 text-[#6F675D]">
                                {step.description}
                            </p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="bg-[#171717] px-6 py-20 text-white md:px-16 md:py-24">
                <div className="mx-auto max-w-7xl">
                    <p className="mb-5 text-xs tracking-[0.3em] text-[#C6A46B]">
                        THE FIRST STEP
                    </p>
                    <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                        <div>
                            <h2 className="max-w-2xl font-serif text-4xl leading-tight md:text-6xl">
                                It all starts with a conversation.
                            </h2>
                            <p className="mt-6 max-w-lg text-sm leading-7 text-white/65">
                                Share your ideas with us and let's explore the possibilities.
                            </p>
                        </div>

                        <Link
                            to="/contact"
                            className="inline-flex w-fit items-center gap-3 border border-[#C6A46B] px-7 py-4 text-sm text-white transition-colors hover:bg-[#C6A46B] hover:text-[#171717]"
                        >
                            Get in Touch <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    )
}
