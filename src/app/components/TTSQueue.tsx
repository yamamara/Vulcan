/* TTS Queue */
/* Renders a sequence of words passed to it and 
adds functionality to speak out the passed sequence. */

import { useEffect } from "react";
import { TTSSpeak } from "./TTS";
import Word from "./Word";

export default function TTSQueue({queue, drawHandler, drawMode} : {queue : Word[], drawHandler: () => void, drawMode: boolean}) {
  function speak() {
    let sentence : string = queue.map(w => w.text).join(" ");
    TTSSpeak(sentence);
  }

  return (
      <div id="ttsqueue">
        <div id="ttsqueue-sentence">
          <div id="ttsqueue-sentence-words">
            {
              queue.map((w, index) => (
                  <button key={index} className="ttsqueue-word" onClick={() => { TTSSpeak(w.text) }}>
                    {w.text}
                    <span className="ttsqueue-icon">
                  {
                    w?.useImage && w?.imageData ?
                        <img
                            src={w.imageData}
                            alt={w.text}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain"
                            }}
                        />
                        :
                        <p>{w?.emoji}</p>
                  }
                </span>
                  </button>
              ))
            }
          </div>
          <div id="ttsqueue-sentence-pictures">

          </div>
        </div>

        <div id="ttsqueue-buttons">
          <button id="ttsqueue-speak" onClick={speak}>
            <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#00bd21"><path d="m801-305-50-50q48-51 73.5-104.5T850-591q0-78-25.5-131.5T751-827l50-50q56 58 87.5 126.5T920-591q0 91-31.5 159.5T801-305ZM662-447l-50-50q18-20 28-42.5t10-51.5q0-29-10-51.5T612-685l50-50q26 28 42 65.5t16 78.5q0 41-16 78.5T662-447Zm-302 6q-66 0-108-42t-42-108q0-66 42-108t108-42q66 0 108 42t42 108q0 66-42 108t-108 42ZM40-120v-94q0-38 19-64.5t49-41.5q51-26 120.5-43T360-380q62 0 131 17t120 43q30 15 49.5 41.5T680-214v94H40Zm60-60h520v-34q0-16-8.5-29.5T587-266q-48-27-109-40.5T360-320q-57 0-118.5 14.5T132-266q-14 7-23 21.5t-9 30.5v34Zm260-321q39 0 64.5-25.5T450-591q0-39-25.5-64.5T360-681q-39 0-64.5 25.5T270-591q0 39 25.5 64.5T360-501Zm0-90Zm0 411Z"/></svg>
            <p style={{ color: "#00bd21" }}>Speak</p>
          </button>
          <button id="ttsqueue-draw" onClick={drawHandler}>
            {
              drawMode ?
                  (
                      <>
                        <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#5985e1"><path d="M120-510v-330h330v330H120Zm0 390v-330h330v330H120Zm390-390v-330h330v330H510Zm0 390v-330h330v330H510ZM180-570h210v-210H180v210Zm390 0h210v-210H570v210Zm0 390h210v-210H570v210Zm-390 0h210v-210H180v210Zm390-390Zm0 180Zm-180 0Zm0-180Z"/></svg>
                        <p style={{ color: "#5985E1" }}>Tiles</p>
                      </>
                  ) :
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" height="48px" viewBox="0 -960 960 960" width="48px" fill="#5985E1"><path d="M215-117q-33.83 0-66.92-11.5Q115-140 90-166q35-12 50-35t15-62q0-43.75 30.68-74.38Q216.35-368 260.18-368q43.82 0 74.32 30.62Q365-306.75 365-263q0 64-43.5 105T215-117Zm0-60q35 0 62.5-25t27.5-61q0-20-12.5-32.5T260-308q-20 0-32.5 12.5T215-263q0 39-8.5 57.5T175-183q6 1 20 3.5t20 2.5Zm230-177-90-95 376-376q14-14 31-14.5t32 14.5l29 29q15 15 14.5 32.5T823-732L445-354Zm-185 91Z"/></svg>
                    <p style={{ color: "#5985E1" }}>Draw</p>
                  </>
            }
          </button>
        </div>
      </div>
  )
}