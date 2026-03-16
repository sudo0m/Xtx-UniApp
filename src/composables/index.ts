import { ref } from 'vue'
import type { XtxGuessInstance } from '@/components/guesslike'

export const useGuessList = () => {
    // 获取 guesslike 实例
    const guessRef = ref<XtxGuessInstance>()
    // 滚到底部
    const onScrolltolower = () => {
        guessRef.value?.getMore()

    }

    return {
        guessRef,
        onScrolltolower
    }
}