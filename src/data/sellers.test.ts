import { describe, expect, it } from 'vitest'

import { LISTINGS } from './listings'
import { findSeller, formatShippingLeadTime, SELLERS } from './sellers'

describe('sellers', () => {
  it('すべての出品に出品者情報がある', () => {
    for (const listing of LISTINGS) {
      expect(findSeller(listing.sellerName)).toBeDefined()
    }
  })

  it('評価は 0〜5 に収まり、評価件数は取引件数を超えない', () => {
    for (const seller of SELLERS) {
      expect(seller.rating).toBeGreaterThanOrEqual(0)
      expect(seller.rating).toBeLessThanOrEqual(5)
      expect(seller.reviewCount).toBeLessThanOrEqual(seller.completedSales)
    }
  })

  it('存在しない出品者は undefined を返す', () => {
    expect(findSeller('nobody')).toBeUndefined()
  })

  it('発送までの日数を表記にする', () => {
    expect(formatShippingLeadTime(1)).toBe('1日以内に発送')
    expect(formatShippingLeadTime(2)).toBe('1〜2日で発送')
    expect(formatShippingLeadTime(3)).toBe('1〜3日で発送')
  })
})
