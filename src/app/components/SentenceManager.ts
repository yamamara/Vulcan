/* SentenceManager */
/* The heart of the application. Responsible for categorization logic,
word selection, and sentence rendering. */

import BASE_DICT from "./BaseDict";
import Word from "./Word";
// @ts-ignore
import {TTSSpeak} from "@/app/components/TTS"; 

export default class SentenceManager {
  private setQueue: (queue: Word[]) => void;
  private setWordOptions: (wordOptions: Word[]) => void;
  private setEditMode: (inEditMode: boolean) => void;
  private setDrawMode: (inDrawMode: boolean) => void;

  private queue: Word[] = [];

  private wordOptions: Word[] = [];
  private inEditMode: boolean = false;

  private inDrawMode: boolean = false;

  private wordDict : Record<number, Record<number, Word>> = {};
  private selectedCategory = 40;

  constructor(
    setQueue: (queue: Word[]) => void, 
    setWordOptions: (wordOptions: Word[]) => void, 
    setEditMode: (inEditMode: boolean) => void,
    setDrawMode: (dboardVisible: boolean) => void,
  ) {
    this.setQueue = setQueue;
    this.setWordOptions = setWordOptions;
    this.setEditMode = setEditMode;
    this.setDrawMode = setDrawMode;

    this.setQueue(this.queue);
    this.setWordOptions(this.wordOptions);
    this.setEditMode(this.inEditMode);
    this.setDrawMode(this.inDrawMode);

    this.wordDict = BASE_DICT; /* TODO IMPORT FROM STORAGE */
    this.selectedCategory = 40;
    this.updateWordOptions();
    //this.debug2();
  }

  private debug2() {
    this.wordOptions = [
      new Word({text: "test", emoji: ""}),
      new Word({text: "happy", emoji: "☺️"}),
      new Word({text: "sad", emoji: "☹️"}),
      new Word({text: "digger"}),
      new Word({text: "I"}),
      new Word({text: "am"}),
      new Word({text: "a"}),
    ];

    while (this.wordOptions.length < 40) {
      this.wordOptions.push(new Word({empty: true}));
    }

    this.updateWordOptions();
  }

  updateQueue() {
    let newQueue = [];
    for (let i = 0; i < this.queue.length; i++) {
      newQueue.push(this.queue[i]);
    }
    this.queue = newQueue;
    this.setQueue(this.queue);
  }

  updateWordOptions() {
    let newWordOptions = [];
    for (let i = 0; i < 40; i++) {
      newWordOptions.push(this.wordDict[this.selectedCategory][i]);
    }

    if (this.selectedCategory != 40) {
      newWordOptions[0] = new Word({text: "Back", isCategory: true, emoji: "⬅️"});
    }
    this.wordOptions = newWordOptions;
    this.setWordOptions(this.wordOptions);
  }

  backspaceQueue() {
    this.queue.pop();
    this.updateQueue();
  }

  clearQueue() {
    this.queue = [];
    this.setQueue(this.queue);
  }

  select(id : number) {
    if (this.inEditMode) {
      /* TODO EDIT MENU */
      let temp = prompt("Enter new word:");
      if (temp == null) return;
      
      this.wordOptions[id] = new Word({empty: temp == "", text: temp, emoji: this.wordOptions[id].emoji});
      this.updateWordOptions();
    } else {
      if (!this.wordOptions[id].empty) {
        if (this.wordOptions[id].isCategory) {
          if (id == 0) this.selectedCategory = (this.selectedCategory == 40 ? 0 : 40);
          else this.selectedCategory = id;
          this.updateWordOptions();
        } else {
          this.queue.push(this.wordOptions[id]);
          TTSSpeak(this.wordOptions[id].text);
          this.updateQueue();
        }
      }
    }
  }

  toggleEdit() {
    this.inEditMode = !this.inEditMode;
    this.setEditMode(this.inEditMode);
  }

  toggleDraw() {
    this.inDrawMode = !this.inDrawMode;
    this.setDrawMode(this.inDrawMode);
  }
}