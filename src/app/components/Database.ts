import { Dexie, type EntityTable } from "dexie";

interface WordData {
    category: number;
    position: number;
    text: string;
    emoji: string;
    isCategory: boolean;
    empty: boolean;
    useImage: boolean;
    imageData: string; // base64 encoded image data
}

const database = new Dexie('AAC_Database') as Dexie & {
    words: EntityTable<WordData, 'category' | 'position'>;
};

database.version(1).stores({
    words: "[category+position], category, position"
});

export type { WordData };
export { database };