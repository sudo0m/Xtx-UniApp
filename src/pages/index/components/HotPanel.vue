<script setup lang="ts">
import type { HotMutliItem } from '@/types/home'

defineProps<{
    list: HotMutliItem[]
}>()
</script>

<template>
    <!-- 推荐专区 -->
    <view class="panel hot">
        <view class="item" v-for="item in list" :key="item.id">
            <view class="title">
                <text class="title-text">{{ item.title }}</text>
                <text class="title-desc">{{ item.alt }}</text>
            </view>
            <navigator hover-class="none" :url="`/pages/hot/hot?type=${item.type}`" class="cards">
                <image class="image" v-for="(value, index) in item.pictures" :key="index" mode="aspectFit" :src="value">
                </image>
            </navigator>
        </view>
    </view>
</template>

<style lang="scss">
@import url('./styles/HotPanel.scss');
</style>