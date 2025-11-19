"use client";

import TTS from "text-to-speech-offline";

export default function TTSTest() {
    const speak = () => {
        TTS(
            "testing testing testing.",
            "en-US",  // language
            1,        // pitch
            1,        // rate
            1         // volume
        );
    };

    return (
        <button onClick={speak}>
            Speak
        </button>
    );
}
