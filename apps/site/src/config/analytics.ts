export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() ?? ''

export const analyticsEnabled = GA_ID.length > 0
