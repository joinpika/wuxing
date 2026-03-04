import request from '@/utils/request'

// 查询库存快照--记录每次出入库后，当前库存列表
export function listWarehouseSnapshot(query) {
  return request({
    url: '/bus/BusWarehouseSnapshot/list',
    method: 'get',
    params: query
  })
}

// 查询自有库存快照--记录每次出入库后，当前库存列表
export function listBusWarehouseSnapshotSelf(query) {
  return request({
    url: '/bus/BusWarehouseSnapshot/self/list',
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

// 自有库存导出
export function getBusWarehouseSnapshotExport(query) {
  return request({
    url: '/bus/BusWarehouseSnapshot/export',
    method: 'post',
    data: query,
    responseType: 'blob'
  })
}

// 自有库存统计接口
export function listWarehouseStatistics(query) {
  return request({
    url: '/bus/BusWarehouseSnapshot/statistics',
    method: 'get',
    params: query
  })
}

// 导入
export function importBusWarehouseSnapshot(data) {
  return request({
    url: '/bus/BusWarehouseSnapshot/import',
    method: 'post',
    data: data,
    headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' }
  })
}

// 钢厂库存导入
export function importStock(data) {
  return request({
    url: '/bus/stock/import',
    method: 'post',
    data: data,
    headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' }
  })
}

// 查询仓库
export function queryWarehouseByProductAndSteelMill(productId, steelMillId) {
  return request({
    url: `/bus/BusWarehouseSnapshot/query/${productId}/${steelMillId}`,
    method: 'get'
  })
}

// 变更仓库查询
export function queryChangeWarehouse(query) {
  return request({
    url: '/bus/BusWarehouseSnapshot/changeWarehouse/query',
    method: 'get',
    params: query
  })
}

// 根据钢厂ID查询仓库列表（库存快照）
export function listSnapshotWarehouseBySteelMill(steelMillId, query) {
  return request({
    url: `/bus/BusWarehouseSnapshot/warehouse/list/${steelMillId}`,
    method: 'get',
    params: query
  })
}

