import request from '@/utils/request'

// 钢厂库存列表
export function listStock(query) {
  return request({
    url: '/bus/stock/list',
    method: 'get',
    params: query
  })
}
// 产品id获取钢厂列表
export function listStockProduct(query) {
  return request({
    url: '/bus/stock/productList',
    method: 'get',
    params: query
  })
}
// 根据产品id和钢厂id获取仓库列表
export function listStockWarehouseList(query) {
  return request({
    url: '/bus/stock/warehouseList',
    method: 'get',
    params: query
  })
}

// 根据产品id，仓库id，钢厂id获取唯一库存
export function listGetStock(query) {
  return request({
    url: '/bus/stock/getStock',
    method: 'get',
    params: query
  })
}

// 钢厂库存统计接口
export function listStockStatistics(query) {
  return request({
    url: '/bus/stock/statistics',
    method: 'get',
    params: query
  })
}

// 钢厂库存导出
export function getStockExport(query) {
  return request({
    url: '/bus/stock/export',
    method: 'post',
    data: query,
    responseType: 'blob'
  })
}

// 钢厂库存修改接口
export function updateStock(data) {
  return request({
    url: '/bus/stock',
    method: 'put',
    data: data
  })
}

// 新增钢厂库存
export function addStock(data) {
  return request({
    url: '/bus/stock',
    method: 'post',
    data: data
  })
}

// 删除钢厂库存（支持批量，ids 为逗号拼接的字符串）
export function delStock(ids) {
  return request({
    url: '/bus/stock/' + ids,
    method: 'delete'
  })
}

export function listSpecificationList(query) {
  return request({
    url: '/bus/stock/specificationList',
    method: 'get',
    params: query
  })
}

export function listLengthList(query) {
  return request({
    url: '/bus/stock/lengthList',
    method: 'get',
    params: query
  })
}

export function listMaterialList(query) {
  return request({
    url: '/bus/stock/materialList',
    method: 'get',
    params: query
  })
}
