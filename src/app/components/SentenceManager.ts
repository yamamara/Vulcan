/* SentenceManager */
/* The heart of the application. Responsible for categorization logic,
word selection, and sentence rendering. */

import Word from "./Word";

export default class SentenceManager {
  private setQueue: (queue: Word[]) => void;
  private setWordOptions: (wordOptions: Word[]) => void;
  private setBackEnabled: (backEnabled: boolean) => void;
  private setDboardVisible: (dboardVisible: boolean) => void;

  constructor(
    setQueue: (queue: Word[]) => void, 
    setWordOptions: (wordOptions: Word[]) => void, 
    setBackEnabled: (backEnabled: boolean) => void,
    setDboardVisible: (dboardVisible: boolean) => void
  ) {
    this.setQueue = setQueue;
    this.setWordOptions = setWordOptions;
    this.setBackEnabled = setBackEnabled;
    this.setDboardVisible = setDboardVisible;

    this.debug1();
  }

  private debug1() {
    this.setQueue([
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
      
    ]);
  }

  clearQueue() {
    this.setQueue([]);
  }
}