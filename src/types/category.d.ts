import type { GoodsItem } from './global'

export type CategoryChildItem = {
    id: string
    name: string
    picutre: string
    parentId: null
    parentName: null
    goods: GoodsItem[]
    categories: null
    brands: null
    saleProperties: null
}
export type CategoryTopItem = {
    id: number
    name: string
    picutre: string
    imageBanners: string[]
    children: CategoryChildItem[]
}