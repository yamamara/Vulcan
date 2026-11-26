"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight } from "lucide-react"

export default function KeyboardInput({ onAddWord }: { onAddWord?: (word: string) => void }) {
    const [typedWord, setTypedWord] = useState("")

    const handleAddWord = () => {
        console.log("[v0] handleAddWord called with:", typedWord)
        console.log("[v0] onAddWord callback exists:", !!onAddWord)
        if (typedWord.trim()) {
            console.log("[v0] Calling onAddWord with:", typedWord.trim())
            onAddWord?.(typedWord.trim())
            setTypedWord("")
            console.log("[v0] Input cleared after adding word")
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        console.log("[v0] Key pressed:", e.key)
        if (e.key === "Enter") {
            console.log("[v0] Enter key detected")
            e.preventDefault()
            handleAddWord()
        }
    }

    return (
        <div className="flex gap-2 items-center">
            <input
                type="text"
                value={typedWord}
                onChange={(e) => {
                    setTypedWord(e.target.value)
                    console.log("[v0] Input changed to:", e.target.value)
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type word..."
                className="flex-1 px-2 sm:px-3 py-2 text-sm sm:text-base rounded-lg border-2 border-indigo-300
          bg-white text-slate-800 placeholder-slate-400
          focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200
          transition-all duration-150"
                aria-label="Type a word to add to sentence"
            />
            <button
                onClick={() => {
                    console.log("[v0] Arrow button clicked")
                    handleAddWord()
                }}
                className="p-2 bg-gradient-to-br from-indigo-500 to-indigo-600
          hover:from-indigo-600 hover:to-indigo-700
          active:scale-95 rounded-lg shadow-md hover:shadow-lg
          transition-all duration-150 border-2 border-indigo-400"
                aria-label="Add typed word to sentence"
                title="Add word (Enter)"
            >
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-white" strokeWidth={2.5} />
            </button>
        </div>
    )
}

