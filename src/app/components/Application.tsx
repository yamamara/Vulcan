"use client";

import { useRef, useEffect, useState, useCallback } from "react";

import Word from "./Word";
import SentenceManager from "./SentenceManager";

import TTSQueue from "./TTSQueue";
import WordSelector from "./WordSelector";
import DrawingBoard from "./DrawingBoard";

import "./Application.css";

export function Application() {
  const [queue, setQueue] = useState<Word[]>([]);
  const [wordOptions, setWordOptions] = useState<Word[]>([]);
  const [backEnabled, setBackEnabled] = useState<boolean>(false);
  const [inEditMode, setEditMode] = useState<boolean>(false);
  const [dboardVisible, setDboardVisible] = useState<boolean>(false);
  const smanager = useRef<SentenceManager | null>(null);

  useEffect(() => {
    smanager.current = new SentenceManager(
      setQueue,
      setWordOptions,
      setBackEnabled,
      setEditMode,
      setDboardVisible,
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

  return (
    <div id="application">
      <TTSQueue
        queue={queue}
      />
      <WordSelector
        options={wordOptions}
        backEnabled={backEnabled}
        editMode={inEditMode}
        deleteHandler={handleBackspace}
        clearHandler={handleClear}
        selectHandler={handleSelect}
      />
      <DrawingBoard
        visible={dboardVisible}
      />
    </div>
  )
}