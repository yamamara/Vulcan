/* SentenceManager */
/* The heart of the application. Responsible for categorization logic,
word selection, and sentence rendering. */

import Word from "./Word";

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
      new Word("test", "/"),
      new Word("happy", "/"),
      new Word("sad", "/"),
      new Word("digger", "/"),
      new Word("I", "/"),
      new Word("am", "/"),
      new Word("a", "/"),
    ];

    this.setWordOptions(this.wordOptions);
  }

  backspaceQueue() {
    let newQueue = [];
    for (let i = 0; i < this.queue.length-1; i++) {
      newQueue.push(this.queue[i]);
    }
    this.queue = newQueue;
    this.setQueue(this.queue);
  }

  clearQueue() {
    this.queue = [];
    this.setQueue(this.queue);
  }

  select(id : number) {
    if (this.inEditMode) {
      // TODO
    } else {
      if (id == -1) {
        // back
      } else if (id < this.wordOptions.length) {
        let newQueue = [];
        for (let i = 0; i < this.queue.length; i++) {
          newQueue.push(this.queue[i]);
        }
        newQueue.push(this.wordOptions[id]);
        this.queue = newQueue;
        this.setQueue(newQueue);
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