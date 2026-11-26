"use client"

import { useEffect, useRef } from "react"
import { create, type SimpleDrawingBoard } from "simple-drawing-board"
import { Pen, Eraser, Trash2 } from "lucide-react"

export default function DrawingBoard({ visible }: { visible: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const sdb = useRef<SimpleDrawingBoard | null>(null)

  useEffect(() => {
    if (canvasRef.current) {
      sdb.current = create(canvasRef.current)
      sdb.current.setLineSize(10)
      sdb.current.setLineColor("black")
    }
  }, [])

  function setPen() {
    if (sdb.current == null) return
    sdb.current.setLineSize(10)
    if (sdb.current.mode == "erase") sdb.current.toggleMode()
  }

  function setEraser() {
    if (sdb.current == null) return
    sdb.current.setLineSize(20)
    if (sdb.current.mode == "draw") sdb.current.toggleMode()
  }

  function clear() {
    if (sdb.current == null) return
    sdb.current.clear()
  }

  return (
    <div
      className="absolute top-0 left-0 w-full md:w-[calc(100%-180px)] lg:w-[calc(100%-200px)] h-full z-10"
      style={{ display: visible ? "block" : "none" }}
    >
      <canvas ref={canvasRef} width={1000} height={700} className="w-full h-full bg-white" />

      <button
        onClick={setPen}
        className="absolute top-3 right-3 sm:top-4 sm:right-4 md:top-5 md:right-5 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl
          bg-gradient-to-br from-indigo-500 to-indigo-600
          hover:from-indigo-600 hover:to-indigo-700
          shadow-lg hover:shadow-xl active:scale-95
          transition-all duration-150 border-2 border-indigo-400
          flex items-center justify-center z-20
          focus-visible:ring-4 focus-visible:ring-indigo-400 focus-visible:outline-none"
        aria-label="Pen tool"
      >
        <Pen className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" strokeWidth={2.5} />
      </button>

      <button
        onClick={setEraser}
        className="absolute top-[60px] right-3 sm:top-[72px] sm:right-4 md:top-24 md:right-5 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl
          bg-gradient-to-br from-slate-500 to-slate-600
          hover:from-slate-600 hover:to-slate-700
          shadow-lg hover:shadow-xl active:scale-95
          transition-all duration-150 border-2 border-slate-400
          flex items-center justify-center z-20
          focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none"
        aria-label="Eraser tool"
      >
        <Eraser className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" strokeWidth={2.5} />
      </button>

      <button
        onClick={clear}
        className="absolute top-[117px] right-3 sm:top-[144px] sm:right-4 md:top-[188px] md:right-5 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl md:rounded-2xl
          bg-gradient-to-br from-rose-500 to-rose-600
          hover:from-rose-600 hover:to-rose-700
          shadow-lg hover:shadow-xl active:scale-95
          transition-all duration-150 border-2 border-rose-400
          flex items-center justify-center z-20
          focus-visible:ring-4 focus-visible:ring-rose-400 focus-visible:outline-none"
        aria-label="Clear drawing"
      >
        <Trash2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" strokeWidth={2.5} />
      </button>
    </div>
  )
}
