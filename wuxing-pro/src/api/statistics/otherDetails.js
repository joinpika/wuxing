import request from '@/utils/request'

// 查询台账列表
export function listOtherDetails(query) {
  return request({
    url: '/statistics/otherExpenseDetails/list',
    method: 'get',
    params: query
  })
}
