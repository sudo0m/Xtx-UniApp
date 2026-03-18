<script setup lang="ts">
import { getMemberAddressAPI } from '@/services/address'
import type { AddressItem } from '@/types/address'
import { onShow } from '@dcloudio/uni-app'
import { ref } from 'vue'

// 获取收货地址列表数据
const addressList = ref<AddressItem[]>([])
const getMemberAddressData = async () => {
    const res = await getMemberAddressAPI()
    addressList.value = res.result
}

// 初始化调用(页面显示)
onShow(() => {
    getMemberAddressData()
})
</script>

<template>
    <view class="viewport">
        <!-- 地址列表 -->
        <scroll-view class="scroll-view" scroll-y>
            <view v-if="true" class="address">
                <view class="address-list">
                    <!-- 收获地址项 -->
                    <view class="item" v-for="item in addressList" :key="item.id">
                        <view class="item-content">
                            <view class="user">
                                {{ item.receiver }}
                                <text class="contact">{{ item.contact }}</text>
                                <text v-if="item.isDefault" class="badge">默认</text>
                            </view>
                            <view class="locate">{{ item.fullLocation }} {{ item.address }}</view>
                            <navigator class="edit" hover-class="none"
                                :url="`/pagesMember/address-form/address-form?id=${item.id}`">
                                修改
                            </navigator>
                        </view>
                    </view>
                </view>
            </view>
            <view v-else class="blank">暂无收货地址</view>
        </scroll-view>
        <!-- 添加按钮 -->
        <view class="add-btn">
            <navigator hover-class="none" url="/pagesMember/address-form/address-form">
                新建地址
            </navigator>
        </view>
    </view>
</template>