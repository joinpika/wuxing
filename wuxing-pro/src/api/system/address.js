import request from '@/utils/request'

// 解析地址
export function parseAddress(address) {
  return request({
    url: '/system/address/parse',
    method: 'get',
    params: { address }
  })
}
