export function capitalise(str: string) {
  return str.split(" ").reduce((acc, word) => {
    return acc + word.charAt(0).toUpperCase() + word.slice(1) + " ";
  }, "");
}
