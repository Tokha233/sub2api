import { sanitizeUrl } from '@/utils/url'

export type LogoVariant = 'mark' | 'wordmark'

export function siteDisplayName(value: string | null | undefined): string {
  const name = typeof value === 'string' ? value.trim() : ''
  return !name || name.toLowerCase() === 'sub2api' ? 'omnixai' : name
}

export function defaultLogo(variant: LogoVariant): string {
  return variant === 'wordmark' ? '/logo.png' : '/logo-mark.png'
}

export function logoSource(value: string, variant: LogoVariant): string {
  const input = typeof value === 'string' ? value : ''
  const path = input.trim().split(/[?#]/, 1)[0]
  if (!path || ['/logo.svg', '/logo.png', '/logo-mark.png'].includes(path)) {
    return defaultLogo(variant)
  }
  return sanitizeUrl(input, { allowRelative: true, allowDataUrl: true }) || defaultLogo(variant)
}
