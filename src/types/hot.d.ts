import { PageResult, GoodsItem } from "./global"


export type SubTypeItem = {
    id: string
    title: string
    goodsItems: PageResult<GoodsItem>
}

export type HotResult = {
    /** id信息 */
    id: string
    /** 活动图片 */
    bannerPicture: string
    /** 活动标题 */
    title: string
    /** 子类选项 */
    subTypes: SubTypeItem[]
}