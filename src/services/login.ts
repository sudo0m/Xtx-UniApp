import { http } from '@/utils/http'
import type { LoginResult } from '@/types/member'

/**
 * 小程序登录 企业版
 * @param { code, encryptedData, iv } 
 * code: code 通过 wx.login() 获取
 * encryptedData: 通过 getphonenumber 事件回调中获取
 * iv: 通过 getphonenumber 事件回调中获取
 * @returns 
 */
export const postLoginWxMinAPI = ({ code, encryptedData, iv }: { code: string, encryptedData: string, iv: string }) => {
    return http<LoginResult>({
        method: 'POST',
        url: '/login/wxMin',
        data: {
            code,
            encryptedData,
            iv
        }
    })
}


/**
 * 小程序登录-内测版
 * @param phoneNumber 
 * @returns 
 */
export const postLoginWxMinSimpleAPI = (phoneNumber: string) => {
    return http<LoginResult>({
        method: 'POST',
        url: '/login/wxMin/simple',
        data: {
            phoneNumber,
        }
    })
}