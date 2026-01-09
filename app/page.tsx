"use client"

import { useRef, useEffect, useState, useCallback } from "react"

import type Word from "@/lib/Word"
import { askPersistent } from "@/lib/Word"
import SentenceManager from "@/lib/SentenceManager"

import TTSQueue from "@/components/TTSQueue"
import WordSelector from "@/components/WordSelector"
import WordEditMenu from "@/components/WordEditMenu"
import TransferWordsMenu from "@/components/TransferWordsMenu"

export default function Application() {
  const [queue, setQueue] = useState<Word[]>([])
  const [wordOptions, setWordOptions] = useState<Word[]>([])
  const [inEditMode, setEditMode] = useState<boolean>(false)
  const [usingEditTool, setEditTool] = useState<boolean>(false)
  const [inDrawMode, setDrawMode] = useState<boolean>(false)
  const [editMenuVisible, setEditMenuVisibility] = useState<boolean>(false)
  const [transferMenuVisible, setTransferMenuVisibility] = useState<boolean>(false)
  const [highlightedWord, setHighlightedWord] = useState<number>(-1)
  const [gridRows, setGridRows] = useState<number>(5)
  const [gridCols, setGridCols] = useState<number>(4)

  const smanager = useRef<SentenceManager | null>(null)

  useEffect(() => {
    askPersistent()

    smanager.current = new SentenceManager(
        setQueue,
        setWordOptions,
        setEditMode,
        setEditTool,
        setHighlightedWord,
        setEditMenuVisibility,
        setTransferMenuVisibility,
        setDrawMode,
        setGridRows,
        setGridCols,
    )
  }, [])

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1400) {
        // xl and above
        smanager.current?.setColumns(8)
      } else if (window.innerWidth >= 1024) {
        // lg
        smanager.current?.setColumns(6)
      } else if (window.innerWidth >= 640) {
        // sm and md
        smanager.current?.setColumns(4)
      } else {
        // mobile
        smanager.current?.setColumns(2)
      }
    }

    updateColumns()
    window.addEventListener("resize", updateColumns)
    return () => window.removeEventListener("resize", updateColumns)
  }, [])

  const handleBackspace = useCallback(() => {
    smanager.current?.backspaceQueue()
  }, [])

  const handleClear = useCallback(() => {
    smanager.current?.clearQueue()
  }, [])

  const handleSelect = useCallback((idx: number) => {
    smanager.current?.select(idx)
  }, [])

  const handleToggleMode = useCallback(() => {
    smanager.current?.toggleMode()
  }, [])

  const handleSetTool = useCallback((editTool: boolean) => {
    smanager.current?.setTool(editTool)
  }, [])

  const handleEditSave = useCallback((newWord: Word) => {
    smanager.current?.saveEdit(newWord)
  }, [])

  const handleEditCancel = useCallback(() => {
    smanager.current?.cancelEdit()
  }, [])

  const handleDrawToggle = useCallback(() => {
    smanager.current?.toggleDraw()
  }, [])

  const handleAddCell = useCallback(() => {
    smanager.current?.addNewCell()
  }, [])

  const handleTransferWords = useCallback(() => {
    setTransferMenuVisibility(true);
  }, [])

  const handleTransferCancel = useCallback(() => {
    setTransferMenuVisibility(false);
  }, [])


  const handleSetDict = useCallback((dict : Record<number, Record<number, Word>>) => {
    smanager.current?.setDict(dict);
  }, []);

  return (
      <main className="w-screen h-screen fixed inset-0 m-0 p-0 bg-gradient-to-br from-slate-50 to-slate-100">
        <TTSQueue queue={queue} drawHandler={handleDrawToggle} drawMode={inDrawMode} onAddWord={(word) => smanager.current?.addTypedWord(word)} />
        <WordSelector
            rows={gridRows}
            cols={gridCols}
            options={wordOptions}
            editMode={inEditMode}
            drawMode={inDrawMode}
            editTool={usingEditTool}
            highlightedWord={highlightedWord}
            deleteHandler={handleBackspace}
            clearHandler={handleClear}
            selectHandler={handleSelect}
            toggleModeHandler={handleToggleMode}
            setToolHandler={handleSetTool}
            addCellHandler={handleAddCell}
            transferWordsHandler={handleTransferWords}
        />
        <WordEditMenu
            visible={editMenuVisible}
            word={smanager.current?.getHighlightedWord()}
            saveHandler={handleEditSave}
            cancelHandler={handleEditCancel}
        />
        <TransferWordsMenu
            visible={transferMenuVisible}
            dict={smanager.current?.getDict()}
            setDict={handleSetDict}
            cancelHandler={handleTransferCancel}
        />
      </main>
  )
}