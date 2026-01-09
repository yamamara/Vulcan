import Word from "./Word";
import {database, type WordData} from "@/lib/Database";

export function buildEmptyCategory() {
  const category: Record<number, Word> = {};
  for (let i = 0; i <= 99; i++) {
    category[i] = new Word({empty: true});
  }
  return category;
}

const DEFAULT_DICT: Record<number, Record<number, Word>> = {
  99: {
    0: new Word({ text: "people", emoji: "🧑‍🤝‍🧑", isCategory: true }),
    1: new Word({ text: "actions", emoji: "🏃", isCategory: true }),
    2: new Word({ text: "food & drink", emoji: "🍎", isCategory: true }),
    3: new Word({ text: "feelings", emoji: "🙂", isCategory: true }),
    4: new Word({ text: "places", emoji: "🏠", isCategory: true }),
    5: new Word({ text: "questions", emoji: "❓", isCategory: true }),

    /* Quick punctuation / utilities */
    6: new Word({ text: "?", emoji: "❓" }),
    7: new Word({ text: "!", emoji: "❗" }),

    /* Core pronouns & verbs */
    8: new Word({ text: "I", emoji: "🧍" }),
    9: new Word({ text: "you", emoji: "👉" }),
    10: new Word({ text: "want", emoji: "✨" }),
    11: new Word({ text: "need", emoji: "❗" }),
    12: new Word({ text: "like", emoji: "❤️" }),
    13: new Word({ text: "go", emoji: "➡️" }),
    14: new Word({ text: "stop", emoji: "🛑" }),
    15: new Word({ text: "help", emoji: "🆘" }),

    /* Yes / No / Common questions */
    16: new Word({ text: "yes", emoji: "👍" }),
    17: new Word({ text: "no", emoji: "👎" }),
    18: new Word({ text: "what", emoji: "❓" }),
    19: new Word({ text: "where", emoji: "📍" }),
    20: new Word({ text: "when", emoji: "⏰" }),
    21: new Word({ text: "why", emoji: "🤔" }),

    /* Descriptors / emotions */
    22: new Word({ text: "happy", emoji: "😊" }),
    23: new Word({ text: "sad", emoji: "😢" }),
    24: new Word({ text: "angry", emoji: "😠" }),
    25: new Word({ text: "tired", emoji: "😴" }),

    /* Utilities */
    26: new Word({ text: "back", emoji: "⬅️" }),
    27: new Word({ text: "again", emoji: "🔁" }),
    28: new Word({ text: "please", emoji: "🙏" }),
    29: new Word({ text: "thank you", emoji: "💙" }),
  },

  /** People */
  0: {
    0: new Word({ empty: true }),
    1: new Word({ text: "mom", emoji: "👩" }),
    2: new Word({ text: "dad", emoji: "👨" }),
    3: new Word({ text: "friend", emoji: "🧑‍🤝‍🧑" }),
    4: new Word({ text: "teacher", emoji: "👩‍🏫" }),
    5: new Word({ text: "doctor", emoji: "🧑‍⚕️" }),
    6: new Word({ text: "me", emoji: "🙋" }),
    7: new Word({ text: "you", emoji: "👉" }),
    8: new Word({ text: "they", emoji: "👥" }),
  },

  /** Actions / Verbs */
  1: {
    0: new Word({ empty: true }),
    1: new Word({ text: "eat", emoji: "🍽️" }),
    2: new Word({ text: "drink", emoji: "🥤" }),
    3: new Word({ text: "play", emoji: "🎮" }),
    4: new Word({ text: "sleep", emoji: "😴" }),
    5: new Word({ text: "look", emoji: "👀" }),
    6: new Word({ text: "listen", emoji: "👂" }),
    7: new Word({ text: "give", emoji: "🎁" }),
    8: new Word({ text: "take", emoji: "✋" }),
  },

  /** Food & Drink */
  2: {
    0: new Word({ empty: true }),
    1: new Word({ text: "water", emoji: "💧" }),
    2: new Word({ text: "juice", emoji: "🧃" }),
    3: new Word({ text: "apple", emoji: "🍎" }),
    4: new Word({ text: "banana", emoji: "🍌" }),
    5: new Word({ text: "pizza", emoji: "🍕" }),
    6: new Word({ text: "snack", emoji: "🍪" }),
    7: new Word({ text: "breakfast", emoji: "🍳" }),
    8: new Word({ text: "lunch", emoji: "🥪" }),
  },

  /** Feelings */
  3: {
    0: new Word({ empty: true }),
    1: new Word({ text: "happy", emoji: "😊" }),
    2: new Word({ text: "sad", emoji: "😢" }),
    3: new Word({ text: "angry", emoji: "😠" }),
    4: new Word({ text: "scared", emoji: "😨" }),
    5: new Word({ text: "tired", emoji: "😴" }),
    6: new Word({ text: "hurt", emoji: "🤕" }),
    7: new Word({ text: "excited", emoji: "🤩" }),
    8: new Word({ text: "calm", emoji: "😌" }),
  },

  /** Places */
  4: {
    0: new Word({ empty: true }),
    1: new Word({ text: "home", emoji: "🏠" }),
    2: new Word({ text: "school", emoji: "🏫" }),
    3: new Word({ text: "park", emoji: "🏞️" }),
    4: new Word({ text: "store", emoji: "🏬" }),
    5: new Word({ text: "hospital", emoji: "🏥" }),
    6: new Word({ text: "bathroom", emoji: "🚻" }),
    7: new Word({ text: "bedroom", emoji: "🛏️" }),
  },

  /** Questions / Misc */
  5: {
    0: new Word({ empty: true }),
    1: new Word({ text: "what", emoji: "❓" }),
    2: new Word({ text: "where", emoji: "📍" }),
    3: new Word({ text: "when", emoji: "⏰" }),
    4: new Word({ text: "why", emoji: "🤔" }),
    5: new Word({ text: "how", emoji: "❔" }),
    6: new Word({ text: "which", emoji: "❕" }),
  },
};

