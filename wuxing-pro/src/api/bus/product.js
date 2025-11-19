import request from '@/utils/request'

// 查询产品信息列表
export function listProduct(query) {
  return request({
    url: '/bus/product/list',
    method: 'get',
    params: query
  })
}

// 查询产品信息详细
export function getProduct(id) {
  return request({
    url: '/bus/product/' + id,
    method: 'get'
  })
}

// 新增产品信息
export function addProduct(data) {
  return request({
    url: '/bus/product',
    method: 'post',
    data: data
  })
}

// 修改产品信息
export function updateProduct(data) {
  return request({
    url: '/bus/product',
    method: 'put',
    data: data
  })
}

// 删除产品信息
export function delProduct(id) {
  return request({
    url: '/bus/product/' + id,
    method: 'delete'
  })
}

// 查询产品品种
export function listProductType() {
  return request({
    url: '/bus/product/productType/all',
    method: 'get'
  })
}

// 查询产品规格
export function listProductSpec() {
  return request({
    url: '/bus/product/specification/all',
    method: 'get'
  })
}

// 查询产品材质
export function listProductMaterial() {
  return request({
    url: '/bus/product/material/all',
    method: 'get'
  })
}

// 查询产品米数
export function listProductLength() {
  return request({
    url: '/bus/product/length/all',
    method: 'get'
  })
}
