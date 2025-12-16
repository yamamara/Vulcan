/* Word */
/* Handles the internal data for each word. Does not handle categorization logic. */

export default class Word {
  text: string;
  imagePath: string; /* added to assets/words/ */

  constructor(text : string, imagePath: string) {
    this.text = text;
    this.imagePath = imagePath;
  }
}