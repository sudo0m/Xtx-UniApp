// 添加拦截器
// 拼接 http
// 拦截 uploadfile

import { useMemberStore } from "@/stores"


const BaseURL = "https://pcapi-xiaotuxian-front.itheima.net"

const httpInterceptor = {
    invoke(options: UniApp.RequestOptions) {
        // 拼接 链接
        if (!options.url.startsWith("http")) {
            options.url = BaseURL + options.url

        }
        // 请求超时
        options.timeout = 10000

        // 添加小程序标识
        options.header = {
            ...options.header,
            'source-client': 'miniapp'
        }
        // token
        const memberStore = useMemberStore()
        const token = memberStore.profile?.token
        if (token) {
            options.header.Authorization = token
        }
    }
}
uni.addInterceptor('request', httpInterceptor)
uni.addInterceptor('uploadFile', httpInterceptor)


/*
    封装请求函数
	
*/

interface Data<T> {
    code: string,
    result: T,
    msg: string,
}

export const http = <T>(options: UniApp.RequestOptions) => {
    return new Promise<Data<T>>((resolve, reject) => {
        uni.request({
            ...options,
            success(res) {
                if (res.statusCode >= 200 && res.statusCode <= 300) {
                    resolve(res.data as Data<T>)

                } else if (res.statusCode == 401) {
                    // 401 错误 -》 清理用户信息，跳转登陆页面
                    const memberStore = useMemberStore();
                    memberStore.clearProfile()
                    uni.navigateTo({
                        url: '/pages/login/login'
                    })
                    uni.showToast({
                        icon: "error",
                        title: (res.data as Data<T>).msg || "请求错误"
                    })
                    reject(res)
                } else {
                    uni.showToast({
                        icon: "error",
                        title: (res.data).error || "请求错误"
                    })
                    reject(res)
                }
            },
            fail(err) {
                uni.showToast({
                    icon: 'error',
                    title: `${err.errMsg}`
                })
                reject(err)
            }
        })
    })
}