/* SentenceManager */
/* The heart of the application. Responsible for categorization logic,
word selection, and sentence rendering. */

import Word from "./Word";

export default class SentenceManager {
  private setQueue: (queue: Word[]) => void;
  private setWordOptions: (wordOptions: Word[]) => void;
  private setBackEnabled: (backEnabled: boolean) => void;
  private setDboardVisible: (dboardVisible: boolean) => void;
  private setEditMode: (inEditMode: boolean) => void;

  private queue: Word[] = [];

  private wordOptions: Word[] = [];
  private backEnabled: boolean = false;
  private inEditMode: boolean = false;

  private isDrawing: boolean = false;

  constructor(
    setQueue: (queue: Word[]) => void, 
    setWordOptions: (wordOptions: Word[]) => void, 
    setBackEnabled: (backEnabled: boolean) => void,
    setEditMode: (inEditMode: boolean) => void,
    setDboardVisible: (dboardVisible: boolean) => void,
  ) {
    this.setQueue = setQueue;
    this.setWordOptions = setWordOptions;
    this.setBackEnabled = setBackEnabled;
    this.setEditMode = setEditMode;
    this.setDboardVisible = setDboardVisible;

    this.setQueue(this.queue);
    this.setWordOptions(this.wordOptions);
    this.setBackEnabled(this.backEnabled)
    this.setEditMode(this.inEditMode);
    this.setDboardVisible(this.isDrawing);

    this.debug1();
    this.debug2();
  }

  private debug1() {
    this.queue = [
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
      new Word("test", "/"),
    ];

    this.setQueue(this.queue);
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
      } else {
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
}