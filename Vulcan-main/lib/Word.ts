export async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}

export function askPersistent(): boolean {
  if (typeof window === "undefined") return false

  if ("storage" in navigator && "persist" in navigator.storage) {
    navigator.storage.persist().then((persistent) => {
      if (persistent) {
        console.log("Storage will not be cleared except by explicit user action")
      } else {
        console.log("Storage may be cleared by the UA under storage pressure.")
      }
    })
  }
  return true
}

export default class Word {
  text: string
  emoji: string
  isCategory: boolean
  empty: boolean
  useImage: boolean
  imageData: string

  constructor({
    text = "",
    emoji = "",
    isCategory = false,
    empty = false,
    useImage = false,
    imageData = "",
  }: {
    text?: string
    emoji?: string
    isCategory?: boolean
    empty?: boolean
    useImage?: boolean
    imageData?: string
  }) {
    this.text = text
    this.emoji = emoji
    this.isCategory = isCategory
    this.empty = empty
    this.useImage = useImage
    this.imageData = imageData
  }
}
