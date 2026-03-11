<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app';
import CustomeNavbar from '@/components/CustomeNavbar.vue'
import { getHomeBannerAPI, getHomeCategoryAPI } from '@/services/home'
import type { BannerItem, CategoryItem } from '@/types/home'

import CategoryPanel from '@/components/CategoryPanel.vue';

const bannerList = ref<BannerItem[]>([])
const categoryList = ref<CategoryItem[]>([])

const getHomeBannerData = async () => {
	const res = await getHomeBannerAPI()
	bannerList.value = res.result
}
const getHomeCategoryData = async () => {
	const res = await getHomeCategoryAPI()

	categoryList.value = res.result
	console.log(categoryList.value);
}

onLoad(() => {
	getHomeBannerData()
	getHomeCategoryData()
})
</script>

<template>
	<CustomeNavbar />
	<XtxSwiper :list="bannerList" />
	<CategoryPanel :list="categoryList" />
</template>

<style lang="scss">
page {
	background-color: #f7f7f7;
}
</style>
