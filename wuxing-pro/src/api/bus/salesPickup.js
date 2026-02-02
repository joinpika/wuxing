import request from '@/utils/request'

// 查询提货单主列表
export function listSalesPickup(query) {
  return request({
    url: '/bus/salesPickup/list',
    method: 'get',
    params: query
  })
}

// 查询提货单主详细
export function getSalesPickup(id) {
  return request({
    url: '/bus/salesPickup/' + id,
    method: 'get'
  })
}

// 新增提货单主
export function addSalesPickup(data) {
  return request({
    url: '/bus/salesPickup',
    method: 'post',
    data: data
  })
}

// 修改提货单主
export function updateSalesPickup(data) {
  return request({
    url: '/bus/salesPickup',
    method: 'put',
    data: data
  })
}

// 删除提货单主
export function delSalesPickup(id) {
  return request({
    url: '/bus/salesPickup/' + id,
    method: 'delete'
  })
}

// 预览提货单，返回PDF url
export function generatePickupPDF(templateId, pickupId) {
  return request({
    url: `/bus/shippingTemplate/generatePDF/${templateId}/${pickupId}`,
    method: 'post'
  })
}

// 生成提货单
export function generatePickup(templateId, pickupId) {
  return request({
    url: `/bus/shippingTemplate/generate/${templateId}/${pickupId}`,
    method: 'post'
  })
}

// 找钢网委托
export function createZhaogangOrder(deliveryId) {
  return request({
    url: '/bus/salesPickup/createZhaogangOrder/' + deliveryId,
    method: 'post'
  })
}

// 刷新胖猫发车记录
export function flushPangMao(deliveryId) {
  return request({
    url: '/bus/salesPickup/flushPangMao/' + deliveryId,
    method: 'get'
  })
}

// 胖猫提货
export function pangmaoPick(deliveryId) {
  return request({
    url: '/bus/salesPickup/pangmaoPick/' + deliveryId,
    method: 'get'
  })
}


