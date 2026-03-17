import request from '@/utils/request'

// 查询销售订单明细列表（）
export function listSalesOrderItem(query) {
  return request({
    url: '/bus/salesOrderItem/list',
    method: 'get',
    params: query
  })
}

// 查询销售订单明细详细
export function getSalesOrderItem(id) {
  return request({
    url: '/bus/salesOrderItem/' + id,
    method: 'get'
  })
}

// 新增销售订单明细
export function addSalesOrderItem(data) {
  return request({
    url: '/bus/salesOrderItem',
    method: 'post',
    data: data
  })
}

// 修改销售订单明细
export function updateSalesOrderItem(data) {
  return request({
    url: '/bus/salesOrderItem',
    method: 'put',
    data: data
  })
}

// 修改销售订单明细
export function updateSalesOrderBatch(data) {
  return request({
    url: '/bus/salesOrderItem/batch',
    method: 'put',
    data: data
  })
}

// 批量修改销售订单明细--orderStatus==0 为修改草稿，1==确认下单
export function updateBatchUpdate(data,orderStatus) {
  return request({
    url: '/bus/salesOrderItem/batchUpdate/' + orderStatus,
    method: 'put',
    data: data
  })
}

// 删除销售订单明细
export function delSalesOrderItem(orderStatus,id) {
  return request({
    url: '/bus/salesOrderItem/' + orderStatus + '/' + id,
    method: 'delete'
  })
}

// 审核页面查询订单明细  加价信息
export function listSalesOrderPrice(query) {
  return request({
    url: '/bus/salesOrderItem/list/price',
    method: 'get',
    params: query
  })
}

// 查询销售订单其他费用明细
export function listSalesOrderItemOther(query) {
  return request({
    url: '/bus/salesOrderItem/otherList',
    method: 'get',
    params: query
  })
}

// 新增销售订单其他费用明细
export function addSalesOrderItemOther(data) {
  return request({
    url: '/bus/salesOrderItem/otherItem',
    method: 'post',
    data: data
  })
}

// 删除销售订单其他费用明细
export function delSalesOrderItemOther(ids) {
  return request({
    url: '/bus/salesOrderItem/other/' + ids,
    method: 'delete'
  })
}

// 查询可借调的明细
export function queryBorrowableSalesOrderItem(query) {
  return request({
    url: '/bus/salesOrderItem/borrow/query?borrowItemIds=' + query,
    method: 'get' 
  })
}
