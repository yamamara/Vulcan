import Word from "./Word";

export function buildEmptyCategory() {
  return {
    0: new Word({empty: true}),
    1: new Word({empty: true}),
    2: new Word({empty: true}),
    3: new Word({empty: true}),
    4: new Word({empty: true}),
    5: new Word({empty: true}),
    6: new Word({empty: true}),
    7: new Word({empty: true}),
    8: new Word({empty: true}),
    9: new Word({empty: true}),
    10: new Word({empty: true}),
    11: new Word({empty: true}),
    12: new Word({empty: true}),
    13: new Word({empty: true}),
    14: new Word({empty: true}),
    15: new Word({empty: true}),
    16: new Word({empty: true}),
    17: new Word({empty: true}),
    18: new Word({empty: true}),
    19: new Word({empty: true}),
    20: new Word({empty: true}),
    21: new Word({empty: true}),
    22: new Word({empty: true}),
    23: new Word({empty: true}),
    24: new Word({empty: true}),
    25: new Word({empty: true}),
    26: new Word({empty: true}),
    27: new Word({empty: true}),
    28: new Word({empty: true}),
    29: new Word({empty: true}),
    30: new Word({empty: true}),
    31: new Word({empty: true}),
    32: new Word({empty: true}),
    33: new Word({empty: true}),
    34: new Word({empty: true}),
    35: new Word({empty: true}),
    36: new Word({empty: true}),
    37: new Word({empty: true}),
    38: new Word({empty: true}),
    39: new Word({empty: true}),
  };
}

/*
Word attributes

  empty: boolean = false;

  text: string = "";
  isCategory: boolean = false;

  emoji: string = "";
*/
const BASE_DICT: Record<number, Record<number, Word>> = {
  40: {
    /* Categories at top */
    0: new Word({ text: "people", emoji: "🧑‍🤝‍🧑", isCategory: true }),
    1: new Word({ text: "actions", emoji: "🏃", isCategory: true }),
    2: new Word({ text: "food", emoji: "🍎", isCategory: true }),
    3: new Word({ text: "feelings", emoji: "🙂", isCategory: true }),
    4: new Word({ text: "things", emoji: "📦", isCategory: true }),
    5: new Word({ text: "places", emoji: "🏠", isCategory: true }),

    6: new Word({ text: "?", emoji: "" }),
    7: new Word({ text: "!", emoji: "" }),

    /* Core pronouns & verbs */
    8: new Word({ text: "I", emoji: "🧍" }),
    9: new Word({ text: "you", emoji: "👉" }),
    10: new Word({ text: "want", emoji: "✨" }),
    11: new Word({ text: "need", emoji: "❗" }),
    12: new Word({ text: "like", emoji: "❤️" }),
    13: new Word({ text: "go", emoji: "➡️" }),
    14: new Word({ text: "stop", emoji: "🛑" }),
    15: new Word({ text: "help", emoji: "🆘" }),
    16: new Word({ text: "more", emoji: "➕" }),
    17: new Word({ text: "all done", emoji: "✅" }),

    /* Yes / No / questions */
    18: new Word({ text: "yes", emoji: "👍" }),
    19: new Word({ text: "no", emoji: "👎" }),
    20: new Word({ text: "what", emoji: "❓" }),
    21: new Word({ text: "where", emoji: "📍" }),
    22: new Word({ text: "when", emoji: "⏰" }),
    23: new Word({ text: "why", emoji: "🤔" }),

    /* Descriptors */
    24: new Word({ text: "big", emoji: "🐘" }),
    25: new Word({ text: "small", emoji: "🐭" }),
    26: new Word({ text: "good", emoji: "😊" }),
    27: new Word({ text: "bad", emoji: "😞" }),

    /* Utilities (bottom) */
    28: new Word({ text: "back", emoji: "⬅️" }),
    29: new Word({ text: "again", emoji: "🔁" }),
    30: new Word({ text: "please", emoji: "🙏" }),
    31: new Word({ text: "thank you", emoji: "💙" }),
  },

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
    9: new Word({ text: "back", emoji: "⬅️" })
  },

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
    9: new Word({ text: "back", emoji: "⬅️" })
  },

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
    9: new Word({ text: "back", emoji: "⬅️" })
  },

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
    9: new Word({ text: "back", emoji: "⬅️" })
  }
};


for (let i = 0; i <= 40; i++) {
  if (i in BASE_DICT) {
    for (let j = 0; j <= 39; j++) {
      if (!(j in BASE_DICT[i])) {
        BASE_DICT[i][j] = new Word({empty: true});
      }
    }
  } else {
    BASE_DICT[i] = buildEmptyCategory();
  }
}

export default BASE_DICT;