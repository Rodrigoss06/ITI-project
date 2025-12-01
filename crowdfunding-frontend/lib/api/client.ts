// API Client with automatic token refresh

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3001"

export class ApiClient {
  private static accessToken: string | null = null
  private static refreshToken: string | null = null
  private static isRefreshing = false
  private static refreshPromise: Promise<string> | null = null

  static initialize() {
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("accessToken")
      this.refreshToken = localStorage.getItem("refreshToken")
    }
  }

  static setTokens(accessToken: string, refreshToken: string) {
    this.accessToken = accessToken
    this.refreshToken = refreshToken
    if (typeof window !== "undefined") {
      localStorage.setItem("accessToken", accessToken)
      localStorage.setItem("refreshToken", refreshToken)
    }
  }

  static clearTokens() {
    this.accessToken = null
    this.refreshToken = null
    if (typeof window !== "undefined") {
      localStorage.removeItem("accessToken")
      localStorage.removeItem("refreshToken")
    }
  }

  static getAccessToken() {
    return this.accessToken
  }

  private static async refreshAccessToken(): Promise<string> {
    if (!this.refreshToken) {
      throw new Error("No refresh token available")
    }

    if (this.isRefreshing && this.refreshPromise) {
      return this.refreshPromise
    }

    this.isRefreshing = true
    this.refreshPromise = (async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ refreshToken: this.refreshToken }),
        })

        if (!response.ok) {
          throw new Error("Failed to refresh token")
        }

        const data = await response.json()
        this.setTokens(data.accessToken, data.refreshToken)
        return data.accessToken
      } catch (error) {
        this.clearTokens()
        if (typeof window !== "undefined") {
          window.location.href = "/login"
        }
        throw error
      } finally {
        this.isRefreshing = false
        this.refreshPromise = null
      }
    })()

    return this.refreshPromise
  }

  static async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (this.accessToken) {
      headers["Authorization"] = `Bearer ${this.accessToken}`
    }

    let response = await fetch(url, { ...options, headers })

    // Handle token expiration
    if (response.status === 401 && this.refreshToken) {
      try {
        const newToken = await this.refreshAccessToken()
        headers["Authorization"] = `Bearer ${newToken}`
        response = await fetch(url, { ...options, headers })
      } catch (error) {
        throw new Error("Authentication failed")
      }
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: "An error occurred",
      }))
      throw error
    }

    return response.json()
  }

  static async uploadFile<T>(endpoint: string, file: File, additionalData?: Record<string, string>): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`
    const formData = new FormData()
    formData.append("file", file)

    if (additionalData) {
      Object.entries(additionalData).forEach(([key, value]) => {
        formData.append(key, value)
      })
    }

    const headers: HeadersInit = {}
    if (this.accessToken) {
      headers["Authorization"] = `Bearer ${this.accessToken}`
    }

    let response = await fetch(url, {
      method: "POST",
      headers,
      body: formData,
    })

    // Handle token expiration
    if (response.status === 401 && this.refreshToken) {
      try {
        const newToken = await this.refreshAccessToken()
        headers["Authorization"] = `Bearer ${newToken}`
        response = await fetch(url, {
          method: "POST",
          headers,
          body: formData,
        })
      } catch (error) {
        throw new Error("Authentication failed")
      }
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: "Upload failed",
      }))
      throw error
    }

    return response.json()
  }
}

// Initialize on client
if (typeof window !== "undefined") {
  ApiClient.initialize()
}
