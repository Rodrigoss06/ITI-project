// Client-side storage utilities for tokens and user preferences

const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USER_PREFERENCES: "userPreferences",
  SEARCH_HISTORY: "searchHistory",
} as const

export const storage = {
  // Token management
  setAccessToken(token: string) {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token)
    }
  },

  getAccessToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
    }
    return null
  },

  setRefreshToken(token: string) {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token)
    }
  },

  getRefreshToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)
    }
    return null
  },

  clearTokens() {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN)
    }
  },

  // Search history
  getSearchHistory(): string[] {
    if (typeof window !== "undefined") {
      const history = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY)
      return history ? JSON.parse(history) : []
    }
    return []
  },

  addToSearchHistory(query: string) {
    if (typeof window !== "undefined") {
      const history = this.getSearchHistory()
      const updated = [query, ...history.filter((q) => q !== query)].slice(0, 10)
      localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(updated))
    }
  },

  clearSearchHistory() {
    if (typeof window !== "undefined") {
      localStorage.removeItem(STORAGE_KEYS.SEARCH_HISTORY)
    }
  },

  // User preferences
  setUserPreferences(preferences: Record<string, any>) {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(preferences))
    }
  },

  getUserPreferences(): Record<string, any> | null {
    if (typeof window !== "undefined") {
      const prefs = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES)
      return prefs ? JSON.parse(prefs) : null
    }
    return null
  },
}
