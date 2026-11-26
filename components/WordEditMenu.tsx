"use client"

import { useEffect, useState } from "react"
import Word, { fileToBase64 } from "@/lib/Word"
import { Save, X, Trash2 } from "lucide-react"
import { getCopy, type AppLanguage } from "@/lib/languages"

import type React from "react"

function EmojiSelector({
  value,
  onChange,
  placeholder,
  single = true,
}: {
  value: string
  onChange: (emoji: string) => void
  placeholder: string
  single?: boolean
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    if (single) {
      const firstChar = Array.from(val)[0] || ""
      onChange(firstChar)
    } else {
      onChange(val)
    }
  }

  return (
    <input
      type="text"
      value={value}
      onChange={handleChange}
      placeholder={placeholder}
      className="text-3xl p-3 w-full rounded-xl border-2 border-slate-300 
        focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 focus:outline-none
        transition-all duration-150"
      aria-label="Emoji input"
    />
  )
}

export default function WordEditMenu({
  visible,
  word,
  language,
  saveHandler,
  cancelHandler,
}: {
  visible: boolean
  word: Word | undefined
  language: AppLanguage
  saveHandler: (newWord: Word) => void
  cancelHandler: () => void
}) {
  const labels = getCopy(language)
  const [text, setText] = useState("")
  const [useImage, setUseImage] = useState(false)
  const [emoji, setEmoji] = useState("")
  const [imageData, setImageData] = useState("")
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (!word) return

    setText(word.text)
    setUseImage(word.useImage)
    setEmoji(word.emoji)
    setImageData(word.imageData)
    setConfirmDelete(false)
  }, [word])

  if (!visible || !word) return null

  const save = () => {
    if (!text.trim() || (useImage && !imageData)) return
    saveHandler(
      new Word({
        text: text.trim(),
        empty: false,
        isCategory: word.isCategory,
        useImage,
        emoji: useImage ? "" : emoji,
        imageData: useImage ? imageData : "",
      }),
    )
  }

  const deleteWord = () => {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }

    saveHandler(
      new Word({
        empty: true,
      }),
    )
  }

  const handleImageUpload = async (file: File) => {
    try {
      const base64Data = await fileToBase64(file)
      setImageData(base64Data)
    } catch (error) {
      console.error("Error uploading image:", error)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      style={{ display: visible ? "flex" : "none" }}
      onClick={cancelHandler}
    >
      <div
        className="aac-edit-dialog bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-labelledby="edit-word-title"
        aria-modal="true"
      >
        <h2 id="edit-word-title" className="text-3xl font-bold text-slate-800">
          {labels.wordEditor}
        </h2>

        <label className="flex flex-col gap-2">
          <span className="text-lg font-semibold text-slate-700">{labels.wordName}</span>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="p-3 text-lg rounded-xl border-2 border-slate-300 
              focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 focus:outline-none
              transition-all duration-150"
            aria-label={labels.wordName}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className="text-lg font-semibold text-slate-700">{labels.iconType}</span>
          <select
            value={useImage ? "photo" : "emoji"}
            onChange={(e) => setUseImage(e.target.value === "photo")}
            className="p-3 text-lg rounded-xl border-2 border-slate-300 
              focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 focus:outline-none
              transition-all duration-150 bg-white"
            aria-label={labels.iconType}
          >
            <option value="emoji">{labels.emoji}</option>
            <option value="photo">{labels.photo}</option>
          </select>
        </label>

        {!useImage && (
          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold text-slate-700">{labels.emoji}</span>
            <EmojiSelector value={emoji} onChange={(e) => setEmoji(e)} placeholder={labels.emojiPlaceholder} />
          </div>
        )}

        {useImage && (
          <div className="flex flex-col gap-3">
            <span className="text-lg font-semibold text-slate-700">{labels.photo}</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleImageUpload(file)
              }}
              className="p-2 text-sm rounded-xl border-2 border-slate-300 
                focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 focus:outline-none
                file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0
                file:bg-indigo-500 file:text-white file:font-semibold
                hover:file:bg-indigo-600 file:cursor-pointer"
              aria-label={labels.uploadPhoto}
            />
            {imageData && (
              <div className="p-4 bg-slate-100 rounded-xl">
                <img
                  src={imageData || "/placeholder.svg"}
                  alt="Preview"
                  className="max-w-[120px] max-h-[120px] object-contain mx-auto border-2 border-slate-200 rounded-lg"
                />
              </div>
            )}
          </div>
        )}

        <div className="flex gap-3 mt-4">
          <button
            onClick={save}
            disabled={!text.trim() || (useImage && !imageData)}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl disabled:cursor-not-allowed disabled:opacity-50
              bg-gradient-to-br from-emerald-500 to-emerald-600
              hover:from-emerald-600 hover:to-emerald-700
              text-white font-bold text-lg shadow-lg hover:shadow-xl
              active:scale-95 transition-all duration-150
              focus-visible:ring-4 focus-visible:ring-emerald-400 focus-visible:outline-none"
            aria-label={labels.save}
          >
            <Save className="w-5 h-5" />
            {labels.save}
          </button>

          <button
            onClick={cancelHandler}
            className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl
              bg-gradient-to-br from-slate-400 to-slate-500
              hover:from-slate-500 hover:to-slate-600
              text-white font-bold text-lg shadow-lg hover:shadow-xl
              active:scale-95 transition-all duration-150
              focus-visible:ring-4 focus-visible:ring-slate-400 focus-visible:outline-none"
            aria-label={labels.cancel}
          >
            <X className="w-5 h-5" />
            {labels.cancel}
          </button>

          <button
            onClick={deleteWord}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl
              font-bold text-lg shadow-lg hover:shadow-xl
              active:scale-95 transition-all duration-150
              focus-visible:ring-4 focus-visible:outline-none
              ${confirmDelete
                ? "bg-gradient-to-br from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white focus-visible:ring-red-400"
                : "bg-gradient-to-br from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white focus-visible:ring-rose-400"
              }`}
            aria-label={confirmDelete ? labels.confirmDelete : labels.deleteWord}
          >
            <Trash2 className="w-5 h-5" />
            {confirmDelete ? labels.confirmDelete : labels.deleteWord}
          </button>
        </div>
      </div>
    </div>
  )
}
