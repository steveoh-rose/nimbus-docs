/** Token categories shown on the All tokens page, in display order. Shared by server and client. */
export const TOKEN_CATEGORIES = ["Color", "Font family", "Font weight", "Font", "Spacing", "Shadow"] as const

export const categoryId = (c: string) => `tokens-${c.toLowerCase().replace(/\s+/g, "-")}`
