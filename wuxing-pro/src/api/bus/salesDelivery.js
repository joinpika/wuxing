import request from '@/utils/request'

// 查询销售发货主列表
export function listSalesDelivery(query) {
  return request({
    url: '/bus/salesDelivery/list',
    method: 'get',
    params: query
  })
}

export function listSalesDeliveryTwo(id) {
  return request({
    url: '/bus/salesDelivery/list/' + id,
    method: 'get'
  })
}

// 查询订单发货明细
export function listSalesDeliveryDetail(salesOrderId) {
  return request({
    url: '/bus/salesDeliveryDetail/delivery/list/' + salesOrderId,
    method: 'post'
  })
}

// 查询销售发货主详细     top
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

// 未发货明细
export function listUnDeliveredSalesOrder(query) {
  return request({
    url: '/bus/salesOrderItem/unDeliveredList',
    method: 'get',
    params: query
  })
}

// 结算运费单价
export function settleUnitPrice(query) {
  return request({
    url: '/bus/logisticsFreightRule/settle/unitPrice',
    method: 'get',
    params: query
  })
}

// 生成发货单
export function generateDelivery(templateId, pickupId) {
  return request({
    url: `/bus/shippingTemplate/generateDelivery/${templateId}/${pickupId}`,
    method: 'post'
  })
}

// 预览发货单，返回PDF url
export function generateDeliveryPDF(templateId, pickupId) {
  return request({
    url: `/bus/shippingTemplate/generateDeliveryPDF/${templateId}/${pickupId}`,
    method: 'post'
  })
}

// 召回（作废）销售发货
export function voidSalesDelivery(deliveryId, data) {
  return request({
    url: '/bus/salesDelivery/void/' + deliveryId,
    method: 'post',
    data: data
  })
}

// 销售订单详情召回
export function recallSalesOrder(deliveryId, data) {
  return request({
    url: '/bus/salesDelivery/recall/' + deliveryId,
    method: 'post',
    data: data
  })
}

// 取消发货
export function cancelSalesDelivery(deliveryId) {
  return request({
    url: '/bus/salesDelivery/cancel/' + deliveryId,
    method: 'post'
  })
}

// 查询第三方物流单号
export function getThirdDelivery(pickBy, deliveryId) {
  return request({
    url: '/bus/salesDelivery/thirdDelivery/' + pickBy + '/' + deliveryId,
    method: 'get'
  })
}

// 变更发货仓库
export function changeWarehouse(data, deliveryId) {
  return request({
    url: '/bus/salesDelivery/changeWarehouse/' + deliveryId,
    method: 'post',
    data: data
  })
}

// 变更发货仓库 - 订单详情
export function changeWarehouseOrder(data, originalDeliveryId) {
  return request({
    url: '/bus/salesDelivery/changeWarehouse/apply/' + originalDeliveryId,
    method: 'post',
    data: data
  })
}

// 查询发货单模板
export function listShippingTemplate(query) {
  return request({
    // url: '/bus/shippingTemplate/list',
    url: '/bus/shippingTemplate/all',
    method: 'get',
    params: query
  })
}
