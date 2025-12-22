/* SentenceManager */
/* The heart of the application. Responsible for categorization logic,
word selection, and sentence rendering. */

import Word from "./Word";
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

    this.debug2();
  }

  private debug2() {
    this.wordOptions = [
      new Word(false, "test", false, "", "/"),
      new Word(false, "happy", false, "☺️", "/"),
      new Word(false, "sad", false, "☹️", "/"),
      new Word(false, "digger", false, "", "/"),
      new Word(false, "I", false, "", "/"),
      new Word(false, "am", false, "", "/"),
      new Word(false, "a", false, "", "/"),
    ];

    while (this.wordOptions.length < 40) {
      this.wordOptions.push(new Word(true, "", false, "", "/"));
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
    for (let i = 0; i < this.wordOptions.length; i++) {
      newWordOptions.push(this.wordOptions[i]);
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
      let temp = prompt("Enter new word:");
      if (temp == null) return;
      
      this.wordOptions[id] = new Word(temp == "", temp, false, "", "/");
      this.updateWordOptions();
    } else {
      if (!this.wordOptions[id].empty) {
        this.queue.push(this.wordOptions[id]);
        this.updateQueue();
        TTSSpeak(this.wordOptions[id].text);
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