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
export function listProductType(query) {
  return request({
    url: '/bus/product/productType/all',
    method: 'get',
    params: query
  })
}

// 根据供应商获取产品品种
export function listProductTypeCompany(query) {
  return request({
    url: '/bus/product/productType',
    method: 'get',
    params: query
  })
}

// 根据供应商查询材质列表
export function listProductMaterials(query) {
  return request({
    url: '/bus/product/materialsBySupplier',
    method: 'get',
    params: query
  })
}

// 查询产品规格
export function listProductSpec(query) {
  return request({
    url: '/bus/product/specification/all',
    method: 'get',
    params: query

  })
}

// 查询产品材质
export function listProductMaterial(query) {
  return request({
    url: '/bus/product/material/all',
    method: 'get',
    params: query
  })
}

// 查询产品米数
export function listProductLength(query) {
  return request({
    url: '/bus/product/length/all',
    method: 'get',
    params: query
  })
}

// 查询产品
export function queryProductUnique(query) {
  return request({
    url: '/bus/product/queryUnique',
    method: 'get',
    params: query
  })
}

// 根据品种获取对应的材质列表
export function listProductMaterList(query) {
  return request({
    url: '/bus/product/materials',
    method: 'get',
    params: query
  })
}

// 根据品种材质获取规格列表
export function listProductSpecificationList(query) {
  return request({
    url: '/bus/product/specification',
    method: 'post',
    data: query
  })
}

// 根据供应商ID和材质查询规格列表
export function listSpecificationsBySupplierMaterial(query) {
  return request({
    url: '/bus/product/specificationsBySupplierMaterial',
    method: 'get',
    params: query
  })
}

// 根据供应商ID、材质、规格查询米数列表
export function listLengthsBySupplierMaterialSpec(query) {
  return request({
    url: '/bus/product/lengthsBySupplierMaterialSpec',
    method: 'get',
    params: query
  })
}

// 根据品种材质规格获取米数列表

export function listLengthList(query) {
  return request({
    url: '/bus/product/length',
    method: 'post',
    data: query
  })
}

// 根据品种材质规格米数获取供应商列表
export function listSupplierList(query) {
  return request({
    url: '/bus/product/supplier',
    method: 'post',
    data: query
  })
}

// 导入
export function importProduct(data) {
  return request({
    url: '/bus/product/import',
    method: 'post',
    data: data,
    headers: { 'Content-Type': 'multipart/form-data;charset=utf-8' }
  })
}
