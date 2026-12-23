/** Abre una pestaña con el mismo atajo numérico que usa el teclado. */
export const openTab = (key: string) => window.dispatchEvent(new KeyboardEvent("keydown", { key }));
