export function calculateFundingPercentage(raised: number, goal: number): number {
  if (goal === 0) return 0
  return Math.min((raised / goal) * 100, 100)
}

export function calculateROI(returnAmount: number, investmentAmount: number): number {
  if (investmentAmount === 0) return 0
  return ((returnAmount - investmentAmount) / investmentAmount) * 100
}

export function calculateDaysRemaining(endDate: string | Date): number {
  const end = new Date(endDate)
  const now = new Date()
  const diffInMs = end.getTime() - now.getTime()
  const diffInDays = Math.ceil(diffInMs / (1000 * 60 * 60 * 24))
  return Math.max(0, diffInDays)
}

export function calculateExpectedReturn(investmentAmount: number, roiPercentage: number): number {
  return investmentAmount * (1 + roiPercentage / 100)
}
