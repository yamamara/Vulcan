"use client";

import { useRef, useEffect, useState, useCallback } from "react";

import Word, { askPersistent } from "./Word";
import SentenceManager from "./SentenceManager";

import TTSQueue from "./TTSQueue";
import WordSelector from "./WordSelector";

import "./Application.css";

export function Application() {
  const [queue, setQueue] = useState<Word[]>([]);
  const [wordOptions, setWordOptions] = useState<Word[]>([]);
  const [inEditMode, setEditMode] = useState<boolean>(false);
  const [inDrawMode, setDrawMode] = useState<boolean>(false);
  const smanager = useRef<SentenceManager | null>(null);

  useEffect(() => {
    askPersistent();
    
    smanager.current = new SentenceManager(
      setQueue,
      setWordOptions,
      setEditMode,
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

  const handleEditToggle = useCallback(() => {
    smanager.current?.toggleEdit();
  }, []);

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
        deleteHandler={handleBackspace}
        clearHandler={handleClear}
        selectHandler={handleSelect}
        editHandler={handleEditToggle}
      />
    </div>
  )
}