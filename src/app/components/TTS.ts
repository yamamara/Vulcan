"use client";

// @ts-ignore
import TTS from "text-to-speech-offline"; 

export function TTSSpeak(phrase : string) {
  TTS(
    phrase,
    "en-US", // language
    1, // pitch
    1, // rate
    1, // volume
  )
}