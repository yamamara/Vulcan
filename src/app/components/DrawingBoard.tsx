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
      <canvas
        ref={canvasRef}
        id="drawing-board-canvas"
        width={1000}
        height={700}
      />

      <button id="drawing-board-pen"
        onClick={setPen}
      >
        <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#FFFFFF"><path d="m480-522 42 42 249-249-42-42-249 249ZM180-180h42l258-258-42-42-258 258v42Zm362-238L418-542l198-198-30-30-234 234-43-43 228-228q25-25 49.5-25.5T637-807l23 23 45-45q11-11 25-11t25 11l73 73q11 11 11 26t-11 26L542-418ZM244-120H120v-124l298-298 124 124-298 298Z"/></svg>
      </button>
      <button id="drawing-board-eraser"
        onClick={setEraser}
      >
        <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#FFFFFF"><path d="M678-220h203v60H618l60-60Zm-499 60-81-84q-18-17-17.5-41.5T97-327l458-498q16-17 40.57-17 24.56 0 41.43 17l205 215q17 17 18 42t-16 42L503-160H179Zm301-60 324-352-207-217-455 503 64 66h274Zm0-260Z"/></svg>
      </button>
      <button id="drawing-board-clear"
        onClick={clear}
      >
        <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#FFFFFF"><path d="m493-120-43-43 152-152-152-152 43-43 152 152 152-152 43 43-152 152 152 152-43 43-152-152-152 152Zm-208 0v-60h60v60h-60ZM180-780h-60q0-24.75 17.63-42.38Q155.25-840 180-840v60Zm105 0v-60h60v60h-60Zm165 0v-60h60v60h-60Zm165 0v-60h60v60h-60Zm165 0v-60q24.75 0 42.38 17.62Q840-804.75 840-780h-60ZM180-180v60q-24.75 0-42.37-17.63Q120-155.25 120-180h60Zm-60-105v-60h60v60h-60Zm0-165v-60h60v60h-60Zm0-165v-60h60v60h-60Zm660 0v-60h60v60h-60Z"/></svg>
      </button>
    </div>
  );
}
