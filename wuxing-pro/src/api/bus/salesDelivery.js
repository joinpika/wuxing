import request from '@/utils/request'

// 查询销售发货主列表
export function listSalesDelivery(query) {
  return request({
    url: '/bus/salesDelivery/list',
    method: 'get',
    params: query
  })
}

// 查询销售发货主详细
export function getSalesDelivery(id) {
  return request({
    url: '/bus/salesDelivery/' + id,
    method: 'get'
  })
}

// 新增销售发货主
export function addSalesDelivery(data) {
  return request({
    url: '/bus/salesDelivery',
    method: 'post',
    data: data
  })
}

// 修改销售发货主
export function updateSalesDelivery(data) {
  return request({
    url: '/bus/salesDelivery',
    method: 'put',
    data: data
  })
}

// 删除销售发货主
export function delSalesDelivery(id) {
  return request({
    url: '/bus/salesDelivery/' + id,
    method: 'delete'
  })
}

// 
export function listSalesDetails(query) {
  return request({
    url: '/bus/salesOrderItem/unDelivery',
    method: 'get',
    params: query
  })
}
