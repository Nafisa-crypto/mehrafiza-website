
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navigation = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Our Process', path: '/process' },
    { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-[#F4EFE5]/95 backdrop-blur-md">
            <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-12">

                <Link to="/" className="flex items-center">
                    <img
                        src="/logo.webp"
                        alt="MEHRAFIZA Architects & Developers"
                        className="h-20 md:h-24 w-auto object-contain"
                    />
                </Link>

                <div className="hidden items-center gap-8 lg:flex">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `text-[12px] font-medium tracking-[0.08em] transition-colors ${isActive
                                    ? 'text-[#C6A46B]'
                                    : 'text-[#171717] hover:text-[#C6A46B]'
                                }`
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </div>

                <Link
                    to="/contact"
                    style={{ color: '#FFFFFF' }}
                    className="hidden items-center gap-2 bg-[#171717] px-5 py-3 text-xs tracking-wider transition-colors hover:bg-[#C6A46B] lg:flex"
                >
                    <span>LET'S TALK</span>
                    <ArrowUpRight size={15} />
                </Link>

                <button
                    type="button"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="text-[#171717] lg:hidden"
                >
                    {menuOpen ? <X size={25} /> : <Menu size={25} />}
                </button>
            </nav>

            {menuOpen && (
                <div className="border-t border-black/10 bg-[#F4EFE5] px-6 py-6 lg:hidden">
                    <div className="flex flex-col gap-5">
                        {navigation.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `text-sm tracking-wider ${isActive ? 'text-[#C6A46B]' : 'text-[#171717]'
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        ))}
                    </div>
                </div>
            )}
        </header>
    )
}
