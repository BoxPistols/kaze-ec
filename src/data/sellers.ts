/**
 * 出品者の信頼情報。
 *
 * C2C では「誰から買うか」が購入判断の中心になるため、評価・取引件数・
 * 発送までの日数を商品詳細の上部（価格の直下）に出す。モックなので固定値
 */
export interface Seller {
  name: string
  /** 5 点満点の平均評価 */
  rating: number
  /** 評価の件数 */
  reviewCount: number
  /** 取引完了の件数 */
  completedSales: number
  /** 本人確認が済んでいるか */
  isVerified: boolean
  /** 支払い確認から発送までの日数の上限 */
  shipsWithinDays: number
  /** 発送元の都道府県 */
  shipsFrom: string
}

export const SELLERS: Seller[] = [
  {
    name: 'kaze_seller_01',
    rating: 4.9,
    reviewCount: 128,
    completedSales: 142,
    isVerified: true,
    shipsWithinDays: 2,
    shipsFrom: '東京都',
  },
  {
    name: 'nordic_home',
    rating: 4.7,
    reviewCount: 46,
    completedSales: 51,
    isVerified: true,
    shipsWithinDays: 3,
    shipsFrom: '神奈川県',
  },
  {
    name: 'book_shelf_22',
    rating: 4.8,
    reviewCount: 312,
    completedSales: 340,
    isVerified: true,
    shipsWithinDays: 1,
    shipsFrom: '大阪府',
  },
  {
    name: 'trail_kit',
    rating: 4.5,
    reviewCount: 9,
    completedSales: 11,
    isVerified: false,
    shipsWithinDays: 4,
    shipsFrom: '長野県',
  },
]

export const findSeller = (name: string): Seller | undefined =>
  SELLERS.find((seller) => seller.name === name)

/** 「1〜2日で発送」のような表記。1 日のときは範囲にしない */
export const formatShippingLeadTime = (shipsWithinDays: number): string =>
  shipsWithinDays <= 1 ? '1日以内に発送' : `1〜${shipsWithinDays}日で発送`
