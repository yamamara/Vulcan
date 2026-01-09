"use client"

import { useEffect, useRef, useState } from "react"
import type Word from "@/lib/Word"
import { X, Cloud, Copy, Check } from "lucide-react"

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
  const [code, setCode] = useState<number>(-1)
  const [codeStatus, setCodeStatus] = useState<0 | 1 | -1>(0)
  const [confirmTransfer, setConfirmTransfer] = useState<boolean>(false)
  const [copied, setCopied] = useState<boolean>(false)

  const incomingDict = useRef<Record<number, Record<number, Word>>>({})
  const enterredCode = useRef<string>("")
  const BACKEND_URL = "https://vulcanvoice.pythonanywhere.com"
  const BACKEND_USER = "vulcanvoice"
  const BACKEND_PASS = "takingdownbigAAC"

  useEffect(() => {
    if (!visible) return
  }, [visible])

  const uploadDict = async () => {
    const response = await fetch(`${BACKEND_URL}/upload_dictionary`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        username: BACKEND_USER,
        password: BACKEND_PASS,
      },
      body: JSON.stringify({
        content: JSON.stringify(dict),
      }),
    })

    if (!response.ok) {
      alert("Cloud upload failed. Are you connected to the internet?")
      throw new Error("Network response was not ok")
    }

    const res = await response.json()
    if (res.success) {
      setCode(res.code)
    } else {
      alert("Cloud upload failed. Please report this error if it persists!")
    }
  }

  const getDict = async (code: string) => {
    const requestedCode = code
    enterredCode.current = requestedCode
    setCodeStatus(0)
    const response = await fetch(`${BACKEND_URL}/get_dictionary?code=${encodeURIComponent(code)}`, {
      method: "GET",
      headers: {
        username: BACKEND_USER,
        password: BACKEND_PASS,
      },
    })

    if (!response.ok) {
      throw new Error("Network response was not ok")
    }

    const res = await response.json()
    if (enterredCode.current !== code) return // outdated code

    if (res.success) {
      console.log(res.content)
      incomingDict.current = JSON.parse(res.content)
      setCodeStatus(1)
    } else {
      setCodeStatus(-1)
    }
  }

  const replaceDict = () => {
    if (codeStatus != 1) return
    if (!confirmTransfer) {
      setConfirmTransfer(true)
      return
    }

    setDict(incomingDict.current)
    cancelHandler()
  }

  const copyCodeToClipboard = () => {
    if (code !== -1) {
      navigator.clipboard.writeText(code.toString())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
      <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ display: visible ? "flex" : "none" }}
          onClick={cancelHandler}
      >
        <div
            className="bg-gradient-to-br from-white to-slate-50 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 flex flex-col gap-8"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-labelledby="transfer-words-title"
            aria-modal="true"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl">
              <Cloud className="w-8 h-8 text-white" strokeWidth={2} />
            </div>
            <h2 id="transfer-words-title" className="text-4xl font-bold text-slate-800">
              Cloud Transfer
            </h2>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed">
            Securely transfer your word vocabulary between devices using cloud backup. Write down your transfer code to
            restore your settings later.
          </p>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border-2 border-blue-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Generate Transfer Code</h3>
            <p className="text-slate-600 mb-4">
              Upload your current word dictionary to the cloud. You can use the generated code anytime to restore your
              words on another device.
            </p>

            <button
                onClick={uploadDict}
                className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl
              bg-gradient-to-br from-blue-500 to-blue-600
              hover:from-blue-600 hover:to-blue-700
              text-white font-bold text-lg shadow-lg hover:shadow-xl
              active:scale-95 transition-all duration-150
              focus-visible:ring-4 focus-visible:ring-blue-400 focus-visible:outline-none"
            >
              <Cloud className="w-5 h-5" strokeWidth={2} />
              Generate Code
            </button>

            <div className="mt-4 flex gap-2">
              <input
                  type="text"
                  placeholder="------"
                  value={code == -1 ? "------" : code}
                  disabled
                  className="flex-1 p-4 text-xl font-mono font-bold rounded-xl border-2 border-blue-300
                bg-white text-slate-800
                focus:border-blue-500 focus:ring-4 focus:ring-blue-200 focus:outline-none
                transition-all duration-150"
                  aria-label="Generated Transfer Code"
              />
              {code !== -1 && (
                  <button
                      onClick={copyCodeToClipboard}
                      className={`p-4 rounded-xl border-2 font-bold transition-all duration-150 ${
                          copied
                              ? "bg-green-500 border-green-400 text-white"
                              : "bg-white border-blue-300 text-blue-600 hover:border-blue-400"
                      }`}
                      aria-label="Copy code to clipboard"
                  >
                    {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-200">
            <h3 className="text-2xl font-bold text-slate-800 mb-3">Restore from Code</h3>
            <p className="text-slate-600 mb-4">
              <span className="font-semibold text-amber-700">⚠️ Warning:</span> This will replace your current word
              dictionary. Consider generating a backup code above first!
            </p>

            <input
                type="text"
                placeholder="Enter your transfer code..."
                onChange={(e) => getDict(e.target.value)}
                className="w-full p-4 text-lg rounded-xl border-2 border-amber-300
              focus:border-amber-500 focus:ring-4 focus:ring-amber-200 focus:outline-none
              transition-all duration-150"
                aria-label="Transfer Code"
            />

            <div className="mt-3 h-8 flex items-center">
              {codeStatus === 1 && (
                  <span className="text-green-600 font-semibold text-lg flex items-center gap-2">
                <Check className="w-5 h-5" />
                Valid Code - Ready to restore
              </span>
              )}
              {codeStatus === -1 && (
                  <span className="text-red-600 font-semibold text-lg flex items-center gap-2">
                <X className="w-5 h-5" />
                Invalid Code
              </span>
              )}
            </div>

            {codeStatus === 1 && (
                <button
                    onClick={replaceDict}
                    className={`w-full mt-4 py-4 px-6 rounded-xl font-bold text-lg shadow-lg transition-all duration-150 border-2 active:scale-95 focus-visible:ring-4 focus-visible:outline-none
                ${
                        confirmTransfer
                            ? "bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 border-red-400 focus-visible:ring-red-400 text-white"
                            : "bg-gradient-to-br from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 border-amber-400 focus-visible:ring-amber-400 text-white"
                    }`}
                >
                  {confirmTransfer ? "⚠️ Confirm - Replace Dictionary" : "Restore Dictionary"}
                </button>
            )}
          </div>

          <button
              onClick={cancelHandler}
              className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl
            bg-slate-200 hover:bg-slate-300
            text-slate-800 font-bold text-lg shadow-md hover:shadow-lg
            active:scale-95 transition-all duration-150
            focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none"
          >
            <X className="w-5 h-5" />
            Close
          </button>
        </div>
      </div>
  )
}
