// API Response Types based on backend specification

export interface User {
  id: number
  email: string
  name: string
  role: "USER" | "ADMIN" | "CREATOR"
  profileImageUrl?: string
  createdAt: string
}

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

export interface Project {
  id: number
  title: string
  description: string
  goalAmount: number
  raisedAmount: number
  roi: number
  location: string
  status: "draft" | "funding" | "funded" | "completed" | "cancelled"
  createdAt: string
  updatedAt?: string
  userId?: number
  user?: User
}

export interface ProjectMedia {
  id: number
  projectId: number
  url: string
  type: "image" | "video"
  createdAt: string
}

export interface Investment {
  id: number
  userId: number
  projectId: number
  amount: number
  createdAt: string
  user?: User
  project?: Project
  payment?: Payment
}

export interface Payment {
  id: number
  investmentId: number
  amount: number
  status: "pending" | "confirmed" | "failed"
  externalRef?: string
  createdAt: string
  investment?: Investment
}

export interface KycDocument {
  _id: string
  userId: number
  type: "dni_front" | "dni_back" | "selfie" | "proof_address"
  fileKey: string
  fileUrl: string
  status: "pending" | "approved" | "rejected"
  rejectionReason?: string
  createdAt: string
  reviewedAt?: string
}

export interface KycStatus {
  overallStatus: "pending" | "approved" | "rejected" | "incomplete"
  documents: KycDocument[]
}

export interface AdminOverview {
  usersCount: number
  projectsCount: number
  investmentsCount: number
  paymentsCount: number
  projectsByStatus: Array<{ status: string; _count: { _all: number } }>
  paymentsByStatus: Array<{ status: string; _count: { _all: number } }>
}

// Form Data Types
export interface RegisterData {
  name: string
  email: string
  password: string
}

export interface LoginData {
  email: string
  password: string
}

export interface CreateProjectData {
  title: string
  description: string
  goalAmount: number
  roi: number
  location: string
  status?: Project["status"]
}

export interface UpdateProjectData extends Partial<CreateProjectData> {}

export interface CreateInvestmentData {
  projectId: number
  amount: number
}

export interface CreatePaymentData {
  investmentId: number
  amount: number
}

export interface VerifyPaymentData {
  investmentId: number
  externalRef: string
  status: "confirmed" | "failed"
}

// UI State Types
export interface UserProfileData {
  name?: string
  profileImageUrl?: string
}

// API Error Response
export interface ApiError {
  message: string
  statusCode?: number
  error?: string
}

// Investment Pool types for collaborative investing
export interface Pool {
  id: string
  name: string
  description: string
  targetAmount: number
  collectedAmount: number
  minContribution: number
  maxMembers: number
  creatorId: number
  creator?: User
  status: "OPEN" | "ACTIVE" | "CLOSED"
  projectId?: number
  project?: Project
  members?: PoolMember[]
  createdAt: string
  updatedAt: string
}

export interface PoolMember {
  id: string
  poolId: string
  userId: number
  user?: User
  contribution: number
  joinedAt: string
}

export interface CreatePoolData {
  name: string
  description: string
  targetAmount: number
  minContribution: number
  maxMembers: number
}

export interface JoinPoolData {
  contribution: number
}

export type KYCStatus = "PENDING" | "APPROVED" | "REJECTED" | "INCOMPLETE"

export interface KYCRequest {
  id: string
  userId: number
  user: User
  status: KYCStatus
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: number
  rejectionReason?: string
  documents?: KycDocument[]
}

export interface AdminStats {
  totalUsers: number
  totalProjects: number
  totalInvestments: number
  totalFunding: number
  activeProjects: number
  pendingKYC: number
}

export interface Activity {
  id: string
  type: "INVESTMENT" | "PROJECT_FUNDED" | "POOL_JOINED" | "KYC_APPROVED"
  title: string
  description: string
  timestamp: string
  userId: number
  relatedId?: number
}

export interface Notification {
  id: string
  userId: number
  type: "INFO" | "SUCCESS" | "WARNING" | "ERROR"
  title: string
  message: string
  read: boolean
  createdAt: string
}
