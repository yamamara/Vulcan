/* Word */
/* Handles the internal data for each word. Does not handle categorization logic. */

import { openDB } from "idb";

export const dbPromise = openDB("app-db", 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains("images")) {
      db.createObjectStore("images");
    }
  }
});

export async function saveImage(key: string, blob: Blob): Promise<void> {
  const db = await dbPromise;
  await db.put("images", blob, key);
}

export async function loadImage(key: string): Promise<Blob | undefined> {
  const db = await dbPromise;
  return db.get("images", key);
}

export async function askPersistent() {
  const isPersistent = await navigator.storage.persisted();
  if (!isPersistent) await navigator.storage.persist();
}

export default class Word {
  empty: boolean = false;

  text: string;

  useImage: boolean = false; /* Simple words use emojis */
  emoji: string = "🔹";
  imagePath: string;

  constructor(empty: boolean, text : string, useImage: boolean, emoji: string, imagePath: string) {
    this.empty = empty;
    this.text = text;
    this.useImage = useImage;
    this.emoji = emoji;
    this.imagePath = imagePath;
  }
}