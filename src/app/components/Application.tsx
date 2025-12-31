"use client";

import { useRef, useEffect, useState, useCallback } from "react";

import Word, { askPersistent } from "./Word";
import SentenceManager from "./SentenceManager";

import TTSQueue from "./TTSQueue";
import WordSelector from "./WordSelector";

import "./Application.css";
import WordEditMenu from "./WordEditMenu";

export function Application() {
  const [queue, setQueue] = useState<Word[]>([]);
  const [wordOptions, setWordOptions] = useState<Word[]>([]);
  const [inEditMode, setEditMode] = useState<boolean>(false);
  const [usingEditTool, setEditTool] = useState<boolean>(false);
  const [inDrawMode, setDrawMode] = useState<boolean>(false);
  const [editMenuVisible, setEditMenuVisibility] = useState<boolean>(false);
  const [highlightedWord, setHighlightedWord] = useState<number>(-1);
  
  const smanager = useRef<SentenceManager | null>(null);

  useEffect(() => {
    askPersistent();
    
    smanager.current = new SentenceManager(
      setQueue,
      setWordOptions,
      setEditMode,
      setEditTool,
      setHighlightedWord,
      setEditMenuVisibility,
      setDrawMode,
    );
  }, []);

  const handleBackspace = useCallback(() => {
    smanager.current?.backspaceQueue();
  }, []);

  const handleClear = useCallback(() => {
    smanager.current?.clearQueue();
  }, []);

  const handleSelect = useCallback((idx : number) => {
    smanager.current?.select(idx);
  }, []);

  const handleToggleMode = useCallback(() => {
    smanager.current?.toggleMode();
  }, []);

  const handleSetTool = useCallback((editTool : boolean) => {
    smanager.current?.setTool(editTool);
  }, []);

  const handleEditSave = useCallback((newWord : Word) => {
    smanager.current?.saveEdit(newWord);
  }, []);

  const handleEditCancel = useCallback(() => {
    smanager.current?.cancelEdit();
  }, [])

  const handleDrawToggle = useCallback(() => {
    smanager.current?.toggleDraw();
  }, []);

  return (
    <div id="application">
      <TTSQueue
        queue={queue}
        drawHandler={handleDrawToggle}
        drawMode={inDrawMode}
      />
      <WordSelector
        rows={5}
        cols={8}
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
      />
      <WordEditMenu
        visible={editMenuVisible}
        word={smanager.current?.getHighlightedWord()}
        saveHandler={handleEditSave}
        cancelHandler={handleEditCancel}
      ></WordEditMenu>
    </div>
  )
}