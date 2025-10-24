import request from '@/utils/request'

// 查询设计费列表
export function listDesignDown(query) {
  return request({
    url: '/statistics/designFeeStatsDown/list',
    method: 'get',
    params: query
  })
}
