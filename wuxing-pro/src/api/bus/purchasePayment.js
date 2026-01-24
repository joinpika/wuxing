import request from '@/utils/request'

// 查询采购付款列表
export function listPurchasePayment(query) {
  return request({
    url: '/bus/purchasePayment/list',
    method: 'get',
    params: query
  })
}

// 查询采购付款详细
export function getPurchasePayment(id) {
  return request({
    url: '/bus/purchasePayment/' + id,
    method: 'get'
  })
}

// 新增采购付款
export function addPurchasePayment(data) {
  return request({
    url: '/bus/purchasePayment',
    method: 'post',
    data: data
  })
}

// 修改采购付款
export function updatePurchasePayment(data) {
  return request({
    url: '/bus/purchasePayment',
    method: 'put',
    data: data
  })
}

// 删除采购付款
export function delPurchasePayment(id) {
  return request({
    url: '/bus/purchasePayment/' + id,
    method: 'delete'
  })
}

// 下推付款申请
export function addPushPayment(data, purchaseId) {
  return request({
    url: '/bus/purchasePayment/pushPayment/' + purchaseId,
    method: 'put',
    data: data
  })
}

// 下推入库申请
export function addPushInventory(data) {
  return request({
    url: '/system/inbound/push',
    method: 'post',
    data: data
  })
}

// 新增采购付款申请
export function addPurchasePaymentAdd(data) {
  return request({
    url: '/bus/purchasePayment/add',
    method: 'post',
    data: data
  })
}

// 采购付款
export function addPaymentAdd(data) {
  return request({
    url: '/bus/purchasePayment/confirm',
    method: 'post',
    data: data
  })
}

// 批量发起采购付款申请
export function addBatchPushPayment(purchasePaymentId, query) {
  return request({
    url: '/processer/purchasePayment/batch/' + purchasePaymentId,
    method: 'get',
    params: query
  })
}
