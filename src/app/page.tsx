
import Header from '../components/Header'
import ChatUI from '../components/ChatUI'
import ScreenUI from '@/components/ScreenUI'

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col">
            <Header />

            <section className="flex-1 flex items-start justify-center py-12 px-6">

                <div className="flex flex-col gap-15 md:flex-row md:items-start md:justify-center w-full max-w-10xl">

                    {/* Bloc gauche */}
                    <div className="flex-1 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
                        Agentic <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500">AI</span>
                    </h1>
                    <p className="mt-4 text-slate-300">
                        Un agent 100% à votre disposition pour tout renseignement dont vous aurez besoin!
                    </p>
                    <div className="w-full mt-10">
                        <ChatUI />
                    </div>
                    </div>

                    {/* Bloc droit */}
                    <div className="flex-1 text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
                        Votre <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-500">Ecran</span>
                    </h1>
                    <p className="mt-4 text-slate-300">
                        Ici vous avez la possibilité de visualiser Certaines réprésentations venant de notre agent!
                    </p>
                    <div className="w-full mt-10">
                        <ScreenUI />
                    </div>
                    </div>

                </div>

            </section>

        </main>
    )
}