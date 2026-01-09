"use client"

import type React from "react"

import { useState } from "react"
import DrawingBoard from "./DrawingBoard"
import type Word from "@/lib/Word"
import { Delete, Trash2, Edit3, Move, CheckCircle2, Edit, Plus, ChevronRight } from "lucide-react"

export default function WordSelector({
                                         rows,
                                         cols,
                                         options,
                                         editMode,
                                         drawMode,
                                         editTool,
                                         highlightedWord,
                                         deleteHandler,
                                         clearHandler,
                                         selectHandler,
                                         toggleModeHandler,
                                         setToolHandler,
                                         addCellHandler,
                                         transferWordsHandler,
                                     }: {
    rows: number
    cols: number
    options: Word[]
    editMode: boolean
    drawMode: boolean
    editTool: boolean
    highlightedWord: number
    deleteHandler: () => void
    clearHandler: () => void
    selectHandler: (idx: number) => void
    toggleModeHandler: () => void
    setToolHandler: (editTool: boolean) => void
    addCellHandler: () => void
    transferWordsHandler: () => void
}) {
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null)
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
    const [sideMenuCollapsed, setSideMenuCollapsed] = useState<boolean>(false)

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

        selectHandler(draggedIndex)
        setTimeout(() => selectHandler(idx), 0)

        setDraggedIndex(null)
        setDragOverIndex(null)
    }

    const handleDragEnd = () => {
        setDraggedIndex(null)
        setDragOverIndex(null)
    }

    return (
        <div className="fixed top-[max(20vh,150px)] left-0 w-screen h-[calc(100vh-max(20vh,150px))] flex flex-col md:flex-row">
            <div
                className="flex-1 overflow-y-auto grid gap-2 sm:gap-3 p-2 sm:p-3 auto-rows-min"
                style={{
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                }}
            >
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
                relative w-full aspect-square min-h-[100px] sm:min-h-[120px] md:min-h-[140px] p-2 sm:p-3 md:p-4 text-lg sm:text-xl md:text-2xl font-semibold
                flex flex-col items-center justify-center gap-1 sm:gap-2
                transition-all duration-150
                border border-slate-200 rounded-lg
                ${
                                isCategory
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
                            aria-label={word?.text || "Empty slot"}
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
                className={`absolute md:relative right-0 top-0 md:top-auto transition-all duration-300 flex flex-col ${
                    sideMenuCollapsed
                        ? "md:w-[60px] w-full md:h-full h-auto"
                        : "md:w-[200px] lg:w-[200px] w-full md:h-full h-auto"
                } items-center gap-2 sm:gap-3 md:gap-4 p-3 md:p-5 border-t-4 md:border-t-0 md:border-l-4 transition-colors duration-300
          ${editMode ? "bg-indigo-50 border-indigo-300" : "bg-amber-50 border-amber-300"}`}
            >
                {/* Collapse toggle button */}
                <button
                    onClick={() => setSideMenuCollapsed(!sideMenuCollapsed)}
                    className="hidden md:flex w-full justify-center p-2 rounded-lg hover:bg-slate-200 transition-colors mb-2"
                    aria-label={sideMenuCollapsed ? "Expand menu" : "Collapse menu"}
                >
                    <ChevronRight
                        className={`w-6 h-6 text-slate-600 transition-transform duration-300 ${
                            sideMenuCollapsed ? "rotate-0" : "rotate-180"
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
                                    className={`flex-1 md:w-full h-[80px] sm:h-[100px] md:h-[120px] flex flex-col items-center justify-center gap-1 sm:gap-2
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 active:scale-95 focus-visible:ring-4 focus-visible:ring-indigo-400 focus-visible:outline-none
                ${
                                        editTool
                                            ? "bg-gradient-to-br from-indigo-500 to-indigo-600 border-indigo-400 ring-4 ring-indigo-300"
                                            : "bg-white border-indigo-200 hover:border-indigo-300"
                                    }`}
                                    aria-label="Edit tool"
                                    aria-pressed={editTool}
                                >
                                    <Edit3
                                        className={`w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 ${editTool ? "text-white" : "text-indigo-600"}`}
                                        strokeWidth={2.5}
                                    />
                                    <p
                                        className={`text-sm sm:text-lg md:text-xl font-bold ${editTool ? "text-white" : "text-indigo-600"}`}
                                    >
                                        Edit
                                    </p>
                                </button>

                                <button
                                    onClick={() => setToolHandler(false)}
                                    className={`flex-1 md:w-full h-[80px] sm:h-[100px] md:h-[120px] flex flex-col items-center justify-center gap-1 sm:gap-2
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 active:scale-95 focus-visible:ring-4 focus-visible:ring-purple-400 focus-visible:outline-none
                ${
                                        !editTool
                                            ? "bg-gradient-to-br from-purple-500 to-purple-600 border-purple-400 ring-4 ring-purple-300"
                                            : "bg-white border-purple-200 hover:border-purple-300"
                                    }`}
                                    aria-label="Move tool"
                                    aria-pressed={!editTool}
                                >
                                    <Move
                                        className={`w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 ${!editTool ? "text-white" : "text-purple-600"}`}
                                        strokeWidth={2.5}
                                    />
                                    <p
                                        className={`text-sm sm:text-lg md:text-xl font-bold ${!editTool ? "text-white" : "text-purple-600"}`}
                                    >
                                        Move
                                    </p>
                                </button>

                                <button
                                    onClick={addCellHandler}
                                    className="flex-1 md:w-full h-[80px] sm:h-[100px] md:h-[120px] flex flex-col items-center justify-center gap-1 sm:gap-2
                bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 border-emerald-400 active:scale-95
                focus-visible:ring-4 focus-visible:ring-emerald-400 focus-visible:outline-none"
                                    aria-label="Add new cell"
                                >
                                    <Plus className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                                    <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Add Cell</p>
                                </button>

                                <button
                                    onClick={transferWordsHandler}
                                    className="flex-1 md:w-full h-[80px] sm:h-[100px] md:h-[120px] flex flex-col items-center justify-center gap-1 sm:gap-2
                bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 border-emerald-400 active:scale-95
                focus-visible:ring-4 focus-visible:ring-emerald-400 focus-visible:outline-none"
                                    aria-label="Transfer Words"
                                >
                                    <Plus className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                                    <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Transfer</p>
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={deleteHandler}
                                    className="flex-1 md:w-full h-[80px] sm:h-[100px] md:h-[120px] flex flex-col items-center justify-center gap-1 sm:gap-2
                bg-gradient-to-br from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 border-rose-400 active:scale-95
                focus-visible:ring-4 focus-visible:ring-rose-400 focus-visible:outline-none"
                                    aria-label="Delete last word"
                                >
                                    <Delete className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                                    <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Delete</p>
                                </button>

                                <button
                                    onClick={clearHandler}
                                    className="flex-1 md:w-full h-[80px] sm:h-[100px] md:h-[120px] flex flex-col items-center justify-center gap-1 sm:gap-2
                bg-gradient-to-br from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700
                rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
                border-2 border-slate-400 active:scale-95
                focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none"
                                    aria-label="Clear all words"
                                >
                                    <Trash2 className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                                    <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Clear</p>
                                </button>
                            </>
                        )}

                        <button
                            onClick={toggleModeHandler}
                            className="flex-1 md:w-full h-[80px] sm:h-[100px] md:h-[120px] flex flex-col items-center justify-center gap-1 sm:gap-2 md:mt-auto
            bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
            rounded-xl md:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-150
            border-2 border-blue-400 active:scale-95
            focus-visible:ring-4 focus-visible:ring-blue-400 focus-visible:outline-none"
                            aria-label={editMode ? "Exit edit mode" : "Enter edit mode"}
                            aria-pressed={editMode}
                        >
                            {editMode ? (
                                <>
                                    <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                                    <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Done</p>
                                </>
                            ) : (
                                <>
                                    <Edit className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-white" strokeWidth={2.5} />
                                    <p className="text-sm sm:text-lg md:text-xl font-bold text-white">Edit</p>
                                </>
                            )}
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}
