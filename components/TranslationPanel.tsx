"use client"

import { useEffect, useRef, useState } from "react"
import { LoaderCircle, Volume2, X } from "lucide-react"
import { TTSSpeak } from "@/lib/TTS"
import { APP_LANGUAGES, getCopy, languageNames, type AppLanguage } from "@/lib/languages"

export default function TranslationPanel({
  open,
  sentence,
  sourceLanguage,
  onClose,
}: {
  open: boolean
  sentence: string
  sourceLanguage: AppLanguage
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [targetLanguage, setTargetLanguage] = useState<AppLanguage>(sourceLanguage === "es" ? "en" : "es")
  const [translation, setTranslation] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const text = getCopy(sourceLanguage)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  useEffect(() => {
    setTargetLanguage(sourceLanguage === "es" ? "en" : "es")
  }, [sourceLanguage])

  useEffect(() => {
    setTranslation("")
    setError("")
  }, [sentence, sourceLanguage, targetLanguage])

  async function translateSentence() {
    if (!sentence.trim() || isLoading) return
    setIsLoading(true)
    setError("")
    setTranslation("")

    try {
      const response = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: sentence, from: sourceLanguage, to: targetLanguage }),
      })
      const result: { translation?: string } = await response.json()
      if (!response.ok || !result.translation) {
        throw new Error(response.status === 429 ? text.rateLimit : text.translationError)
      }
      setTranslation(result.translation)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Translation unavailable. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onClose={onClose}
      aria-labelledby="translation-title"
      className="m-auto w-[min(92vw,34rem)] max-h-[90dvh] overflow-y-auto rounded-2xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-black/55"
    >
      <div className="flex flex-col gap-5 p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="translation-title" className="text-xl font-bold sm:text-2xl">{text.translateSentence}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{text.translationSubtitle}</p>
          </div>
          <button type="button" onClick={onClose} aria-label={text.close} className="rounded-lg p-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <X aria-hidden="true" />
          </button>
        </div>

        <label className="flex flex-col gap-2 text-sm font-semibold" htmlFor="translation-target">
          {text.targetLanguage}
          <select
            id="translation-target"
            value={targetLanguage}
            onChange={(event) => setTargetLanguage(event.target.value as AppLanguage)}
            className="min-h-12 rounded-lg border border-input bg-background px-3 text-base font-normal text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {APP_LANGUAGES.filter(({ code }) => code !== sourceLanguage).map(({ code, label }) => (
              <option key={code} value={code}>{label}</option>
            ))}
          </select>
        </label>

        <div className="rounded-xl border border-border bg-muted/50 p-4" aria-label="Sentence to translate">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{text.sourceLanguage} · {languageNames[sourceLanguage]}</p>
          <p className="mt-2 min-h-6 text-lg font-medium">{sentence || text.noSentence}</p>
        </div>

        <button
          type="button"
          onClick={translateSentence}
          disabled={!sentence.trim() || isLoading || sourceLanguage === targetLanguage}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring"
        >
          {isLoading && <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />}
          {isLoading ? text.translating : text.translate}
        </button>

        {translation && (
          <div className="rounded-xl border-2 border-primary/30 bg-background p-4" aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{languageNames[targetLanguage]}</p>
            <p className="mt-2 text-xl font-semibold" lang={targetLanguage}>{translation}</p>
            <p className="mt-3 text-sm text-muted-foreground">{text.translationCaution}</p>
            <button type="button" onClick={() => TTSSpeak(translation, targetLanguage)} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 py-2 font-semibold hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              <Volume2 aria-hidden="true" /> {text.speak}
            </button>
          </div>
        )}

        {error && <p className="text-sm font-medium text-destructive" role="alert">{error}</p>}
      </div>
    </dialog>
  )
}
