"use client"

import type React from "react"

import { useState } from "react"
import DrawingBoard from "./DrawingBoard"
import type Word from "@/lib/Word"
import { getCopy, type AppLanguage } from "@/lib/languages"
import { Delete, Trash2, Edit3, Move, CheckCircle2, Edit, Plus, ChevronRight, ArrowLeftRight } from "lucide-react"

export default function WordSelector({
  rows,
  cols,
  options,
  language,
  editMode,
  drawMode,
  editTool,
  highlightedWord,
  deleteHandler,
  clearHandler,
  selectHandler,
  moveHandler,
  toggleModeHandler,
  setToolHandler,
  addCellHandler,
  transferWordsHandler,
}: {
  rows: number
  cols: number
  options: Word[]
  language: AppLanguage
  editMode: boolean
  drawMode: boolean
  editTool: boolean
  highlightedWord: number
  deleteHandler: () => void
  clearHandler: () => void
  selectHandler: (idx: number) => void
  moveHandler: (from: number, to: number) => void
  toggleModeHandler: () => void
  setToolHandler: (editTool: boolean) => void
  addCellHandler: () => void
  transferWordsHandler: () => void
}) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const [sideMenuCollapsed, setSideMenuCollapsed] = useState<boolean>(false)
  const text = getCopy(language)
  const selectedForMove = editMode && !editTool && highlightedWord < rows * cols

  const handleDragStart = (e: React.DragEvent, idx: number) => {
    if (!editMode || editTool) return
    setDraggedIndex(idx)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    if (!editMode || editTool || draggedIndex === null) return
    setDragOverIndex(idx)
  }

  const handleDragLeave = () => {
    setDragOverIndex(null)
  }

  const handleDrop = (e: React.DragEvent, idx: number) => {
    e.preventDefault()
    if (!editMode || editTool || draggedIndex === null) return

    moveHandler(draggedIndex, idx)

    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <div className="fixed inset-x-0 top-[var(--aac-header-height)] bottom-0 flex flex-col md:flex-row">
      <div
        className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain grid gap-2 sm:gap-3 p-2 sm:p-3 pb-24 md:pb-3 auto-rows-min"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
        }}
      >
        {editMode && !editTool && (
          <p id="move-instructions" role="status" className="col-span-full rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-center text-sm font-semibold text-indigo-950">
            {selectedForMove ? `${options[highlightedWord]?.text || text.emptySlot}. ${text.chooseDestination}` : text.chooseWords}
          </p>
        )}
        <DrawingBoard visible={drawMode} />

        {Array.from({ length: rows * cols }).map((_, idx) => {
          const word = options[idx]
          const isHighlighted = highlightedWord === idx
          const isCategory = word?.isCategory
          const isEmpty = !word || word.empty
          const isDragging = draggedIndex === idx
          const isDragOver = dragOverIndex === idx

          return (
            <button
              key={idx}
              draggable={editMode && !editTool && !isEmpty}
              onDragStart={(e) => handleDragStart(e, idx)}
              onDragOver={(e) => handleDragOver(e, idx)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, idx)}
              onDragEnd={handleDragEnd}
              className={`
                aac-tile relative w-full aspect-square min-h-[96px] sm:min-h-0 p-2 sm:p-3 md:p-4 text-lg sm:text-xl md:text-2xl font-semibold touch-manipulation
                flex flex-col items-center justify-center gap-1 sm:gap-2
                transition-all duration-150
                border border-slate-200 rounded-lg
                ${isCategory
                  ? "bg-gradient-to-br from-indigo-400 to-indigo-500 hover:from-indigo-500 hover:to-indigo-600 text-white shadow-md"
                  : isEmpty
                    ? "bg-slate-50 hover:bg-slate-100 text-slate-300"
                    : "bg-white hover:bg-slate-50 text-slate-800 hover:shadow-md"
                }
                ${isHighlighted ? "ring-4 ring-indigo-500 ring-offset-2 z-10" : ""}
                ${isDragging ? "opacity-50 scale-95" : ""}
                ${isDragOver ? "ring-4 ring-purple-400 scale-105" : ""}
                active:scale-95
                focus-visible:ring-4 focus-visible:ring-indigo-400 focus-visible:outline-none
              `}
              onClick={() => selectHandler(idx)}
              disabled={isEmpty && !editMode}
              data-category={isCategory ? "true" : "false"}
              aria-label={word?.text || `${text.emptySlot} ${idx + 1}`}
              aria-describedby={editMode && !editTool ? "move-instructions" : undefined}
              lang={language}
            >
              <p className="text-center break-words text-sm sm:text-base md:text-lg leading-tight">
                {!isEmpty ? word.text : ""}
              </p>
              {word?.useImage && word?.imageData ? (
                <img
                  src={word.imageData || "/placeholder.svg"}
                  alt={word.text}
                  className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain"
                />
              ) : (
                <span className="text-3xl sm:text-4xl md:text-5xl">{word?.emoji}</span>
              )}

              {editMode && (
                <span className="absolute top-1 right-1 sm:top-2 sm:right-2 z-20">
                  {editTool ? (
                    isEmpty ? (
                      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg">
                        <span className="text-white text-lg sm:text-2xl font-bold">+</span>
                      </div>
                    ) : (
                      <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-indigo-500 flex items-center justify-center shadow-lg">
                        <Edit3 className="w-3 h-3 sm:w-5 sm:h-5 text-white" />
                      </div>
                    )
                  ) : (
                    <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-purple-500 flex items-center justify-center shadow-lg">
                      <Move className="w-3 h-3 sm:w-5 sm:h-5 text-white" />
                    </div>
                  )}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div
        className={`
    absolute bottom-0 left-0 right-0 top-auto z-20 flex flex-row items-stretch overflow-x-auto
    transition-all duration-300 md:relative md:inset-auto md:flex-col md:items-center md:overflow-y-auto md:overflow-x-hidden
    ${sideMenuCollapsed
            ? "h-[72px] w-full gap-2 p-2 md:h-full md:w-[60px] md:gap-2 md:p-2"
            : "h-[82px] w-full gap-2 p-2 md:h-full md:w-[200px] md:gap-3 md:p-3"
          }
    border-t border-slate-200 md:border-t-0 md:border-l
    aac-side-menu transition-colors duration-300
    ${editMode ? "bg-indigo-50/95 md:border-indigo-200" : "bg-white/95 md:border-slate-200"}
  `}
      >
        {/* Collapse toggle button */}
        <button
          onClick={() => setSideMenuCollapsed(!sideMenuCollapsed)}
          className={`
    hidden md:flex
    flex-col
    items-center justify-start
    rounded-lg
    hover:bg-slate-200 transition-colors
    ${sideMenuCollapsed
              ? "w-full h-full p-1 m-0"
              : "w-full h-auto p-2 m-1"
            }
  `}
          aria-label={sideMenuCollapsed ? text.expandMenu : text.collapseMenu}
        >
          <ChevronRight
            className={`w-6 h-6 text-slate-600 transition-transform duration-300 ${!sideMenuCollapsed ? "rotate-0" : "rotate-180"
              }`}
            strokeWidth={2.5}
          />
        </button>



        {!sideMenuCollapsed && (
          <>
            {editMode ? (
              <>
                <button
                  onClick={() => setToolHandler(true)}
                  className={`min-w-[68px] flex-1 md:w-full h-[64px] md:h-[76px] shrink-0 md:shrink flex flex-col items-center justify-center gap-1 sm:gap-2
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 active:scale-95 focus-visible:ring-4 focus-visible:ring-indigo-400 focus-visible:outline-none
                ${editTool
                      ? "bg-gradient-to-br from-indigo-500 to-indigo-600 border-indigo-400 ring-4 ring-indigo-300"
                      : "bg-white border-indigo-200 hover:border-indigo-300"
                    }`}
                  aria-label={text.editTool}
                  aria-pressed={editTool}
                >
                  <Edit3
                    className={`w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 ${editTool ? "text-white" : "text-indigo-600"}`}
                    strokeWidth={2.5}
                  />
                  <p
                    className={`text-sm sm:text-lg md:text-xl font-bold ${editTool ? "text-white" : "text-indigo-600"}`}
                  >
                    {text.edit}
                  </p>
                </button>

                <button
                  onClick={() => setToolHandler(false)}
                  className={`min-w-[68px] flex-1 md:w-full h-[64px] md:h-[76px] shrink-0 md:shrink flex flex-col items-center justify-center gap-1 sm:gap-2
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 active:scale-95 focus-visible:ring-4 focus-visible:ring-purple-400 focus-visible:outline-none
                ${!editTool
                      ? "bg-gradient-to-br from-purple-500 to-purple-600 border-purple-400 ring-4 ring-purple-300"
                      : "bg-white border-purple-200 hover:border-purple-300"
                    }`}
                  aria-label={text.moveTool}
                  aria-pressed={!editTool}
                >
                  <Move
                    className={`w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 ${!editTool ? "text-white" : "text-purple-600"}`}
                    strokeWidth={2.5}
                  />
                  <p
                    className={`text-sm sm:text-lg md:text-xl font-bold ${!editTool ? "text-white" : "text-purple-600"}`}
                  >
                    {text.moveTool}
                  </p>
                </button>

                <button
                  onClick={addCellHandler}
                  className="min-w-[68px] flex-1 md:w-full h-[64px] md:h-[76px] shrink-0 md:shrink flex flex-col items-center justify-center gap-1 sm:gap-2
                bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 border-emerald-400 active:scale-95
                focus-visible:ring-4 focus-visible:ring-emerald-400 focus-visible:outline-none"
                  aria-label={text.addCell}
                >
                  <Plus className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                  <p className="text-sm sm:text-lg md:text-xl font-bold text-white">{text.addCell}</p>
                </button>

                <button
                  onClick={transferWordsHandler}
                  className="group min-w-[68px] flex-1 md:w-full h-[64px] md:h-[76px] shrink-0 md:shrink
        flex flex-col items-center justify-center gap-1.5 sm:gap-2
        bg-gradient-to-br from-pink-500 to-pink-600
        hover:from-pink-600 hover:to-pink-700
        rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl
        transition-all duration-150
        border-2 border-pink-400 active:scale-95
        focus-visible:ring-4 focus-visible:ring-pink-400 focus-visible:outline-none"
                  aria-label={text.transfer}
                >
                  <ArrowLeftRight
                    className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white transition-transform group-hover:scale-110"
                    strokeWidth={2.5}
                  />
                  <p className="text-sm sm:text-lg md:text-xl font-bold text-white">
                    {text.transfer}
                  </p>
                </button>

              </>
            ) : (
              <>
                <button
                  onClick={deleteHandler}
                  className="min-w-[68px] flex-1 md:w-full h-[64px] md:h-[76px] shrink-0 md:shrink flex flex-col items-center justify-center gap-1 sm:gap-2
                bg-gradient-to-br from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 border-rose-400 active:scale-95
                focus-visible:ring-4 focus-visible:ring-rose-400 focus-visible:outline-none"
                  aria-label={text.delete}
                >
                  <Delete className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                  <p className="text-sm sm:text-lg md:text-xl font-bold text-white">{text.delete}</p>
                </button>

                <button
                  onClick={clearHandler}
                  className="min-w-[68px] flex-1 md:w-full h-[64px] md:h-[76px] shrink-0 md:shrink flex flex-col items-center justify-center gap-1 sm:gap-2
                bg-gradient-to-br from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 border-slate-400 active:scale-95
                focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none"
                  aria-label="Clear all words"
                >
                  <Trash2 className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                  <p className="text-sm sm:text-lg md:text-xl font-bold text-white">{text.clear}</p>
                </button>
              </>
            )}

            <button
              onClick={toggleModeHandler}
              className="min-w-[68px] flex-1 md:w-full h-[64px] md:h-[76px] shrink-0 md:shrink flex flex-col items-center justify-center gap-1 sm:gap-2 md:mt-auto
            bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
            rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
            border-2 border-blue-400 active:scale-95
            focus-visible:ring-4 focus-visible:ring-blue-400 focus-visible:outline-none"
              aria-label={editMode ? text.done : text.edit}
              aria-pressed={editMode}
            >
              {editMode ? (
                <>
                  <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                  <p className="text-sm sm:text-lg md:text-xl font-bold text-white">{text.done}</p>
                </>
              ) : (
                <>
                  <Edit className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                  <p className="text-sm sm:text-lg md:text-xl font-bold text-white">{text.edit}</p>
                </>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  )
}
