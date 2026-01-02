/* Word */
/* Handles the internal data for each word. Does not handle categorization logic. */

export async function askPersistent() {
    const isPersistent = await navigator.storage.persisted();
    if (!isPersistent) await navigator.storage.persist();
}

// Convert File/Blob to base64 string
export async function fileToBase64(file: File | Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = reader.result as string;
            resolve(result); // This includes the data:image/... prefix
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

type WordOptions = {
    empty?: boolean;
    text?: string;
    isCategory?: boolean;
    useImage?: boolean;
    emoji?: string;
    imageData?: string; // base64 encoded image with data URL prefix
};

export default class Word {
    empty: boolean = false;

    text: string = "";
    isCategory: boolean = false;

    useImage: boolean = false;
    emoji: string = "";
    imageData: string = ""; // Stores base64 encoded image data (e.g., "data:image/png;base64,...")

    constructor({
                    text = "",
                    empty = false,
                    isCategory = false,
                    useImage = false,
                    emoji = "",
                    imageData = ""
                }: WordOptions) {
        this.text = text;
        this.empty = empty;
        this.isCategory = isCategory;
        this.useImage = useImage;
        this.emoji = emoji;
        this.imageData = imageData;
    }
}