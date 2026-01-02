import { useEffect, useState } from "react";
import Word, { fileToBase64 } from "./Word";

import React from "react";

function EmojiSelector({
                         value,
                         onChange,
                         single = true,
                       }: {
  value: string;
  onChange: (emoji: string) => void;
  single?: boolean;
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (single) {
      // Keep only the first grapheme cluster (single emoji)
      const firstChar = Array.from(val)[0] || "";
      onChange(firstChar);
    } else {
      onChange(val);
    }
  };

  return (
      <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="Type or pick an emoji"
          style={{
            fontSize: "24px",
            padding: "6px",
            width: "100%",
            borderRadius: "8px",
            border: "1px solid #aaa",
          }}
      />
  );
}

export default function WordEditMenu({
                                       visible,
                                       word,
                                       saveHandler,
                                       cancelHandler,
                                     }: {
  visible: boolean;
  word: Word | undefined;
  saveHandler: (newWord: Word) => void;
  cancelHandler: () => void;
}) {
  const [text, setText] = useState("");
  const [useImage, setUseImage] = useState(false);
  const [emoji, setEmoji] = useState("");
  const [imageData, setImageData] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!word) return;

    setText(word.text);
    setUseImage(word.useImage);
    setEmoji(word.emoji);
    setImageData(word.imageData);
    setConfirmDelete(false);
  }, [word]);

  if (!visible || !word) return null;

  const save = () => {
    saveHandler(
        new Word({
          text,
          empty: false,
          isCategory: word.isCategory,
          useImage,
          emoji: useImage ? "" : emoji,
          imageData: useImage ? imageData : "",
        })
    );
  };

  const deleteWord = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }

    saveHandler(
        new Word({
          empty: true,
        })
    );
  };

  const handleImageUpload = async (file: File) => {
    try {
      const base64Data = await fileToBase64(file);
      setImageData(base64Data);
    } catch (error) {
      console.error("Error uploading image:", error);
    }
  };

  return (
      <div id="weditmenu" style={{ display: visible ? "flex" : "none" }}>
        <div id="weditmenu-content">
          <label>
            Word name
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
          </label>

          <label>
            Icon type
            <select
                value={useImage ? "photo" : "emoji"}
                onChange={(e) =>
                    setUseImage(e.target.value === "photo")
                }
            >
              <option value="emoji">Emoji</option>
              <option value="photo">Photo</option>
            </select>
          </label>

          {!useImage && (
              <EmojiSelector
                  value={emoji}
                  onChange={(e) => setEmoji(e)}
              />
          )}

          {useImage && (
              <div>
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageUpload(file);
                    }}
                />
                {imageData && (
                    <div style={{ marginTop: "10px" }}>
                      <img
                          src={imageData}
                          alt="Preview"
                          style={{
                            maxWidth: "100px",
                            maxHeight: "100px",
                            objectFit: "contain",
                            border: "1px solid #ccc",
                            borderRadius: "4px"
                          }}
                      />
                    </div>
                )}
              </div>
          )}

          <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
            <button onClick={save}>Save</button>
            <button onClick={cancelHandler}>Cancel</button>
            <button
                onClick={deleteWord}
                style={{
                  color: confirmDelete ? "red" : "black",
                }}
            >
              {confirmDelete ? "Confirm Delete" : "Delete"}
            </button>
          </div>
        </div>
      </div>
  );
}