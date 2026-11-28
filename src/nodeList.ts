export function createNodeList<T extends Node>(nodes: T[]): NodeListOf<T> {
  const list: Partial<NodeListOf<T>> = {
    length: nodes.length,
    item(index: number): T {
      return nodes[index] || null;
    },
    forEach(
      callback: (value: T, index: number, parent: NodeListOf<T>) => void,
      thisArg?: any,
    ): void {
      nodes.forEach(
        (value) => callback.call(thisArg, value, nodes.indexOf(value), list as NodeListOf<T>),
        thisArg,
      );
    },
    [Symbol.iterator](): IterableIterator<T> {
      return nodes[Symbol.iterator]();
    },
    entries(): IterableIterator<[number, T]> {
      return nodes.entries();
    },
    keys(): IterableIterator<number> {
      return nodes.keys();
    },
    values(): IterableIterator<T> {
      return nodes.values();
    },
  };
  for (const [key, value] of nodes.entries()) {
    list[key] = value;
  }

  return list as NodeListOf<T>;
}
