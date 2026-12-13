type ArrayValue<T> = T | Array<ArrayValue<T>>;

export default function flatten<T>(value: Array<ArrayValue<T>>): Array<T> {
  const res: Array<T> = [];
  // Work on a copy so the queue-style unshift/shift logic does not mutate the input.
  const copy = value.slice();

  while (copy.length) {
    const item = copy.shift()!;
    if (Array.isArray(item)) {
      // Put nested items back at the front so their order is preserved.
      copy.unshift(...item);
    } else {
      res.push(item as T);
    }
  }

  return res;
}