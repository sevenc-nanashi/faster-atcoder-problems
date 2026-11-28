import { createNodeList } from "./nodeList";

const originalQuery = document.querySelectorAll.bind(document);

const emptyNodeList = createNodeList([]);
const fastPath = new Map<string, Element>();

document.querySelectorAll = (
  ...args: Parameters<typeof document.querySelectorAll>
): ReturnType<typeof document.querySelectorAll> => {
  if (args.length === 1 && args[0].startsWith("DifficultyCircle-")) {
    return emptyNodeList;
  }
  if (args.length === 1 && args[0].startsWith("#DifficultyCircle-")) {
    const id = args[0].slice(1);
    const elem = fastPath.get(id);
    if (elem?.isConnected) {
      return createNodeList([elem]);
    }
    const elements = [
      ...document.getElementsByClassName("difficulty-circle"),
      ...document.getElementsByClassName("difficulty-unavailable-circle"),
    ].flat();
    let foundElem: Element | null = null;
    for (const elem of elements) {
      const elemId = elem.id;
      if (elemId) {
        fastPath.set(elemId, elem);
        if (elemId === id) {
          foundElem = elem;
        }
      }
    }
    if (foundElem) {
      return createNodeList([foundElem]);
    }
  }
  return originalQuery(...args);
};
