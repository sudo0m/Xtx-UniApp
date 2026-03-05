import { createPinia } from 'pinia'
// import { createPersistedState } from 'pinia-plugin-persistedstate'
import persist from 'pinia-plugin-persistedstate'

// 创建 pinia 实例
const pinia = createPinia()

// 使用持久化存储插件，配置使用 uni.getStorageSync
pinia.use(persist)
// pinia.use(createPersistedState({
//     storage: {
//         getItem: (key: string) => {
//             return uni.getStorageSync(key)
//         },
//         setItem: (key: string, value: string) => {
//             uni.setStorageSync(key, value)
//         },
//     },
// }))

// 默认导出，给 main.ts 使用
export default pinia

// 模块统一导出
export * from './modules/member'
