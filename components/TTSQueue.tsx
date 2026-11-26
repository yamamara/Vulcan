"use client"

import { useState } from "react"
import { TTSSpeak } from "@/lib/TTS"
import type Word from "@/lib/Word"
import { Volume2, Grid3x3, Pencil, Languages, Moon, Contrast } from "lucide-react"
import { APP_LANGUAGES, getCopy, type AppLanguage } from "@/lib/languages"
import KeyboardInput from "./KeyboardInput"
import TranslationPanel from "./TranslationPanel"

export default function TTSQueue({
  queue,
  drawHandler,
  drawMode,
  onAddWord,
  language,
  setLanguage,
  darkMode,
  toggleDarkMode,
  highContrast,
  toggleHighContrast,
}: {
  queue: Word[]
  drawHandler: () => void
  drawMode: boolean
  onAddWord?: (word: string) => void
  language: AppLanguage
  setLanguage: (language: AppLanguage) => void
  darkMode: boolean
  toggleDarkMode: () => void
  highContrast: boolean
  toggleHighContrast: () => void
}) {
  const [translationOpen, setTranslationOpen] = useState(false)
  const text = getCopy(language)
  const sentence = queue.map((word) => word.text).join(" ")

  function speak() {
    if (sentence) TTSSpeak(sentence, language)
  }

  return (
    <header className="aac-header fixed inset-x-0 top-0 z-50 h-[var(--aac-header-height)] border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-sm">
      <div className="aac-toolbar absolute inset-x-0 top-0 z-10 flex h-11 items-center justify-between gap-2 border-b border-slate-200 px-3">
        <p className="truncate text-sm font-bold tracking-tight text-slate-800 sm:text-base">Vulcan Voice</p>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setTranslationOpen(true)} disabled={!sentence} className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-indigo-600 px-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700" aria-label={text.translateSentence}>
            <Languages className="size-4" aria-hidden="true" />
            <span>{text.translate}</span>
          </button>
          <details className="relative">
            <summary className="flex min-h-9 cursor-pointer list-none items-center rounded-lg border border-slate-300 px-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 [&::-webkit-details-marker]:hidden">
              {text.settings}
            </summary>
            <div className="aac-settings-panel absolute right-0 top-11 z-50 flex w-[min(88vw,20rem)] flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 text-slate-900 shadow-xl">
              <label htmlFor="app-language" className="flex flex-col gap-2 text-sm font-semibold">
                {text.language}
                <select id="app-language" value={language} onChange={(event) => setLanguage(event.target.value as AppLanguage)} className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600">
                  {APP_LANGUAGES.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
                </select>
              </label>
              <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-1 text-sm font-semibold">
                <span className="flex items-center gap-2"><Moon className="size-4" aria-hidden="true" />{text.darkMode}</span>
                <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} className="size-5 accent-indigo-600" />
              </label>
              <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-1 text-sm font-semibold">
                <span className="flex items-center gap-2"><Contrast className="size-4" aria-hidden="true" />{text.highContrast}</span>
                <input type="checkbox" checked={highContrast} onChange={toggleHighContrast} className="size-5 accent-indigo-600" />
              </label>
            </div>
          </details>
        </div>
      </div>

      <section
        aria-label={text.sentencePlaceholder}
        className="aac-queue absolute inset-y-11 left-0 right-[330px] flex min-w-0 gap-2 overflow-x-auto p-3 max-[1199px]:right-0 max-[1199px]:bottom-[68px] max-[1199px]:p-2"
      >
        {queue.length === 0 && (
          <p className="flex h-full items-center px-2 text-sm font-medium text-slate-500 sm:text-base">{text.sentencePlaceholder}</p>
        )}
        {queue.map((word, index) => (
          <button
            key={`${word.text}-${index}`}
            type="button"
            onClick={() => TTSSpeak(word.text, language)}
            aria-label={`${text.speak} ${word.text}`}
            lang={language}
            className="aac-word rounded-xl border border-slate-200 bg-slate-50 text-slate-800 flex h-full min-w-[76px] max-w-[150px] shrink-0 flex-col items-center justify-center gap-1 px-3 shadow-sm transition-colors hover:bg-indigo-50 active:bg-indigo-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
          >
            <span className="line-clamp-2 text-center text-sm font-semibold leading-tight sm:text-base">{word.text}</span>
            {word.useImage && word.imageData ? <img src={word.imageData} alt="" className="h-10 w-10 object-contain sm:h-12 sm:w-12" /> : <span aria-hidden="true" className="text-2xl sm:text-3xl">{word.emoji}</span>}
          </button>
        ))}
      </section>

      <div className="aac-controls absolute right-0 top-11 bottom-0 flex w-[330px] items-center gap-2 p-3 max-[1199px]:inset-x-0 max-[1199px]:top-auto max-[1199px]:bottom-0 max-[1199px]:h-[68px] max-[1199px]:w-auto max-[1199px]:border-t max-[1199px]:border-slate-200 max-[1199px]:p-2">
        <div className="min-w-0 flex-1"><KeyboardInput onAddWord={onAddWord} language={language} /></div>
        <button type="button" onClick={speak} disabled={queue.length === 0} className="flex h-full min-h-11 w-[68px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl bg-emerald-600 text-white shadow-sm transition-colors hover:bg-emerald-700 active:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2 sm:w-[76px]" aria-label={text.speakSentence}>
          <Volume2 className="h-5 w-5" aria-hidden="true" />
          <span className="text-xs font-semibold">{text.speak}</span>
        </button>
        <button type="button" onClick={drawHandler} aria-pressed={drawMode} aria-label={drawMode ? text.showWordTiles : text.openDrawingBoard} className={`flex h-full min-h-11 w-[68px] shrink-0 flex-col items-center justify-center gap-1 rounded-xl text-white shadow-sm transition-colors active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 sm:w-[76px] ${drawMode ? "bg-indigo-600 hover:bg-indigo-700" : "bg-blue-600 hover:bg-blue-700"}`}>
          {drawMode ? <Grid3x3 className="h-5 w-5" aria-hidden="true" /> : <Pencil className="h-5 w-5" aria-hidden="true" />}
          <span className="text-xs font-semibold">{drawMode ? text.tiles : text.draw}</span>
        </button>
      </div>
      <TranslationPanel open={translationOpen} sentence={sentence} sourceLanguage={language} onClose={() => setTranslationOpen(false)} />
    </header>
  )
}
