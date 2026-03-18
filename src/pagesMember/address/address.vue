<script setup lang="ts">
import { getMemberAddressAPI, deleteMemberAddressByIdAPI } from '@/services/address'
import type { AddressItem } from '@/types/address'
import { onShow } from '@dcloudio/uni-app'
import { ref } from 'vue'

// 获取收货地址列表数据
const addressList = ref<AddressItem[]>([])
const getMemberAddressData = async () => {
    const res = await getMemberAddressAPI()
    addressList.value = res.result
}

const onDeleteAddress = async (id: string) => {
    // 二次确认
    uni.showModal({
        content: '删除地址?',
        success: async (res) => {
            if (res.confirm) {
                // 根据id删除收货地址
                await deleteMemberAddressByIdAPI(id)
                // 重新获取收货地址列表
                getMemberAddressData()
            }
        },
    })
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
            <view v-if="addressList.length" class="address">
                <uni-swipe-action class="address-list">
                    <!-- 收获地址项 -->
                    <uni-swipe-action-item class="item" v-for="item in addressList" :key="item.id">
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
                        <!-- 右侧插槽 -->
                        <template #right>
                            <button @tap="onDeleteAddress(item.id)" class="delete-button">删除</button>
                        </template>
                    </uni-swipe-action-item>
                </uni-swipe-action>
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