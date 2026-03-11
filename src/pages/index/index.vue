<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app';
import CustomeNavbar from '@/components/CustomeNavbar.vue'
import { getHomeBannerAPI, getHomeCategoryAPI, getHomeHotMutliAPI } from '@/services/home'
import type { BannerItem, CategoryItem, HotMutliItem } from '@/types/home'

import CategoryPanel from '@/components/CategoryPanel.vue';
import HotPanel from '@/components/HotPanel.vue';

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

onLoad(() => {
	getHomeBannerData()
	getHomeCategoryData()
	getHomeHotMultiData()

})
</script>

<template>
	<CustomeNavbar />
	<XtxSwiper :list="bannerList" />
	<CategoryPanel :list="categoryList" />
	<HotPanel :list="hotMultiList" />
</template>

<style lang="scss">
page {
	background-color: #f7f7f7;
}
</style>
