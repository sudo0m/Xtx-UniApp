<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app';
import { getHomeBannerAPI, getHomeCategoryAPI, getHomeHotMutliAPI, getHomeGoodsGuessLikeAPI } from '@/services/home'
import type { BannerItem, CategoryItem, HotMutliItem } from '@/types/home'
import type { XtxGuessInstance } from '@/types/component'

import CustomeNavbar from './components/CustomeNavbar.vue';
import CategoryPanel from './components/CategoryPanel.vue';
import HotPanel from './components/HotPanel.vue';

import PageSkeleton from './components/PageSkeleton.vue';

const bannerList = ref<BannerItem[]>([])
const categoryList = ref<CategoryItem[]>([])
const hotMultiList = ref<HotMutliItem[]>([])

const getHomeBannerData = async () => {
	const res = await getHomeBannerAPI()
	bannerList.value = res.result
}
const getHomeCategoryData = async () => {
	const res = await getHomeCategoryAPI()
	categoryList.value = res.result
}
const getHomeHotMultiData = async () => {
	const res = await getHomeHotMutliAPI()
	hotMultiList.value = res.result

}

// 获取 guesslike 实例
const guessRef = ref<XtxGuessInstance>()
// 滚到底部
const onScrolltolower = () => {
	guessRef.value?.getMore()

}

const isTriggered = ref(false)

const onRefresherrefresh = async () => {
	isTriggered.value = true
	// 效率低，可以优化成并行请求
	// await getHomeBannerData()
	// await getHomeCategoryData()
	// await getHomeHotMultiData()
	// 重置 guesslike 数据
	guessRef.value?.resetData()
	await Promise.all([getHomeBannerData(), getHomeCategoryData(), getHomeHotMultiData()])
	guessRef.value?.getMore()
	isTriggered.value = false
}
const isLoading = ref(true)
onLoad(async () => {
	await Promise.all([getHomeBannerData(), getHomeCategoryData(), getHomeHotMultiData()])
	isLoading.value = false
})
</script>

<template>
	<!-- 自定义导航栏 -->
	<CustomeNavbar />
	<scroll-view @scrolltolower="onScrolltolower" refresher-enabled :refresher-triggered="isTriggered"
		@refresherrefresh="onRefresherrefresh" scroll-y class="scroll-view">
		<PageSkeleton v-if="isLoading" />
		<template v-else>
			<!-- 轮播图 -->
			<XtxSwiper :list="bannerList" />
			<!-- 分类 -->
			<CategoryPanel :list="categoryList" />
			<!-- 热门推荐 -->
			<HotPanel :list="hotMultiList" />
			<!-- 猜你喜欢 -->
			<XtxGuess ref="guessRef" />
		</template>
	</scroll-view>


</template>

<style lang="scss">
page {
	background-color: #f7f7f7;
	height: 100%;
	display: flex;
	flex-direction: column;

}

.scroll-view {
	flex: 1;
	min-height: 0;
}
</style>
