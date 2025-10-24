import request from '@/utils/request'

// 查询佣金列表
export function listCommissionDown(query) {
  return request({
    url: '/statistics/commissionStatsDown/list',
    method: 'get',
    params: query
  })
}
