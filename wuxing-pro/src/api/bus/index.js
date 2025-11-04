
import request from '@/utils/request'
// 单文件上传
export function uploadSingle(data) {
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

// 查询所有本方公司
export function listOurCompanyAll() {
    return request({
        url: '/system/dept/company',
        method: 'get'
    })
}

// 查询所有项目
export function listProjectAll() {
    return request({
        url: '/bus/projectLibrary/all',
        method: 'get'
    })
}

// 查询所有客户
export function listCustomerAll() {
    return request({
        url: '/bus/customer/all',
        method: 'get'
    })
}