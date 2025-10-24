import request from '@/utils/request'

// 查询台账列表
export function listOtherDetailsDown(query) {
  return request({
    url: '/statistics/otherExpenseDetailsDown/list',
    method: 'get',
    params: query
  })
}
