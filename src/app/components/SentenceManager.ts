/* SentenceManager */
/* The heart of the application. Responsible for categorization logic,
word selection, and sentence rendering. */

import BASE_DICT, { databaseReady, saveWordToDatabase, loadDictFromDatabase } from "./BaseDict";
import Word from "./Word";
// @ts-ignore
import {TTSSpeak} from "@/app/components/TTS";

export default class SentenceManager {
  private setQueue: (queue: Word[]) => void;
  private setWordOptions: (wordOptions: Word[]) => void;
  private setEditMode: (inEditMode: boolean) => void;
  private setEditTool: (usingEditTool: boolean) => void;
  private setHighlightedWord: (highlightedWord: number) => void;
  private setEditMenuVisibility: (editMenuVisible: boolean) => void;
  private setDrawMode: (inDrawMode: boolean) => void;

  private queue: Word[] = [];

  private wordOptions: Word[] = [];
  private inEditMode: boolean = false;
  private usingEditTool: boolean = true;
  private highlightedWord: number = 40;
  private editMenuVisible: boolean = false;

  private inDrawMode: boolean = false;

  private wordDict : Record<number, Record<number, Word>> = {};
  private selectedCategory = 40;
  private isReady: boolean = false;

  constructor(
      setQueue: (queue: Word[]) => void,
      setWordOptions: (wordOptions: Word[]) => void,
      setEditMode: (inEditMode: boolean) => void,
      setEditTool: (usingEdingTool: boolean) => void,
      setHighlightedWord: (highlightedWord: number) => void,
      setEditMenuVisibility: (editMenuVisible: boolean) => void,
      setDrawMode: (dboardVisible: boolean) => void,
  ) {
    this.setQueue = setQueue;
    this.setWordOptions = setWordOptions;
    this.setEditMode = setEditMode;
    this.setEditTool = setEditTool;
    this.setHighlightedWord = setHighlightedWord;
    this.setEditMenuVisibility = setEditMenuVisibility;
    this.setDrawMode = setDrawMode;

    this.setQueue(this.queue);
    this.setWordOptions(this.wordOptions);
    this.setEditMode(this.inEditMode);
    this.setEditTool(this.usingEditTool);
    this.setHighlightedWord(this.highlightedWord);
    this.setEditMenuVisibility(this.editMenuVisible);
    this.setDrawMode(this.inDrawMode);

    // Load dictionary from database
    this.initializeDatabase();
  }

  private async initializeDatabase() {
    try {
      // Wait for database to be ready
      this.wordDict = await databaseReady;
      this.isReady = true;
      this.selectedCategory = 40;
      this.updateWordOptions();
    } catch (error) {
      console.error("Error initializing database:", error);
      // Fallback to BASE_DICT
      this.wordDict = BASE_DICT;
      this.isReady = true;
      this.selectedCategory = 40;
      this.updateWordOptions();
    }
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
    if (!this.isReady) return;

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
      if (this.usingEditTool) {
        this.highlightedWord = id;
        this.openEditMenu();
      } else {
        if (this.highlightedWord == 40) this.highlightedWord = id;
        else {
          let temp : Word = this.wordDict[this.selectedCategory][this.highlightedWord];
          this.wordDict[this.selectedCategory][this.highlightedWord] = this.wordDict[this.selectedCategory][id];
          this.wordDict[this.selectedCategory][id] = temp;

          // Save both swapped words to database
          saveWordToDatabase(this.selectedCategory, this.highlightedWord, this.wordDict[this.selectedCategory][this.highlightedWord]);
          saveWordToDatabase(this.selectedCategory, id, this.wordDict[this.selectedCategory][id]);

          this.highlightedWord = 40;
        }
        this.updateWordOptions();
        this.setHighlightedWord(this.highlightedWord);
      }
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

  toggleMode() {
    this.inEditMode = !this.inEditMode;
    this.setEditMode(this.inEditMode);
  }

  setTool(usingEditTool : boolean) {
    this.usingEditTool = usingEditTool;
    this.setEditTool(this.usingEditTool);
  }

  openEditMenu() {
    this.editMenuVisible = true;
    this.setEditMenuVisibility(this.editMenuVisible);
  }

  getHighlightedWord() : Word {
    if (this.highlightedWord == 40) return new Word({ empty: true });
    else return this.wordOptions[this.highlightedWord];
  }

  saveEdit(newWord: Word) {
    this.wordDict[this.selectedCategory][this.highlightedWord] = newWord;

    // Save to database
    saveWordToDatabase(this.selectedCategory, this.highlightedWord, newWord);

    this.updateWordOptions();
    this.cancelEdit();
  }

  cancelEdit() {
    this.editMenuVisible = false;
    this.setEditMenuVisibility(this.editMenuVisible);
    this.highlightedWord = 40;
    this.setHighlightedWord(this.highlightedWord);
  }

  toggleDraw() {
    this.inDrawMode = !this.inDrawMode;
    this.setDrawMode(this.inDrawMode);
  }

  // Method to manually reload from database if needed
  async reloadFromDatabase() {
    try {
      this.wordDict = await loadDictFromDatabase();
      this.updateWordOptions();
    } catch (error) {
      console.error("Error reloading from database:", error);
    }
  }
}