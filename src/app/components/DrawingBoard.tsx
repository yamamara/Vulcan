"use client";

import { useEffect, useRef } from "react";
import { create, SimpleDrawingBoard } from "simple-drawing-board";

export default function DrawingBoard({ visible } : { visible : boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sdb = useRef<SimpleDrawingBoard | null>(null);
  
  useEffect(() => {
    if (canvasRef.current) {
      sdb.current = create(canvasRef.current);
      sdb.current.setLineSize(10);
      sdb.current.setLineColor("black");
    }
  }, []);

  function setPen() {
    if (sdb.current == null) return;
    sdb.current.setLineSize(10);
    if (sdb.current.mode == "erase") sdb.current.toggleMode();
  }

  function setEraser() {
    if (sdb.current == null) return;
    sdb.current.setLineSize(20);
    if (sdb.current.mode == "draw") sdb.current.toggleMode();
  }

  function clear() {
    if (sdb.current == null) return;
    sdb.current.clear();
  }
  
  return (
    <div id="drawing-board" style={{ display: visible ? "block" : "none" }}>
      <button id="drawing-board-pen"
        onClick={setPen}
      >
        Pen
      </button>
      <button id="drawing-board-eraser"
        onClick={setEraser}
      >
        Eraser
      </button>
      <button id="drawing-board-clear"
        onClick={clear}
      >
        Clear
      </button>
      <canvas
        ref={canvasRef}
        id="drawing-board-canvas"
        width={1000}
        height={700}
      />
    </div>
  );
}
