/* SentenceManager */
/* The heart of the application. Responsible for categorization logic,
word selection, and sentence rendering. */

import BASE_DICT, { databaseReady, saveWordToDatabase, loadDictFromDatabase, saveDictToDatabase } from "./BaseDict"
import Word from "./Word"
import { TTSSpeak } from "./TTS"

export default class SentenceManager {
  private setQueue: (queue: Word[]) => void
  private setWordOptions: (wordOptions: Word[]) => void
  private setEditMode: (inEditMode: boolean) => void
  private setEditTool: (usingEditTool: boolean) => void
  private setHighlightedWord: (highlightedWord: number) => void
  private setEditMenuVisibility: (editMenuVisible: boolean) => void
  private setTransferMenuVisibility: (transferMenuVisible: boolean) => void
  private setDrawMode: (inDrawMode: boolean) => void
  private setGridRows: (rows: number) => void
  private setGridCols: (cols: number) => void

  private queue: Word[] = []
  private language = "en"

  private wordOptions: Word[] = []
  private inEditMode = false
  private usingEditTool = true
  private totalCells = 40
  private highlightedWord = this.totalCells
  private editMenuVisible = false
  private transferMenuVisible = false

  private inDrawMode = false

  private categoryCreationAllowed = false

  private wordDict: Record<number, Record<number, Word>> = {}
  private selectedCategory = 99
  private isReady = false
  private gridRows = 5
  private gridCols = 4

  constructor(
      setQueue: (queue: Word[]) => void,
      setWordOptions: (wordOptions: Word[]) => void,
      setEditMode: (inEditMode: boolean) => void,
      setEditTool: (usingEdingTool: boolean) => void,
      setHighlightedWord: (highlightedWord: number) => void,
      setEditMenuVisibility: (editMenuVisible: boolean) => void,
      setTransferMenuVisibility: (editMenuVisible: boolean) => void,
      setDrawMode: (dboardVisible: boolean) => void,
      setGridRows: (rows: number) => void,
      setGridCols: (cols: number) => void,
  ) {
    this.setQueue = setQueue
    this.setWordOptions = setWordOptions
    this.setEditMode = setEditMode
    this.setEditTool = setEditTool
    this.setHighlightedWord = setHighlightedWord
    this.setEditMenuVisibility = setEditMenuVisibility
    this.setTransferMenuVisibility = setTransferMenuVisibility
    this.setDrawMode = setDrawMode
    this.setGridRows = setGridRows
    this.setGridCols = setGridCols

    this.setQueue(this.queue)
    this.setWordOptions(this.wordOptions)
    this.setEditMode(this.inEditMode)
    this.setEditTool(this.usingEditTool)
    this.setHighlightedWord(this.highlightedWord)
    this.setEditMenuVisibility(this.editMenuVisible)
    this.setTransferMenuVisibility(this.transferMenuVisible);
    this.setDrawMode(this.inDrawMode)
    this.setGridRows(this.gridRows)
    this.setGridCols(this.gridCols)

    this.initializeDatabase()
  }

  private async initializeDatabase() {
    try {
      // Wait for database to be ready
      this.wordDict = await databaseReady
      this.isReady = true
      this.selectedCategory = 99
      this.updateWordOptions()
    } catch (error) {
      console.error("Error initializing database:", error)
      // Fallback to BASE_DICT
      this.wordDict = BASE_DICT
      this.isReady = true
      this.selectedCategory = 99
      this.updateWordOptions()
    }
  }

  updateQueue() {
    const newQueue = []
    for (let i = 0; i < this.queue.length; i++) {
      newQueue.push(this.queue[i])
    }
    this.queue = newQueue
    this.setQueue(this.queue)
  }

  updateWordOptions() {
    if (!this.isReady) return

    const newWordOptions = []
    for (let i = 0; i < this.totalCells; i++) {
      newWordOptions.push(this.wordDict[this.selectedCategory][i])
    }

    if (this.selectedCategory != 99) {
      newWordOptions[0] = new Word({ text: "Back", isCategory: true, emoji: "⬅️" })
    }

    this.wordOptions = newWordOptions
    this.setWordOptions(this.wordOptions)
  }

  setLanguage(language: string) {
    this.language = language
  }

  backspaceQueue() {
    this.queue.pop()
    this.updateQueue()
  }

  clearQueue() {
    this.queue = []
    this.setQueue(this.queue)
  }

  allowCategoryCreation() {
    return this.categoryCreationAllowed && this.selectedCategory == 99;
  }

  addTypedWord(text: string) {
    if (!text.trim()) return

    const word = new Word({ text: text.trim() })
    this.queue.push(word)
    TTSSpeak(word.text, this.language)
    this.updateQueue()
  }

  select(id: number) {
    this.categoryCreationAllowed = false;
    
    if (this.inEditMode) {
      if (this.usingEditTool) {
        this.highlightedWord = id
        this.openEditMenu()
      } else if (this.highlightedWord === this.totalCells) {
        this.highlightedWord = id
        this.setHighlightedWord(this.highlightedWord)
      } else {
        this.moveWord(this.highlightedWord, id)
      }
    } else {
      if (!this.wordOptions[id].empty) {
        if (this.wordOptions[id].isCategory) {
          if (id == 0) this.selectedCategory = this.selectedCategory == 99 ? 0 : 99
          else this.selectedCategory = id
          this.updateWordOptions()
        } else {
          this.queue.push(this.wordOptions[id])
          TTSSpeak(this.wordOptions[id].text, this.language)
          this.updateQueue()
        }
      }
    }
  }

