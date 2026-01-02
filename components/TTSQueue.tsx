"use client"

import { TTSSpeak } from "@/lib/TTS"
import type Word from "@/lib/Word"
import { Volume2, Grid3x3, Pencil } from "lucide-react"

export default function TTSQueue({
  queue,
  drawHandler,
  drawMode,
}: { queue: Word[]; drawHandler: () => void; drawMode: boolean }) {
  function speak() {
    const sentence: string = queue.map((w) => w.text).join(" ")
    TTSSpeak(sentence)
  }

  return (
    <div className="w-screen h-[120px] sm:h-[140px] md:h-[max(20vh,150px)] fixed top-0 left-0 bg-white shadow-lg border-b-4 border-indigo-200">
      <div className="absolute left-0 top-0 w-[calc(100vw-180px)] sm:w-[calc(100vw-220px)] md:w-[calc(100vw-280px)] h-full p-3 sm:p-4 md:p-5">
        <div className="w-full h-full flex gap-2 sm:gap-3 overflow-x-auto">
          {queue.map((w, index) => (
            <button
              key={index}
              className="relative min-w-fit h-full px-3 sm:px-4 md:px-6 text-base sm:text-xl md:text-2xl font-semibold rounded-lg sm:rounded-xl
                bg-gradient-to-br from-slate-100 to-slate-200 
                border-2 border-slate-300 shadow-md
                hover:from-slate-200 hover:to-slate-300 hover:shadow-lg
                active:scale-95 transition-all duration-150
                flex flex-col items-center justify-center gap-1 sm:gap-2"
              onClick={() => {
                TTSSpeak(w.text)
              }}
              aria-label={`Speak ${w.text}`}
            >
              <span className="text-slate-800 text-sm sm:text-base md:text-lg">{w.text}</span>
              {w?.useImage && w?.imageData ? (
                <img
                  src={w.imageData || "/placeholder.svg"}
                  alt={w.text}
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain"
                />
              ) : (
                <span className="text-3xl sm:text-4xl md:text-5xl">{w?.emoji}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="absolute right-0 top-0 w-[160px] sm:w-[200px] md:w-[260px] h-full flex gap-2 sm:gap-3 md:gap-4 p-3 sm:p-4 md:p-5">
        <button
          onClick={speak}
          className="flex-1 flex flex-col items-center justify-center gap-1 sm:gap-2
            bg-gradient-to-br from-emerald-500 to-emerald-600
            hover:from-emerald-600 hover:to-emerald-700
            active:scale-95
            rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl
            transition-all duration-150 border-2 border-emerald-400"
          aria-label="Speak sentence"
        >
          <Volume2 className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" strokeWidth={2.5} />
          <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Speak</p>
        </button>

        <button
          onClick={drawHandler}
          className={`flex-1 flex flex-col items-center justify-center gap-1 sm:gap-2
            rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl
            transition-all duration-150 border-2
            active:scale-95
            ${
              drawMode
                ? "bg-gradient-to-br from-indigo-500 to-indigo-600 border-indigo-400 hover:from-indigo-600 hover:to-indigo-700"
                : "bg-gradient-to-br from-blue-500 to-blue-600 border-blue-400 hover:from-blue-600 hover:to-blue-700"
            }`}
          aria-label={drawMode ? "Show tiles" : "Show drawing board"}
          aria-pressed={drawMode}
        >
          {drawMode ? (
            <>
              <Grid3x3 className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" strokeWidth={2.5} />
              <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Tiles</p>
            </>
          ) : (
            <>
              <Pencil className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-white" strokeWidth={2.5} />
              <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Draw</p>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
