import request from '@/utils/request'

// 查询库存流水列表
export function listWarehouseTransaction(query) {
  return request({
    url: '/bus/warehouseTransaction/list',
    method: 'get',
    params: query
  })
}

// 查询库存流水详细
export function getWarehouseTransaction(id) {
  return request({
    url: '/bus/warehouseTransaction/' + id,
    method: 'get'
  })
}

// 新增库存流水
export function addWarehouseTransaction(data) {
  return request({
    url: '/bus/warehouseTransaction',
    method: 'post',
    data: data
  })
}

// 修改库存流水
export function updateWarehouseTransaction(data) {
  return request({
    url: '/bus/warehouseTransaction',
    method: 'put',
    data: data
  })
}

// 删除库存流水
export function delWarehouseTransaction(id) {
  return request({
    url: '/bus/warehouseTransaction/' + id,
    method: 'delete'
  })
}

// 采购入库列表详情
export function listInboundList(query) {
  return request({
    url: '/bus/warehouseTransaction/inboundList',
    method: 'get',
    params: query
  })
}

// 采购入库主列表
export function listMainInboundList(query) {
  return request({
    url: '/system/inbound/list',
    method: 'get',
    params: query
  })
}

// 新增采购入库
export function addInbound(data) {
  return request({
    url: '/system/inbound',
    method: 'post',
    data: data
  })
}
