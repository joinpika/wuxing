import request from '@/utils/request'

// 查询销售订单主列表
export function listSalesOrder(query) {
  return request({
    url: '/bus/salesOrder/list',
    method: 'get',
    params: query
  })
}

// 查询销售订单主详细
export function getSalesOrder(id) {
  return request({
    url: '/bus/salesOrder/' + id,
    method: 'get'
  })
}

// 新增销售订单主
export function addSalesOrder(data) {
  return request({
    url: '/bus/salesOrder',
    method: 'post',
    data: data
  })
}

// 修改销售订单主
export function updateSalesOrder(data) {
  return request({
    url: '/bus/salesOrder',
    method: 'put',
    data: data
  })
}

// 修改订单项目接口
export function updateSalesOrderProject(data) {
  return request({
    url: '/bus/salesOrder/project',
    method: 'put',
    data: data
  })
}

// 删除销售订单主
export function delSalesOrder(id) {
  return request({
    url: '/bus/salesOrder/' + id,
    method: 'delete'
  })
}

// 查询销售订单财务统计
export function finance(query) {
  return request({
    url: '/bus/salesOrder/finance',
    method: 'get',
    params: query
  })
}

// 查询各个状态下订单数量
export function countStatus(query) {
  return request({
    url: '/bus/salesOrder/count/status',
    method: 'get',
    params: query
  })
}

// 借调确认
export function borrowSalesOrder(id, data) {
  return request({
    url: '/bus/salesOrder/borrow/' + id,
    method: 'post',
    data: data
  })
}

// 发起借调申请
export function applyBorrow(orderId, orderItemIdList) {
  return request({
    url: `/bus/salesOrder/borrow/apply/${orderId}`,
    method: 'post',
    data: orderItemIdList
  })
}

// 查询需借调订单
export function queryNeedBorrowOrder(data) {
  return request({
    url: '/bus/salesOrderItem/batchQuery',
    method: 'post',
    data
  })
}

export function listSalesOrderProjectList(query) {
  return request({
    url: '/bus/salesOrder/project/list',
    method: 'get',
    params: query
  })
}
