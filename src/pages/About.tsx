
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

function About() {
    return (
        <main className="bg-[#F4EFE5]">

            {/* ABOUT HERO */}
            <section className="relative flex min-h-[65vh] items-center overflow-hidden bg-[#171717] px-6 py-24 md:px-16 lg:px-24">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1800&auto=format&fit=crop"
                        alt="Contemporary architectural interior"
                        className="h-full w-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#171717] via-[#171717]/80 to-transparent" />
                </div>

                <div className="relative z-10 mx-auto w-full max-w-[1300px]">
                    <p className="mb-6 text-xs tracking-[0.35em] text-[#C6A46B]">
                        GET TO KNOW US
                    </p>

                    <h1 className="max-w-3xl font-serif text-5xl leading-tight text-white md:text-7xl">
                        Design begins with
                        <br />
                        understanding.
                    </h1>

                    <p className="mt-8 max-w-xl text-sm leading-8 text-white/65">
                        Discover the thinking, creativity and purpose
                        behind MEHRAFIZA Architects & Developers.
                    </p>

                    <p className="mt-10 text-xs tracking-[0.3em] text-[#C6A46B]">
                        DREAM · DESIGN · BUILD
                    </p>
                </div>
            </section>

            {/* ABOUT INTRODUCTION */}
            <section className="px-6 py-24 md:px-16 lg:px-24">
                <div className="mx-auto max-w-[1300px]">
                    <p className="mb-6 text-xs tracking-[0.3em] text-[#8C8173]">
                        WHO WE ARE
                    </p>

                    <h2 className="max-w-4xl font-serif text-4xl leading-tight text-[#171717] md:text-6xl">
                        Thoughtful spaces.
                        <br />
                        Meaningful experiences.
                    </h2>

                    <div className="mt-10 grid gap-10 md:grid-cols-2">
                        <p className="text-sm leading-8 text-[#8C8173]">
                            MEHRAFIZA Architects & Developers is a design-led
                            brand built around the idea that every space should
                            have a purpose, a character and a story.
                        </p>

                        <p className="text-sm leading-8 text-[#8C8173]">
                            Our approach begins with understanding the people
                            who will use a space, the possibilities of its
                            surroundings and the details that bring a design
                            together.
                        </p>
                    </div>
                </div>
            </section>

            {/* FOUNDER SECTION */}
            <section className="bg-white px-6 py-24 md:px-16 lg:px-24">
                <div className="mx-auto grid max-w-[1300px] items-center gap-14 md:grid-cols-2">

                    <div className="relative">
                        <div className="absolute -left-4 -top-4 h-full w-full border border-[#C6A46B]" />

                        <div className="relative flex min-h-[440px] items-center justify-center bg-[#E8E1D5]">
                            <div className="text-center">
                                <p className="text-xs tracking-[0.3em] text-[#8C8173]">
                                    FOUNDER PORTRAIT
                                </p>
                                <p className="mt-3 text-sm text-[#8C8173]">
                                    Photograph coming soon
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <p className="mb-6 text-xs tracking-[0.3em] text-[#8C8173]">
                            THE PERSON BEHIND MEHRAFIZA
                        </p>

                        <h2 className="font-serif text-4xl leading-tight text-[#171717] md:text-5xl">
                            Shaik Mohammad Rafi
                        </h2>

                        <div className="my-8 h-[2px] w-16 bg-[#C6A46B]" />

                        <p className="text-sm leading-8 text-[#8C8173]">
                            MEHRAFIZA is built on a vision of creating spaces
                            that bring together thoughtful design, purpose
                            and individuality.
                        </p>

                        <p className="mt-5 text-sm leading-8 text-[#8C8173]">
                            With a belief in the value of every detail, the
                            journey of MEHRAFIZA begins with a commitment
                            to shaping meaningful spaces.
                        </p>

                        <p className="mt-8 text-xs tracking-[0.25em] text-[#C6A46B]">
                            DREAM · DESIGN · BUILD
                        </p>
                    </div>

                </div>
            </section>

            {/* STUDIO VALUES */}
            <section className="bg-[#F4EFE5] px-6 py-24 md:px-16 lg:px-24">
                <div className="mx-auto max-w-[1300px]">

                    <div className="mb-16 max-w-2xl">
                        <p className="mb-6 text-xs tracking-[0.3em] text-[#8C8173]">
                            WHAT GUIDES US
                        </p>

                        <h2 className="font-serif text-4xl leading-tight text-[#171717] md:text-6xl">
                            The values behind
                            <br />
                            every design.
                        </h2>

                        <p className="mt-6 text-sm leading-8 text-[#8C8173]">
                            Our approach is shaped by principles that bring
                            clarity, creativity and purpose to the spaces
                            we imagine.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                        <article className="border-t border-[#C6A46B] bg-white p-8">
                            <span className="text-sm tracking-widest text-[#C6A46B]">01</span>
                            <h3 className="mt-8 font-serif text-2xl text-[#171717]">
                                Purposeful Design
                            </h3>
                            <p className="mt-5 text-sm leading-7 text-[#8C8173]">
                                Design that responds to real needs and gives
                                every space a clear purpose.
                            </p>
                        </article>

                        <article className="border-t border-[#C6A46B] bg-white p-8">
                            <span className="text-sm tracking-widest text-[#C6A46B]">02</span>
                            <h3 className="mt-8 font-serif text-2xl text-[#171717]">
                                Attention to Detail
                            </h3>
                            <p className="mt-5 text-sm leading-7 text-[#8C8173]">
                                Thoughtful consideration of materials,
                                proportions and every design element.
                            </p>
                        </article>

                        <article className="border-t border-[#C6A46B] bg-white p-8">
                            <span className="text-sm tracking-widest text-[#C6A46B]">03</span>
                            <h3 className="mt-8 font-serif text-2xl text-[#171717]">
                                Creative Thinking
                            </h3>
                            <p className="mt-5 text-sm leading-7 text-[#8C8173]">
                                Exploring fresh possibilities to create
                                thoughtful and distinctive spaces.
                            </p>
                        </article>

                        <article className="border-t border-[#C6A46B] bg-white p-8">
                            <span className="text-sm tracking-widest text-[#C6A46B]">04</span>
                            <h3 className="mt-8 font-serif text-2xl text-[#171717]">
                                Lasting Value
                            </h3>
                            <p className="mt-5 text-sm leading-7 text-[#8C8173]">
                                Creating spaces intended to remain useful,
                                relevant and meaningful over time.
                            </p>
                        </article>

                    </div>
                </div>
            </section>

            {/* CONTACT LINK */}
            <section className="bg-[#171717] px-6 py-20 text-center">
                <h2 className="font-serif text-4xl text-white md:text-5xl">
                    Let's shape your vision.
                </h2>

                <Link
                    to="/contact"
                    className="mt-8 inline-flex items-center gap-3 bg-[#C6A46B] px-8 py-4 text-xs tracking-widest text-[#171717] transition-colors hover:bg-white"
                >
                    CONTACT US
                    <ArrowUpRight size={16} />
                </Link>
            </section>

        </main>
    )
}

export default About
