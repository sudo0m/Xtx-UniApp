<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getHomeGoodsGuessLikeAPI } from '@/services/home'
import type { GuessItem } from '@/types/home'
import type { PageParams } from '@/types/global'


const finish = ref(false)

const params: Required<PageParams> = {
    page: 1,
    pageSize: 10
}

const goodsGuessLikeList = ref<GuessItem[]>([])

const getHomeGoodsGuessData = async () => {

    // 如果已经加载完成，则不再请求
    if (finish.value) {

        return uni.showToast({
            title: '没有更多了',
            icon: 'none'
        })
    }

    const res = await getHomeGoodsGuessLikeAPI(params)
    goodsGuessLikeList.value.push(...res.result.items)

    if (params.page < res.result.pages) {
        // 页码加1
        params.page++
    } else {
        // 没有更多了
        finish.value = true
    }

}

const resetData = () => {
    params.page = 1
    finish.value = false
    goodsGuessLikeList

}

// 暴露接口给父组件
defineExpose({
    resetData,
    getMore: getHomeGoodsGuessData
})

onMounted(() => {
    getHomeGoodsGuessData()
})
</script>

<template>
    <!-- 猜你喜欢 -->
    <view class="caption">
        <text class="text">猜你喜欢</text>
    </view>
    <view class="guess">
        <navigator class="guess-item" v-for="item in goodsGuessLikeList" :key="item.id"
            :url="`/pages/goods/goods?id=${item.id}`">
            <image class="image" mode="aspectFill" :src="item.picture"></image>
            <view class="name">{{ item.name }}</view>
            <view class="price">
                <text class="small">¥</text>
                <text>{{ item.price }}</text>
            </view>
        </navigator>
    </view>
    <view class="loading-text"> {{ finish ? '没有更多了' : '正在加载...' }} </view>
</template>

<style lang="scss">
@use '@/components/styles/XtxGuess.scss' as *;
</style>