import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { lazy, Suspense, useEffect } from 'react'
import Navbar from './components/Navbar'
import { ArrowUpRight } from 'lucide-react'
import WhatsAppButton from './components/WhatsAppButton'

const About = lazy(() => import('./pages/About'))
const Services = lazy(() => import('./pages/Services'))
const Projects = lazy(() => import('./pages/Projects'))
const Process = lazy(() => import('./pages/Process'))
const Contact = lazy(() => import('./pages/Contact'))




function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}


function Home() {
  return (
    <main className="bg-[#F4EFE5]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[680px] items-center overflow-hidden px-6 py-24 md:px-16 lg:px-24">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=70&w=1400&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, rgba(15,15,15,0.72), rgba(15,15,15,0.15))',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-3xl text-white">

          <p className="mb-7 text-xs font-medium tracking-[0.35em] text-[#D8BC8A]">
            MEHRAFIZA ARCHITECTS & DEVELOPERS
          </p>

          <h1 className="font-serif text-5xl leading-tight md:text-7xl lg:text-8xl">
            Spaces Shaped
            <br />
            by Vision.
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-8 text-white/80 md:text-base">
            Thoughtful architecture. Timeless design.
            Beautiful spaces created around the way you live.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              to="/projects"
              className="inline-flex items-center bg-[#C6A46B] px-7 py-4 text-xs tracking-widest text-[#171717] transition hover:bg-white"
            >
              EXPLORE PROJECTS →
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-[#C6A46B] px-8 py-4 text-sm text-[#171717] transition-colors duration-300 hover:bg-[#F4EFE5] hover:text-[#171717]"
            >
              START A PROJECT
            </Link>

          </div>

        </div>

        <div className="absolute bottom-8 right-10 hidden text-xs tracking-[0.25em] text-white/70 md:block">
          DREAM · DESIGN · BUILD
        </div>

      </section>

      {/* INTRODUCTION SECTION */}
      <section className="bg-[#F4EFE5] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-[1300px] items-center gap-12 md:grid-cols-2 md:gap-20">

          <div>
            <p className="mb-6 text-xs tracking-[0.3em] text-[#8A642F]">
              GET TO KNOW US
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#171717] md:text-5xl">
              Design with purpose.
              <br />
              Spaces with meaning.
            </h2>

            <div className="mt-7 h-[2px] w-16 bg-[#8A642F]" />

            <p className="mt-7 text-sm leading-8 text-[#70665B]">
              At MEHRAFIZA Architects & Developers, we believe that
              every space begins with an idea and becomes meaningful
              through thoughtful design.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#70665B]">
              Our approach brings together creativity, functionality
              and attention to detail to shape spaces that reflect
              the people who experience them.
            </p>

            <Link
              to="/about"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#C6A46B] pb-2 text-xs tracking-[0.15em] text-[#171717] transition hover:text-[#8A642F]"
            >
              DISCOVER OUR STORY →
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200&auto=format&fit=crop"
              alt="Contemporary architectural interior"
              className="h-[420px] w-full object-cover md:h-[540px]"
            />

            <div className="absolute -bottom-5 -left-5 hidden h-28 w-28 border border-[#C6A46B] md:block" />
          </div>

        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section className="bg-white px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-[1300px]">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs tracking-[0.3em] text-[#8A642F]">
                OUR PORTFOLIO
              </p>

              <h2 className="font-serif text-4xl text-[#171717] md:text-5xl">
                Selected Works
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#70665B]">
                A glimpse into architectural possibilities,
                thoughtful spaces and considered design.
              </p>
            </div>

            <Link
              to="/projects"
              className="text-xs tracking-[0.15em] text-[#171717] transition hover:text-[#8A642F]"
            >
              VIEW ALL PROJECTS →
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            <article className="group">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=900&auto=format&fit=crop"
                  alt="Contemporary residential architecture concept"
                  className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-6 text-xs tracking-[0.2em] text-[#8A642F]">
                RESIDENTIAL DESIGN
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#171717]">
                Contemporary Living
              </h3>
              <p className="mt-2 text-xs text-[#70665B]">
                Concept imagery · Portfolio placeholder
              </p>
            </article>

            <article className="group">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=900&auto=format&fit=crop"
                  alt="Modern commercial architecture concept"
                  className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-6 text-xs tracking-[0.2em] text-[#8A642F]">
                COMMERCIAL DESIGN
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#171717]">
                Modern Architecture
              </h3>
              <p className="mt-2 text-xs text-[#70665B]">
                Concept imagery · Portfolio placeholder
              </p>
            </article>

            <article className="group">
              <div className="overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=900&auto=format&fit=crop"
                  alt="Contemporary interior design concept"
                  className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-6 text-xs tracking-[0.2em] text-[#8A642F]">
                INTERIOR DESIGN
              </p>
              <h3 className="mt-2 font-serif text-2xl text-[#171717]">
                Timeless Interiors
              </h3>
              <p className="mt-2 text-xs text-[#70665B]">
                Concept imagery · Portfolio placeholder
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="bg-[#F4EFE5] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-[1300px]">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-5 text-xs tracking-[0.3em] text-[#8A642F]">
              WHAT WE DO
            </p>

            <h2 className="font-serif text-4xl text-[#171717] md:text-5xl">
              Our Expertise
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#70665B]">
              Thoughtful solutions that bring together design,
              functionality and attention to detail.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">

            <article className="border border-[#C6A46B]/30 bg-white p-9 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <span className="text-sm tracking-[0.2em] text-[#8A642F]">
                01
              </span>

              <h3 className="mt-8 font-serif text-2xl text-[#171717]">
                Architectural Design
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#70665B]">
                Thoughtfully planned architectural spaces that
                balance visual character, functionality and
                the needs of everyday life.
              </p>

              <p className="mt-8 text-xs tracking-widest text-[#8A642F]">
                DESIGN WITH PURPOSE
              </p>
            </article>

            <article className="border border-[#C6A46B]/30 bg-white p-9 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <span className="text-sm tracking-[0.2em] text-[#8A642F]">
                02
              </span>

              <h3 className="mt-8 font-serif text-2xl text-[#171717]">
                Interior Design
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#70665B]">
                Carefully considered interiors that combine
                materials, lighting, comfort and timeless
                visual appeal.
              </p>

              <p className="mt-8 text-xs tracking-widest text-[#8A642F]">
                BEAUTY IN DETAIL
              </p>
            </article>

            <article className="border border-[#C6A46B]/30 bg-white p-9 transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <span className="text-sm tracking-[0.2em] text-[#8A642F]">
                03
              </span>

              <h3 className="mt-8 font-serif text-2xl text-[#171717]">
                Planning & Visualisation
              </h3>

              <p className="mt-5 text-sm leading-8 text-[#70665B]">
                Design development, spatial planning and
                visual presentations to help bring ideas
                closer to reality.
              </p>

              <p className="mt-8 text-xs tracking-widest text-[#8A642F]">
                IDEAS INTO FORM
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* DESIGN PHILOSOPHY SECTION */}
      <section className="bg-[#171717] px-6 py-28 text-white md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-[1300px] items-center gap-14 md:grid-cols-2">

          <div>
            <p className="mb-6 text-xs tracking-[0.3em] text-[#C6A46B]">
              OUR PHILOSOPHY
            </p>

            <h2 className="font-serif text-4xl leading-tight md:text-6xl">
              Beyond spaces.
              <br />
              Creating experiences.
            </h2>

            <div className="my-8 h-[2px] w-16 bg-[#C6A46B]" />

            <p className="max-w-lg text-sm leading-8 text-white/65">
              We believe architecture is more than creating buildings.
              It is about understanding people, respecting the
              surroundings and shaping environments that feel
              meaningful.
            </p>

            <p className="mt-5 max-w-lg text-sm leading-8 text-white/65">
              Every detail matters. Every space tells a story.
              Our aim is to bring thoughtful ideas into
              carefully considered design.
            </p>

            <p className="mt-9 text-xs tracking-[0.3em] text-[#C6A46B]">
              DREAM · DESIGN · BUILD
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=85&w=1200&auto=format&fit=crop"
              alt="Contemporary architectural design and living space"
              className="h-[450px] w-full object-cover md:h-[560px]"
            />
          </div>

        </div>
      </section>
      {/* FINAL CALL TO ACTION */}
      <section className="bg-[#F4EFE5] px-6 py-24 text-center md:px-16">
        <div className="mx-auto max-w-3xl">
          <p className="mb-6 text-xs tracking-[0.3em] text-[#70665B]">
            LET'S CREATE SOMETHING MEANINGFUL
          </p>

          <h2 className="font-serif text-4xl leading-tight text-[#171717] md:text-6xl">
            Have a vision for your space?
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#70665B]">
            Every remarkable space begins with an idea.
            Let's discuss yours and explore what's possible.
          </p>

          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-3 bg-[#C6A46B] px-8 py-4 text-xs tracking-[0.2em] text-[#171717] transition-colors duration-300 hover:bg-[#171717] hover:text-white"
          >
            START A CONVERSATION
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />

      <Suspense fallback={<div className="min-h-screen bg-[#F4EFE5]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/process" element={<Process />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  )
}

function Footer() {
  return (
    <footer className="bg-[#171717] px-6 py-16 text-white md:px-16 lg:px-24">
      <div className="mx-auto max-w-[1300px]">

        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-3">

          <div>
            <img
              src="/logo.webp"
              alt="MEHRAFIZA logo"
              className="mb-5 h-20 w-auto object-contain"
            />
            <p className="text-xs tracking-[0.25em] text-[#C6A46B]">
              DREAM · DESIGN · BUILD
            </p>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
              Thoughtful architecture and meaningful spaces,
              shaped through design and creativity.
            </p>
          </div>

          <div>
            <h3 className="mb-6 text-sm tracking-widest text-[#C6A46B]">
              EXPLORE
            </h3>
            <div className="flex flex-col gap-4 text-sm text-white/65">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/services">Services</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/process">Our Process</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <h3 className="mb-6 text-sm tracking-widest text-[#C6A46B]">
              LET'S CONNECT
            </h3>
            <p className="text-sm leading-7 text-white/65">
              Have a project in mind?
              <br />
              We'd love to hear about your vision.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 border border-[#C6A46B] px-5 py-3 text-xs tracking-widest text-[#C6A46B] transition-colors hover:bg-[#C6A46B] hover:text-[#171717]"
            >
              CONTACT US <ArrowUpRight size={15} />
            </Link>
          </div>

        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/70 md:flex-row">
          <p>© {new Date().getFullYear()} MEHRAFIZA. All rights reserved.</p>
          <p>MEHRAFIZA ARCHITECTS & DEVELOPERS</p>
        </div>

      </div>
    </footer>
  )
}

export default App
