"use client"

import { TTSSpeak } from "@/lib/TTS"
import type Word from "@/lib/Word"
import { Volume2, Grid3x3, Pencil } from "lucide-react"
import KeyboardInput from "./KeyboardInput"

export default function TTSQueue({
                                     queue,
                                     drawHandler,
                                     drawMode,
                                     onAddWord,
                                 }: {
    queue: Word[]
    drawHandler: () => void
    drawMode: boolean
    onAddWord?: (word: string) => void
}) {
    function speak() {
        const sentence = queue.map((w) => w.text).join(" ")
        TTSSpeak(sentence)
    }

    return (
        <div className="fixed top-0 left-0 w-screen h-[120px] sm:h-[140px] md:h-[max(20vh,150px)]
            bg-white shadow-lg border-b-4 border-indigo-200 z-50">

            {/* QUEUE */}
            <div className="absolute left-0 top-0 h-full
                w-[calc(100vw-200px)] sm:w-[calc(100vw-240px)] md:w-[calc(100vw-300px)]
                p-3 sm:p-4 md:p-5">
                <div className="flex h-full gap-2 sm:gap-3 overflow-x-auto">
                    {queue.map((w, index) => (
                        <button
                            key={index}
                            onClick={() => TTSSpeak(w.text)}
                            className="min-w-fit h-full px-3 sm:px-4 md:px-6
                                rounded-lg sm:rounded-xl
                                bg-gradient-to-br from-slate-100 to-slate-200
                                border-2 border-slate-300 shadow-md
                                hover:from-slate-200 hover:to-slate-300
                                active:scale-95 transition-all
                                flex flex-col items-center justify-center gap-1 sm:gap-2"
                        >
                            <span className="text-slate-800 text-sm sm:text-base md:text-lg font-semibold">
                                {w.text}
                            </span>
                            {w?.useImage && w?.imageData ? (
                                <img
                                    src={w.imageData}
                                    alt={w.text}
                                    className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain"
                                />
                            ) : (
                                <span className="text-3xl sm:text-4xl md:text-5xl">
                                    {w?.emoji}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* CONTROLS — TOP RIGHT */}
            {/* CONTROLS — TOP RIGHT */}
            <div className="absolute right-0 top-0 h-full
    w-[320px] sm:w-[380px] md:w-[440px]
    p-3 sm:p-4 md:p-5">

                <div className="grid grid-cols-[1fr_72px_72px] gap-2 sm:gap-3 h-full items-center">

                    {/* Keyboard (LEFT) */}
                    <div className="min-w-0">
                        <KeyboardInput onAddWord={onAddWord} />
                    </div>

                    {/* Speak */}
                    <button
                        onClick={speak}
                        className="flex flex-col items-center justify-center
            rounded-xl shadow-lg border-2 border-emerald-400
            bg-gradient-to-br from-emerald-500 to-emerald-600
            active:scale-95 transition-all"
                    >
                        <Volume2 className="w-7 h-7 text-white" strokeWidth={2.5} />
                        <span className="text-xs font-bold text-white">Speak</span>
                    </button>

                    {/* Draw */}
                    <button
                        onClick={drawHandler}
                        className={`flex flex-col items-center justify-center
            rounded-xl shadow-lg border-2 active:scale-95 transition-all
            ${
                            drawMode
                                ? "bg-gradient-to-br from-indigo-500 to-indigo-600 border-indigo-400"
                                : "bg-gradient-to-br from-blue-500 to-blue-600 border-blue-400"
                        }`}
                    >
                        {drawMode ? (
                            <Grid3x3 className="w-7 h-7 text-white" strokeWidth={2.5} />
                        ) : (
                            <Pencil className="w-7 h-7 text-white" strokeWidth={2.5} />
                        )}
                        <span className="text-xs font-bold text-white">
                {drawMode ? "Tiles" : "Draw"}
            </span>
                    </button>

                </div>
            </div>

        </div>
    )
}
