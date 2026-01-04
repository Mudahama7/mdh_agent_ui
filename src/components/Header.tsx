import Link from 'next/link'
import { User, Menu } from 'lucide-react'

export default function Header() {
    return (
        <header className="max-w-10xl  px-6 py-6 flex items-center justify-between">
            <div className="flex items-center gap-158">
                <div className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-sky-300 to-indigo-600">Mdh-Agent</div>
                <nav className="hidden md:flex gap-8 text-base text-slate-300">
                    <Link
                        href="#"
                        className="hover:bg-clip-text hover:text-transparent hover:bg-gradient-to-r hover:from-sky-300 hover:to-indigo-600"
                        >
                        Accueil
                    </Link>
                    <Link 
                        href="#"
                        className="hover:bg-clip-text hover:text-transparent hover:bg-gradient-to-r hover:from-sky-300 hover:to-indigo-600"
                        >Nos Statistiques
                    </Link>
                    <Link 
                        href="#"
                        className="hover:bg-clip-text hover:text-transparent hover:bg-gradient-to-r hover:from-sky-300 hover:to-indigo-600"
                        >A Propos
                    </Link>
                </nav>
            </div>

            <div className="flex items-center gap-3">
                <button title='Se Connecter' className="p-2 rounded-full hover:bg-white/6 hover:cursor-pointer">
                    <User size={22} />
                </button>
                <button title="Menu" className="p-2 rounded-full hover:bg-white/6 hover:cursor-pointer">
                    <Menu size={22} />
                </button>
            </div>
        </header>
    )
}
