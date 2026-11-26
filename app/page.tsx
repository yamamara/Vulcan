"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { useTheme } from "next-themes"

import type Word from "@/lib/Word"
import type { AppLanguage } from "@/lib/languages"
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
  const [language, setLanguageState] = useState<AppLanguage>("en")
  const [highContrast, setHighContrast] = useState(false)
  const [preferencesLoaded, setPreferencesLoaded] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()
  const darkMode = mounted && theme === "dark"

  const smanager = useRef<SentenceManager | null>(null)

  useEffect(() => {
    askPersistent()
    const savedLanguage = window.localStorage.getItem("aac-language")
    const savedContrast = window.localStorage.getItem("aac-high-contrast")
    if (savedLanguage === "en" || savedLanguage === "es" || savedLanguage === "fr" || savedLanguage === "de") {
      setLanguageState(savedLanguage)
    }
    setHighContrast(savedContrast === "true")
    setPreferencesLoaded(true)
    setMounted(true)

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
    document.documentElement.lang = language
    smanager.current?.setLanguage(language)
    if (preferencesLoaded) window.localStorage.setItem("aac-language", language)
  }, [language, preferencesLoaded])

  useEffect(() => {
    if (preferencesLoaded) window.localStorage.setItem("aac-high-contrast", String(highContrast))
  }, [highContrast, preferencesLoaded])

  const setLanguage = useCallback((nextLanguage: AppLanguage) => {
    setLanguageState(nextLanguage)
  }, [])

  const toggleDarkMode = useCallback(() => {
    setTheme(darkMode ? "light" : "dark")
  }, [darkMode, setTheme])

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
      <main className={`aac-app fixed inset-0 h-[100dvh] w-full overflow-hidden bg-slate-50 ${highContrast ? "high-contrast" : ""}`}>
        <TTSQueue
          queue={queue}
          drawHandler={handleDrawToggle}
          drawMode={inDrawMode}
          onAddWord={(word) => smanager.current?.addTypedWord(word)}
          language={language}
          setLanguage={setLanguage}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          highContrast={highContrast}
          toggleHighContrast={() => setHighContrast((current) => !current)}
        />
        <WordSelector
            rows={gridRows}
            cols={gridCols}
            options={wordOptions}
            language={language}
            editMode={inEditMode}
            drawMode={inDrawMode}
            editTool={usingEditTool}
            highlightedWord={highlightedWord}
            deleteHandler={handleBackspace}
            clearHandler={handleClear}
            selectHandler={handleSelect}
            moveHandler={(from, to) => smanager.current?.moveWord(from, to)}
            toggleModeHandler={handleToggleMode}
            setToolHandler={handleSetTool}
            addCellHandler={handleAddCell}
            transferWordsHandler={handleTransferWords}
        />
        <WordEditMenu
            visible={editMenuVisible}
            word={smanager.current?.getHighlightedWord()}
            language={language}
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
