// Add our own method to TypeScript's built-in Array type
interface Array<T> {
  // U is the type of the final result
  myReduce<U>(
    // The function that combines the values
    callbackFn: (
      previousValue: U, // result so far
      currentValue: T, // item being processed now
      currentIndex: number, // position of that item
      array: T[], // the whole array
    ) => U, // it returns the new result
    initialValue?: U, // optional starting value (? means optional)
  ): U; // myReduce returns the final result
}

// Attach myReduce to all arrays (a normal function, so `this` is the array)
Array.prototype.myReduce = function (callbackFn, initialValue) {
  // true if no starting value was passed (only the callback, or nothing)
  const noInitialValue = arguments.length <= 1;
  // Save the array's length before looping
  const len = this.length;

  // k is the current index, starting from the first position
  let k = 0;
  // acc (accumulator) stores the running result
  let acc: any;

  // If there is no starting value...
  if (noInitialValue) {
    // ...skip empty slots until we find an existing item
    while (k < len && !(k in this)) k++;
    // If we reached the end, no item was found
    if (k >= len) {
      // So stop with an error, like native reduce does
      throw new TypeError('Reduce of empty array with no initial value');
    }
    // Use the first existing item as the starting result
    acc = this[k];
    // Move on, so that item is not counted twice
    k++;
  } else {
    // Otherwise, start with the value that was passed
    acc = initialValue;
  }

  // Visit the remaining positions one by one (k already has its start value)
  for (; k < len; k++) {
    // Process only positions that exist (skip empty slots)
    if (k in this) {
      // Give the callback the result, item, index and array; save what it returns
      acc = callbackFn(acc, this[k], k, this);
    }
  }

  // Send back the final result
  return acc;
};
