// Add our own method to TypeScript's built-in Array type
interface Array<T> {
  // U is the type of the final result
  myFilter<U>(
    // The function that combines the values
    callbackFn: (
      currentValue: T, // item being processed now 
      currentIndex: number, // position of that item
      array: T[], // the whole array
    ) => boolean, // it returns true or false
    thisValue?: unknown, // optional current value (? means optional)
  ): T[]; // return the final array
}

// Attach myReduce to all arrays (a normal function, so `this` is the array)
Array.prototype.myFilter = function (callbackFn, thisValue) {
  let k = 0;
  const tempArr: T[] = []
  for(; k < this.length; k++){
    if(callbackFn.call(thisValue, this[k], k, this)){
      tempArr.push( this[k] )
    }
    
  }
  return tempArr;
};

const a = [39,13,20,25, 11].myFilter( x => x < 20 )
console.log(a)