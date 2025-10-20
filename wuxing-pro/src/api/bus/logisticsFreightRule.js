import request from '@/utils/request'

// 查询物流运费规则列表
export function listLogisticsFreightRule(query) {
  return request({
    url: '/bus/logisticsFreightRule/list',
    method: 'get',
    params: query
  })
}

// 查询物流运费规则详细
export function getLogisticsFreightRule(id) {
  return request({
    url: '/bus/logisticsFreightRule/' + id,
    method: 'get'
  })
}

// 新增物流运费规则
export function addLogisticsFreightRule(data) {
  return request({
    url: '/bus/logisticsFreightRule',
    method: 'post',
    data: data
  })
}

// 修改物流运费规则
export function updateLogisticsFreightRule(data) {
  return request({
    url: '/bus/logisticsFreightRule',
    method: 'put',
    data: data
  })
}

// 删除物流运费规则
export function delLogisticsFreightRule(id) {
  return request({
    url: '/bus/logisticsFreightRule/' + id,
    method: 'delete'
  })
}
