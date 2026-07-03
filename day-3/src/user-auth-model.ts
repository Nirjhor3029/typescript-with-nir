// Authentication Types

type UserRole = "admin" | "user" | "moderator"
type UserStatus = "active" | "inactive" | "banned"

// Login
interface LoginRequest {
  email: string
  password: string
}

// Register
interface RegisterRequest {
  name: string
  email: string
  password: string
  confirmPassword: string
}

// User Profile
interface UserProfile {
  id: number
  name: string
  email: string
  role: UserRole
  status: UserStatus
  createdAt: Date
  updatedAt?: Date
}

// Auth Response
interface AuthResponse {
  success: boolean
  message: string
  data?: {
    user: UserProfile
    token: string
    refreshToken?: string
  }
  errors?: string[]
}

// Generic API Response
interface ApiResponse<T> {
  success: boolean
  data: T
  message: string
}

// Auth Service Simulation
class AuthService {
  private users: UserProfile[] = []

  register(req: RegisterRequest): AuthResponse {
    if (req.password !== req.confirmPassword) {
      return { success: false, message: "Passwords do not match", errors: ["password_mismatch"] }
    }

    const user: UserProfile = {
      id: this.users.length + 1,
      name: req.name,
      email: req.email,
      role: "user",
      status: "active",
      createdAt: new Date()
    }

    this.users.push(user)
    return {
      success: true,
      message: "Registration successful",
      data: { user, token: "jwt-token-here", refreshToken: "refresh-token-here" }
    }
  }

  login(req: LoginRequest): AuthResponse {
    const user = this.users.find(u => u.email === req.email)
    if (!user) {
      return { success: false, message: "User not found", errors: ["invalid_credentials"] }
    }

    return {
      success: true,
      message: "Login successful",
      data: { user, token: "jwt-token-here" }
    }
  }

  getProfile(id: number): ApiResponse<UserProfile | null> {
    const user = this.users.find(u => u.id === id)
    return {
      success: !!user,
      data: user || null,
      message: user ? "User found" : "User not found"
    }
  }
}

// Usage
const auth = new AuthService()

const regRes = auth.register({
  name: "Rahim",
  email: "rahim@email.com",
  password: "pass123",
  confirmPassword: "pass123"
})
console.log("Register:", regRes)

const loginRes = auth.login({ email: "rahim@email.com", password: "pass123" })
console.log("Login:", loginRes)

const profileRes = auth.getProfile(1)
console.log("Profile:", profileRes)
