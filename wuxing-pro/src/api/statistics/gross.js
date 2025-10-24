import request from '@/utils/request'

// 查询设计费列表
export function listGross(query) {
  return request({
    url: '/statistics/projectGrossProfit/list',
    method: 'get',
    params: query
  })
}
