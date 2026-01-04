'use client'
import { useState, useRef, useEffect } from 'react'
import { Send, Mic } from 'lucide-react'

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Message = {
    id: string
    role: 'user' | 'assistant'
    text: string
}

const initial: Message[] = [
    { id: 'm1', role: 'assistant', text: 'Salut ! Comment puis je vous etre utile aujourd\'hui?' },
]

export default function ChatUI() {
    const [messages, setMessages] = useState<Message[]>(initial)
    const [input, setInput] = useState('')
    const bottomRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    async function send() {
        if (!input.trim()) return;

        const text = input.trim();

        const userMessage: Message = {
        id: crypto.randomUUID(),
        role: "user",
        text,
        };

        setMessages(prev => [...prev, userMessage]);
        setInput("");

        try {
        const response = await fetch(
            `http://localhost:8086/bot/chat_with_agent?query=${encodeURIComponent(text)}`
        );

        const data = await response.json();

        const botMessage: Message = {
            id: crypto.randomUUID(),
            role: "assistant",
            text: data.content,
        };

        setMessages(prev => [...prev, botMessage]);

        } catch (error) {
        setMessages(prev => [
            ...prev,
            {
            id: crypto.randomUUID(),
            role: "assistant",
            text: "❌ Erreur lors de la communication avec le serveur",
            },
        ]);
        }

    }

    return (
        <div className="w-full h-[650px] max-w-3xl mx-auto mt-8">
            <div className="chat-card rounded-2xl p-6 shadow-2xl border border-[rgba(62, 62, 61, 0.01)]">
                <div className="flex items-center justify-between mb-4">
                    <button
                        onClick={() => setMessages((initial))} 
                        className="text-sm px-3 py-1 rounded-full border border-[rgba(167, 142, 142, 0.04)] hover:opacity-90 hover:cursor-pointer">
                            Vider le Chat
                    </button>
                </div>

                <div className="h-[500px] overflow-y-auto rounded-md p-4 bg-[linear-gradient(180deg,rgba(255,255,255,0.01),transparent)]">
                    {messages.map(msg => (
                        <div key={msg.id} className={`flex gap-3 mb-4 ${msg.role === 'assistant' ? 'items-start' : 'flex-row-reverse items-end'}`}>
                            <div className="w-10 h-10 rounded-md bg-sky-600/20 flex items-center justify-center text-xs">{msg.role === 'assistant' ? 'AI' : 'U'}</div>
                            <div className="flex-1 justify-center">
                                <div className={`p-3 rounded-lg ${msg.role === 'assistant' ? 'bg-[rgba(10,20,30,0.45)] border border-[rgba(124,151,255,0.04)]' : 'bg-slate-700/30'} text-sm text-justify`}>
                                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                        {msg.text}
                                    </ReactMarkdown>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={bottomRef} />
                </div>

                <div className="mt-4">
                    <div className="flex gap-3 items-center">
                    
                        {/* <button
                            className="p-3 rounded-full border border-[rgba(176, 169, 169, 0.04)] hover:opacity-100 hover:cursor-pointer"
                        >
                            <Mic size={20} />
                        </button> */}
                        
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') send() }}
                            className="flex-1 bg-transparent border border-[rgba(74, 71, 71, 0.04)] rounded-xl px-4 py-3 placeholder:text-slate-400 outline-none"
                            placeholder="Entrer votre requete..."
                        />
                       <button
                            onClick={send}
                            className="p-3 rounded-full border border-[rgba(176, 169, 169, 0.04)] hover:opacity-100 hover:cursor-pointer"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}