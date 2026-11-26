"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { getCopy, type AppLanguage } from "@/lib/languages"

export default function KeyboardInput({ onAddWord, language }: { onAddWord?: (word: string) => void; language: AppLanguage }) {
  const [typedWord, setTypedWord] = useState("")
  const text = getCopy(language)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const word = typedWord.trim()
    if (!word) return
    onAddWord?.(word)
    setTypedWord("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-w-0 items-center gap-2">
      <label className="sr-only" htmlFor="typed-word">{text.wordInputLabel}</label>
      <input
        id="typed-word"
        type="text"
        value={typedWord}
        onChange={(event) => setTypedWord(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) {
            event.preventDefault()
          }
        }}
        placeholder={text.wordPlaceholder}
        autoComplete="off"
        className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
      />
      <button
        type="submit"
        disabled={!typedWord.trim()}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-white transition-colors hover:bg-indigo-700 active:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 focus-visible:ring-offset-2"
        aria-label={text.addWord}
        title="Add word"
      >
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </form>
  )
}