  moveWord(from: number, to: number) {
    if (
      !this.inEditMode ||
      this.usingEditTool ||
      !Number.isInteger(from) ||
      !Number.isInteger(to) ||
      from < 0 ||
      to < 0 ||
      from >= this.totalCells ||
      to >= this.totalCells
    ) return

    const category = this.wordDict[this.selectedCategory]
    if (!category || from === to) {
      this.highlightedWord = this.totalCells
      this.setHighlightedWord(this.highlightedWord)
      return
    }

    const source = category[from] ?? new Word({ empty: true })
    const destination = category[to] ?? new Word({ empty: true })
    category[from] = destination
    category[to] = source

    void saveWordToDatabase(this.selectedCategory, from, destination)
    void saveWordToDatabase(this.selectedCategory, to, source)
    this.highlightedWord = this.totalCells
    this.setHighlightedWord(this.highlightedWord)
    this.updateWordOptions()
  }

  toggleMode() {
    this.inEditMode = !this.inEditMode
    this.highlightedWord = this.totalCells
    this.setHighlightedWord(this.highlightedWord)
    this.setEditMode(this.inEditMode)
  }

  setTool(usingEditTool: boolean) {
    if (this.usingEditTool !== usingEditTool) {
      this.highlightedWord = this.totalCells
      this.setHighlightedWord(this.highlightedWord)
    }
    this.usingEditTool = usingEditTool
    this.setEditTool(this.usingEditTool)
  }

  openEditMenu() {
    this.editMenuVisible = true
    this.setEditMenuVisibility(this.editMenuVisible)
  }

  getHighlightedWord(): Word {
    if (this.highlightedWord === this.totalCells) return new Word({ empty: true })
    return this.wordOptions[this.highlightedWord] ?? new Word({ empty: true })
  }

  saveEdit(newWord: Word) {
    if (this.highlightedWord < 0 || this.highlightedWord >= this.totalCells) return
    if (!this.wordDict[this.selectedCategory]) this.wordDict[this.selectedCategory] = {}
    this.wordDict[this.selectedCategory][this.highlightedWord] = newWord

    // Save to database
    saveWordToDatabase(this.selectedCategory, this.highlightedWord, newWord)

    this.updateWordOptions()
    this.cancelEdit()
  }

  cancelEdit() {
    this.editMenuVisible = false
    this.setEditMenuVisibility(this.editMenuVisible)
    this.highlightedWord = this.totalCells
    this.setHighlightedWord(this.highlightedWord)
  }

  toggleDraw() {
    this.inDrawMode = !this.inDrawMode
    this.setDrawMode(this.inDrawMode)
  }
  
  getDict() {
    return this.wordDict;
  }

  setDict(wordDict : Record<number, Record<number, Word>>) {
    this.wordDict = wordDict;
    saveDictToDatabase(this.wordDict);
    this.updateWordOptions();
  }

  // Method to manually reload from database if needed
  async reloadFromDatabase() {
    try {
      this.wordDict = await loadDictFromDatabase()
      this.updateWordOptions()
    } catch (error) {
      console.error("Error reloading from database:", error)
    }
  }

  setColumns(cols: number) {
    const hadPendingMove = this.highlightedWord === this.totalCells
    this.gridCols = cols
    this.totalCells = this.gridRows * this.gridCols
    if (hadPendingMove || this.highlightedWord >= this.totalCells) {
      this.highlightedWord = this.totalCells
      this.setHighlightedWord(this.highlightedWord)
    }
    this.setGridCols(this.gridCols)

    this.expandDictionary()
    this.updateWordOptions()
  }

  addNewCell() {
    this.categoryCreationAllowed = true
    const category = this.wordDict[this.selectedCategory]
    if (!category) return

    const findEmptyCell = () => {
      for (let index = 0; index < Math.min(this.totalCells, 99); index++) {
        if (!category[index] || category[index].empty) return index
      }
      return -1
    }

    let firstEmpty = findEmptyCell()
    while (firstEmpty === -1 && this.totalCells < 99) {
      this.gridRows++
      this.totalCells = this.gridRows * this.gridCols
      this.setGridRows(this.gridRows)
      this.expandDictionary()
      firstEmpty = findEmptyCell()
    }

    if (firstEmpty === -1) {
      this.categoryCreationAllowed = false
      return
    }

    this.highlightedWord = firstEmpty
    this.setHighlightedWord(this.highlightedWord)
    this.updateWordOptions()
    this.openEditMenu()
  }

  private expandDictionary() {
    // Ensure all categories have enough cells
    Object.keys(this.wordDict).forEach((catKey) => {
      const cat = Number(catKey)
      if (!this.wordDict[cat]) {
        this.wordDict[cat] = {}
      }
      for (let i = 0; i < this.totalCells; i++) {
        if (!this.wordDict[cat][i]) {
          this.wordDict[cat][i] = new Word({ empty: true })
        }
      }
    })
  }
}
