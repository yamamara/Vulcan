"use client"

// @ts-ignore
import TTS from "text-to-speech-offline"

const speechLocales: Record<string, string> = {
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
}

export function TTSSpeak(phrase: string, language = "en") {
  TTS(
    phrase,
    speechLocales[language] ?? "en-US",
    1,
    1,
    1,
  )
}
