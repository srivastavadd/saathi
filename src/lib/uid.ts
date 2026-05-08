/** Short, sortable, locally-unique id. Not for cryptographic uses. */
export function uid(prefix = "id"): string {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${t}${r}`;
}
