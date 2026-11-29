/**
 * @param {string} string
 * @returns {string}
 */
export default function decode(string) {
  const area = document.createElement('textarea');
  area.innerHTML = string;
  return area.value;
}
