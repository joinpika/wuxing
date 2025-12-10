import request from '@/utils/request'

// 查询BusSalesmanTrackingMonthly列表
export function listBusSalesmanTrackingMonthly(query) {
  return request({
    url: '/bus/BusSalesmanTrackingMonthly/list',
    method: 'get',
    params: query
  })
}

// 查询BusSalesmanTrackingMonthly详细
export function getBusSalesmanTrackingMonthly(id) {
  return request({
    url: '/bus/BusSalesmanTrackingMonthly/' + id,
    method: 'get'
  })
}

// 新增BusSalesmanTrackingMonthly
export function addBusSalesmanTrackingMonthly(data) {
  return request({
    url: '/bus/BusSalesmanTrackingMonthly',
    method: 'post',
    data: data
  })
}

// 修改BusSalesmanTrackingMonthly
export function updateBusSalesmanTrackingMonthly(data) {
  return request({
    url: '/bus/BusSalesmanTrackingMonthly',
    method: 'put',
    data: data
  })
}

// 删除BusSalesmanTrackingMonthly
export function delBusSalesmanTrackingMonthly(id) {
  return request({
    url: '/bus/BusSalesmanTrackingMonthly/' + id,
    method: 'delete'
  })
}
