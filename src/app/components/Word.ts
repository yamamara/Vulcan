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

type WordOptions = {
    empty?: boolean;
    text?: string;
    isCategory?: boolean;
    useImage?: boolean;
    emoji?: string;
    imagePath?: string;
};

export default class Word {
  empty: boolean = false;

  text: string = "";
  isCategory: boolean = false;

  useImage: boolean = false;
  emoji: string = "";
  imagePath: string = "/";

  constructor({
      text = "",
      empty = false,
      isCategory = false,
      useImage = false,
      emoji = "",
      imagePath = "/"
  }: WordOptions) {
      this.text = text;
      this.empty = empty;
      this.isCategory = isCategory;
      this.useImage = useImage;
      this.emoji = emoji;
      this.imagePath = imagePath;
  }
}