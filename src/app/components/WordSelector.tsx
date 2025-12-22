import DrawingBoard from "./DrawingBoard";
import Word from "./Word";

export default function WordSelector({ rows, cols, options, editMode, drawMode, deleteHandler, clearHandler, selectHandler, editHandler } : {
  rows: number,
  cols: number,
  
  options: Word[],
  editMode: boolean,

  drawMode: boolean,

  deleteHandler: (() => void),
  clearHandler: (() => void),
  selectHandler: ((idx : number) => void),
  editHandler: (() => void),
}) {
  return (
    <div id="wselector">
      <div 
        id="wselector-options"
        style={{
          gridTemplateRows: `repeat(${rows}, 1fr)`,
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
        }}
      >
        <DrawingBoard visible={drawMode}></DrawingBoard>

        {Array.from({ length: rows*cols }).map((_, idx) => {
          return (
            <button
              key={idx}
              className={"wselector-word" + (options[idx]?.isCategory ? " wselector-category" : "")}
              onClick={() => selectHandler(idx)}
            >
              <p>{idx < options.length && !options[idx].empty ? options[idx].text : ""}</p>
              <span className="wselector-icon">
                {
                  options[idx]?.useImage ?
                  <img></img>
                  :
                  <p>{options[idx]?.emoji}</p>
                }
              </span>
            </button>
          );       
        })}
      </div>


      <div id="wselector-sidebar">
        <button id="wselector-delete" onClick={deleteHandler}>
          <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#D16D6A"><path d="m448-326 112-112 112 112 43-43-113-111 111-111-43-43-110 112-112-112-43 43 113 111-113 111 43 43Zm-98 166q-14.25 0-27-6.38-12.75-6.37-21-17.62L80-480l221-296q8.25-11.25 21-17.63 12.75-6.37 27-6.37h472q24.75 0 42.38 17.62Q881-764.75 881-740v520q0 24.75-17.62 42.37Q845.75-160 821-160H350ZM155-480l195 260h471v-520H350L155-480Zm431 0Z"/></svg>
          <p style={{ color: "#D16D6A" }}>Delete</p>
        </button>
        <button id="wselector-clear" onClick={clearHandler}>
          <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#666666"><path d="m361-299 119-121 120 121 47-48-119-121 119-121-47-48-120 121-119-121-48 48 120 121-120 121 48 48ZM261-120q-24 0-42-18t-18-42v-570h-41v-60h188v-30h264v30h188v60h-41v570q0 24-18 42t-42 18H261Zm438-630H261v570h438v-570Zm-438 0v570-570Z"/></svg>
          <p style={{ color: "#666666" }}>Clear</p>
        </button>
        <button id="wselector-edit" onClick={editHandler}>
          <p style={{ color: "#5084C1" }}>{editMode ? "Done" : "Edit"}</p>
        </button>
        <button id="wselector-settings">
          <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#434343"><path d="M705-128 447-388q-23 8-46 13t-47 5q-97.08 0-165.04-67.67Q121-505.33 121-602q0-31 8.16-60.39T152-718l145 145 92-86-149-149q25.91-15.16 54.96-23.58Q324-840 354-840q99.17 0 168.58 69.42Q592-701.17 592-602q0 24-5 47t-13 46l259 258q11 10.96 11 26.48T833-198l-76 70q-10.7 11-25.85 11Q716-117 705-128Zm28-57 40-40-273-273q16-21 24-49.5t8-54.5q0-75-55.5-127T350-782l102 104q9 9 8.5 21.5T451-635L318-510q-9.27 8-21.64 8-12.36 0-20.36-8l-98-97q3 77 54.67 127T354-430q25 0 53-8t49-24l277 277ZM476-484Z"/></svg>
          <p style={{ color: "#434343" }}>Settings</p>
        </button>
      </div>
    </div>
  )
}