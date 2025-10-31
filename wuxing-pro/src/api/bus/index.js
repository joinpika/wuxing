
import request from '@/utils/request'
// 单文件上传
export function upload(data) {
    return request({
        url: '/file/uploads',
        method: 'post',
        data: data
    })
}

// 多文件上传
export function uploadMultiple(data) {
    return request({
        url: '/file/uploads',
        method: 'post',
        data: data
    })
}

// 查询所有钢厂
export function listSteelMillAll() {
    return request({
        url: '/bus/steelMill/all',
        method: 'get'
    })
}
