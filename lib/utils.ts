import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format currency in Ghanaian Cedis
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-GH', {
    style: 'currency',
    currency: 'GHS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount)
}

// Format date
export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('en-GH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(dateString))
}

// Format date with time
export function formatDateTime(dateString: string): string {
  return new Intl.DateTimeFormat('en-GH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(dateString))
}

// Calculate paint coverage
export function calculateLitresNeeded(
  roomArea: number,
  coveragePerLitre: number,
  coats: number
): number {
  return Math.ceil((roomArea / coveragePerLitre) * coats)
}

// Get recommended volume based on litres needed
export function getRecommendedVolume(
  litresNeeded: number,
  availableVolumes: number[]
): number {
  const sorted = [...availableVolumes].sort((a, b) => a - b)
  for (const vol of sorted) {
    if (vol >= litresNeeded) return vol
  }
  return sorted[sorted.length - 1]
}

// Generate order ID
export function generateOrderId(): string {
  const year = new Date().getFullYear()
  const num = Math.floor(Math.random() * 9999).toString().padStart(4, '0')
  return `KP-${year}-${num}`
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

// Slugify text
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
}
