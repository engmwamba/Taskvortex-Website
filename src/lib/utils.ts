export function classNames(...items: Array<string | false | null | undefined>) { return items.filter(Boolean).join(" "); }
export function isValidEmail(email: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email); }
