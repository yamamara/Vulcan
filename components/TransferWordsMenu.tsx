"use client"

import { useEffect, useRef, useState } from "react"
import Word, { fileToBase64 } from "@/lib/Word"
import { Save, X, Trash2 } from "lucide-react"

export default function TransferWordsMenu({
  visible,
  dict,
  setDict,
  cancelHandler,
}: {
  visible: boolean
  dict: Record<number, Record<number, Word>> | undefined
  setDict: (dict: Record<number, Record<number, Word>>) => void
  cancelHandler: () => void
}) {
  if (!visible) return null

  const [code, setCode] = useState<number>(-1);
  const [codeStatus, setCodeStatus] = useState<0 | 1 | -1>(0);
  const [confirmTransfer, setConfirmTransfer] = useState<boolean>(false);

  const incomingDict = useRef<Record<number, Record<number, Word>>>({});
  const enterredCode = useRef<string>("");
  const BACKEND_URL = "https://vulcanvoice.pythonanywhere.com";
  const BACKEND_USER = "vulcanvoice";
  const BACKEND_PASS = "takingdownbigAAC";

  const uploadDict = async () => {
    const response = await fetch(`${BACKEND_URL}/upload_dictionary`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "username": BACKEND_USER,
        "password": BACKEND_PASS,
      },
      body: JSON.stringify({
        content: JSON.stringify(dict)
      })
    });

    if (!response.ok) {
      alert("Cloud upload failed. Are you connected to the internet?");
      throw new Error("Network response was not ok");
    }

    const res = await response.json();
    if (res.success) {
      setCode(res.code);
    } else {
      alert("Cloud upload failed. Please report this error if it persists!");
    }
  }; 

  const getDict = async (code: string) => {
    const requestedCode = code;
    enterredCode.current = requestedCode;
    setCodeStatus(0);
    const response = await fetch(
      `${BACKEND_URL}/get_dictionary?code=${encodeURIComponent(code)}`,
      {
        method: "GET",
        headers: {
          "username": BACKEND_USER,
          "password": BACKEND_PASS,
        }
      }
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const res = await response.json();
    if (enterredCode.current !== code) return; // outdated code
    

    if (res.success) {
      console.log(res.content);
      incomingDict.current = JSON.parse(res.content);
      setCodeStatus(1);
    } else {
      setCodeStatus(-1);
    }
  };


  const replaceDict = () => {
    if (codeStatus != 1) return;
    if (!confirmTransfer) {
      setConfirmTransfer(true);
      return;
    }

    setDict(incomingDict.current);
    cancelHandler();
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      style={{ display: visible ? "flex" : "none" }}
      onClick={cancelHandler}
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="transfer-words-title"
        aria-modal="true"
      >
        <h2 id="transfer-words-title" className="text-3xl font-bold text-slate-800">
          Cloud Transfer
        </h2>
        <p>
          Upload words to the cloud in order to transfer them between devices. (Note: an internet connection is required.)
        </p>

        <span className="text-lg font-semibold text-slate-700">Generate Transfer Code</span>
        <span className="text-lg font-semibold text-slate-700">Upload the dictionary stored on this device to the cloud. Write down the code somewhere if you want to transfer later! (You can generate a new code at any time.)</span>
        <button
          onClick={uploadDict}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl
            bg-gradient-to-br from-slate-400 to-slate-500
            hover:from-slate-500 hover:to-slate-600
            text-white font-bold text-lg shadow-lg hover:shadow-xl
            active:scale-95 transition-all duration-150
            focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none">Generate</button>
        <input
          type="text"
          placeholder="------"
          value={code == -1 ? "------" : code}
          disabled
          className="p-3 text-lg rounded-xl border-2 border-slate-300 
            focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 focus:outline-none
            transition-all duration-150"
          aria-label="Generated Transfer Code"
        />

        <label className="flex flex-col gap-2">
          <span className="text-lg font-semibold text-slate-700">Enter Transfer Code</span>
          <span className="text-lg font-semibold text-slate-700">Warning! This will replace the dictionary that is currently stored on this device. You might want to make a backup above before proceeding!</span>
          <input
            type="number"
            placeholder="123456"
            onChange={(e) => getDict(e.target.value)}
            className="p-3 text-lg rounded-xl border-2 border-slate-300 
              focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 focus:outline-none
              transition-all duration-150"
            aria-label="Transfer Code"
          />
          <span className="">{codeStatus == 1 ? "Valid Code" : (codeStatus == -1 ? "Invalid Code" : "")}</span>
        </label>

        <div className="flex gap-3 mt-4">
          <button
            onClick={replaceDict}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl
              bg-gradient-to-br from-slate-400 to-slate-500
              hover:from-slate-500 hover:to-slate-600
              text-white font-bold text-lg shadow-lg hover:shadow-xl
              active:scale-95 transition-all duration-150
              focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none"
            aria-label="Cancel"
          >
            {confirmTransfer ? "Confirm Transfer" : "Transfer Into Device"}
          </button>

          <button
            onClick={cancelHandler}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl
              bg-gradient-to-br from-slate-400 to-slate-500
              hover:from-slate-500 hover:to-slate-600
              text-white font-bold text-lg shadow-lg hover:shadow-xl
              active:scale-95 transition-all duration-150
              focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none"
            aria-label="Cancel"
          >
            <X className="w-5 h-5" />
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
