import request from '@/utils/request'

// 解析地址
export function parseAddress(address) {
  return request({
    url: '/system/address/parse',
    method: 'get',
    params: { address }
  })
}

// 解析姓名和电话
export function parseNamePhone(text) {
  return request({
    url: '/system/address/parseNamePhone',
    method: 'get',
    params: { text }
  })
}
