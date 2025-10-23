import request from '@/utils/request'

// 查询台账列表
export function listLedger(query) {
  return request({
    url: '/system/post/list',
    method: 'get',
    params: query
  })
}
