'use client'
import { useState, useRef, useEffect } from 'react'
import { Send, Trash2 } from 'lucide-react'

export default function ScreenUI() {

    return (
        <div className="w-full h-[650px] max-w-3xl mx-auto mt-8">
            <div className="chat-card rounded-2xl p-6 shadow-2xl border border-[rgba(173, 175, 182, 0.06)]">
                <div className="flex items-center justify-between mb-4">
                    <button className="text-sm px-3 py-1 rounded-full border border-[rgba(167, 142, 142, 0.04)] hover:opacity-90 hover:cursor-pointer">Effacer l'écran</button>
                </div>

                <div className="h-[560px] overflow-y-auto rounded-md p-4 bg-[linear-gradient(180deg,rgba(255,255,255,0.01),transparent)]">
                    
                </div>
            </div>
        </div>
    )
}