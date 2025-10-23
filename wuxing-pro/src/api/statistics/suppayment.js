import request from '@/utils/request'

// 查询供应商付款统计列表
export function listSupplier(query) {
  return request({
    url: '/system/post/list',
    method: 'get',
    params: query
  })
}
