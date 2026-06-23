function isPalindrom(word) {
  word = word.toLowerCase();
  //kelimenin indexi
  let start = 0;
  let end = word.length - 1;
  while (start < end) {
    if (word[start] !== word[end]) {
      return false;
    }
    start++;
    end--;
  }
  return true;
}

/* Bu satırdan sonraki satırları silmeyin! */
module.exports = isPalindrom;
