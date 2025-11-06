import request from '@/utils/request'

// 查询库存快照--记录每次出入库后，当前库存列表
export function listWarehouseSnapshot(query) {
  return request({
    url: '/bus/BusWarehouseSnapshot/list',
    method: 'get',
    params: query
  })
}

// 查询库存快照--记录每次出入库后，当前库存详细
export function getWarehouseSnapshot(id) {
  return request({
    url: '/bus/warehouseSnapshot/' + id,
    method: 'get'
  })
}

// 新增库存快照--记录每次出入库后，当前库存
export function addWarehouseSnapshot(data) {
  return request({
    url: '/bus/warehouseSnapshot',
    method: 'post',
    data: data
  })
}

// 修改库存快照--记录每次出入库后，当前库存
export function updateWarehouseSnapshot(data) {
  return request({
    url: '/bus/warehouseSnapshot',
    method: 'put',
    data: data
  })
}

// 删除库存快照--记录每次出入库后，当前库存
export function delWarehouseSnapshot(id) {
  return request({
    url: '/bus/warehouseSnapshot/' + id,
    method: 'delete'
  })
}
