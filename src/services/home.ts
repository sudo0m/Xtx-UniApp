import type { BannerItem, CategoryItem, GuessItem, HotMutliItem } from '@/types/home'
import type { PageResult } from '@/types/global'
import { http } from '@/utils/http'

/**
 * 首页-广告区域-小程序
 * @param distributionSite 广告区域展示位置 1 为首页（默认值）2 为商品分类页
 */
export const getHomeBannerAPI = (distributionSite = 1) => {
	return http<BannerItem[]>({
		method: "GET",
		url: '/home/banner',
		data: {
			distributionSite,
		}
	})
}
//首页-前台分类-小程序
export const getHomeCategoryAPI = () => {
	return http<CategoryItem[]>({
		method: "GET",
		url: '/home/category/mutli',
	})
}

// 首页-热门推荐-小程序
export const getHomeHotMutliAPI = () => {
	return http<HotMutliItem[]>({
		method: "GET",
		url: '/home/hot/mutli',
	})
}


/**
 * 猜你喜欢-小程序
 * @param page 页码默认值1
 * @param pageSize 页大小默认是10
 */
export const getHomeGoodsGuessLikeAPI = (page = 1, pageSize = 10) => {
	return http<PageResult<GuessItem>>({
		method: "GET",
		url: '/home/goods/guessLike',
		data: {
			page,
			pageSize,
		}
	})
}