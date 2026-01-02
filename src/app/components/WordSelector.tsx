import DrawingBoard from "./DrawingBoard";
import Word from "./Word";

export default function WordSelector({
                                         rows, cols, options, editMode, drawMode, editTool, highlightedWord,
                                         deleteHandler, clearHandler, selectHandler,
                                         toggleModeHandler, setToolHandler,
                                     } : {
    rows: number,
    cols: number,

    options: Word[],
    editMode: boolean,
    editTool: boolean,

    highlightedWord: number,

    drawMode: boolean,

    deleteHandler: (() => void),
    clearHandler: (() => void),
    selectHandler: ((idx : number) => void),
    toggleModeHandler: (() => void),
    setToolHandler: ((editTool : boolean) => void),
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
                            className={"wselector-word" + (options[idx]?.isCategory ? " wselector-category" : "") + (highlightedWord == idx ? " wselector-highlighted" : "")}
                            onClick={() => selectHandler(idx)}
                        >
                            <p>{idx < options.length && !options[idx].empty ? options[idx].text : ""}</p>
                            <span className="wselector-icon">
                {
                    options[idx]?.useImage && options[idx]?.imageData ?
                        <img
                            src={options[idx].imageData}
                            alt={options[idx].text}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "contain"
                            }}
                        />
                        :
                        <p>{options[idx]?.emoji}</p>
                }
              </span>

                            {editMode ? (
                                editTool ? (options[idx].empty ?
                                            <svg className="wselector-word-editicon" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5985E1"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg>
                                            :
                                            <svg className="wselector-word-editicon" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5985E1"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg>
                                    ) :
                                    <svg className="wselector-word-editicon" xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#5985E1"><path d="M480-80 310-250l57-57 73 73v-166h80v165l72-73 58 58L480-80ZM250-310 80-480l169-169 57 57-72 72h166v80H235l73 72-58 58Zm460 0-57-57 73-73H560v-80h165l-73-72 58-58 170 170-170 170ZM440-560v-166l-73 73-57-57 170-170 170 170-57 57-73-73v166h-80Z"/></svg>
                            ) : <></>}
                        </button>
                    );
                })}
            </div>


            <div
                id="wselector-sidebar"
                style={{
                    backgroundColor: editMode ? "#cef5ff" : "#fff5ce"
                }}
            >
                {editMode ?
                    <>
                        <button onClick={() => { setToolHandler(true); }}
                                className={editTool ? "active-tool" : ""}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#8B7DBE"><path d="M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h405l-60 60H180v600h600v-348l60-60v408q0 24-18 42t-42 18H180Zm300-360ZM360-360v-170l382-382q9-9 20-13t22-4q11 0 22.32 4.5Q817.63-920 827-911l83 84q8.61 8.96 13.3 19.78 4.7 10.83 4.7 22.02 0 11.2-4.5 22.7T910-742L530-360H360Zm508-425-84-84 84 84ZM420-420h85l253-253-43-42-43-42-252 251v86Zm295-295-43-42 43 42 43 42-43-42Z"/></svg>
                            <p style={{ color: "#8B7DBE" }}>Edit</p>
                        </button>
                        <button onClick={() => { setToolHandler(false); }}
                                className={!editTool ? "active-tool" : ""}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#B87E9F"><path d="M480-80 317-243l44-44 89 89v-189h60v189l89-89 44 44L480-80ZM238-322 80-480l159-159 44 44-85 85h189v60H198l84 84-44 44Zm484 0-44-44 84-84H574v-60h188l-84-84 44-44 158 158-158 158ZM450-574v-188l-84 84-44-44 158-158 158 158-44 44-84-84v188h-60Z"/></svg>
                            <p style={{ color: "#B87E9F" }}>Move</p>
                        </button>
                    </>
                    :
                    <>
                        <button onClick={deleteHandler}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#D16D6A"><path d="m448-326 112-112 112 112 43-43-113-111 111-111-43-43-110 112-112-112-43 43 113 111-113 111 43 43Zm-98 166q-14.25 0-27-6.38-12.75-6.37-21-17.62L80-480l221-296q8.25-11.25 21-17.63 12.75-6.37 27-6.37h472q24.75 0 42.38 17.62Q881-764.75 881-740v520q0 24.75-17.62 42.37Q845.75-160 821-160H350ZM155-480l195 260h471v-520H350L155-480Zm431 0Z"/></svg>
                            <p style={{ color: "#D16D6A" }}>Delete</p>
                        </button>
                        <button onClick={clearHandler}>
                            <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#666666"><path d="m361-299 119-121 120 121 47-48-119-121 119-121-47-48-120 121-119-121-48 48 120 121-120 121 48 48ZM261-120q-24 0-42-18t-18-42v-570h-41v-60h188v-30h264v30h188v60h-41v570q0 24-18 42t-42 18H261Zm438-630H261v570h438v-570Zm-438 0v570-570Z"/></svg>
                            <p style={{ color: "#666666" }}>Clear</p>
                        </button>
                    </>
                }


                <button id="wselector-toggle" onClick={toggleModeHandler}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#5985E1"><path d="M180-180h44l472-471-44-44-472 471v44Zm-60 60v-128l575-574q8-8 19-12.5t23-4.5q11 0 22 4.5t20 12.5l44 44q9 9 13 20t4 22q0 11-4.5 22.5T823-694L248-120H120Zm659-617-41-41 41 41Zm-105 64-22-22 44 44-22-22Z"/></svg>
                    <p style={{ color: "#5084C1" }}>{editMode ? "Done" : "Edit"}</p>
                </button>
            </div>
        </div>
    )
}