// Fill in empty slots for default dict
for (let i = 0; i <= 99; i++) {
  if (i in DEFAULT_DICT) {
    for (let j = 0; j < 99; j++) {
      if (!(j in DEFAULT_DICT[i])) {
        DEFAULT_DICT[i][j] = new Word({empty: true});
      }
    }
  } else {
    DEFAULT_DICT[i] = buildEmptyCategory();
  }
}

// Function to save a word to the database
export async function saveWordToDatabase(category: number, position: number, word: Word): Promise<void> {
  try {
    const wordData: WordData = {
      category,
      position,
      text: word.text,
      emoji: word.emoji,
      isCategory: word.isCategory,
      empty: word.empty,
      useImage: word.useImage,
      imageData: word.imageData
    };

    await database.words.put(wordData);
  } catch (error) {
    console.error("Error saving word to database:", error);
  }
}

// Function to save entire dictionary to database
export async function saveDictToDatabase(dict: Record<number, Record<number, Word>>): Promise<void> {
  try {
    const wordsToSave: WordData[] = [];

    for (let category = 0; category <= 99; category++) {
      for (let position = 0; position < 99; position++) {
        if (dict[category] && dict[category][position]) {
          const word = dict[category][position];
          wordsToSave.push({
            category,
            position,
            text: word.text,
            emoji: word.emoji,
            isCategory: word.isCategory,
            empty: word.empty,
            useImage: word.useImage,
            imageData: word.imageData
          });
        }
      }
    }

    await database.words.bulkPut(wordsToSave);
    console.log("Dictionary saved to database");
  } catch (error) {
    console.error("Error saving dictionary to database:", error);
  }
}

// Function to load dictionary from database
export async function loadDictFromDatabase(): Promise<Record<number, Record<number, Word>>> {
  try {
    const allWords = await database.words.toArray();

    if (allWords.length === 0) {
      // No data in database, save default and return it
      console.log("No data in database, initializing with defaults");
      await saveDictToDatabase(DEFAULT_DICT);
      return DEFAULT_DICT;
    }

    // Start with a fresh dictionary structure
    const loadedDict: Record<number, Record<number, Word>> = {};

    // Initialize all categories with empty words
    for (let i = 0; i <= 99; i++) {
      loadedDict[i] = buildEmptyCategory();
    }

    // Populate with data from database
    for (const wordData of allWords) {
      const word = new Word({
        text: wordData.text,
        emoji: wordData.emoji,
        isCategory: wordData.isCategory,
        empty: wordData.empty,
        useImage: wordData.useImage,
        imageData: wordData.imageData
      });

      loadedDict[wordData.category][wordData.position] = word;
    }

    console.log("Dictionary loaded from database");
    return loadedDict;
  } catch (error) {
    console.error("Error loading from database:", error);
    return DEFAULT_DICT;
  }
}

// Initialize with default dict synchronously
let BASE_DICT: Record<number, Record<number, Word>> = DEFAULT_DICT;

// Export a promise that resolves when the database is loaded
export const databaseReady = loadDictFromDatabase().then(dict => {
  BASE_DICT = dict;
  return dict;
}).catch(err => {
  console.error("Failed to load dictionary from database:", err);
  return DEFAULT_DICT;
});

export { DEFAULT_DICT };
export default BASE_DICT;