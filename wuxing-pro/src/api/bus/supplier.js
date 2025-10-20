import request from '@/utils/request'

// 查询供应商基本信息列表
export function listSupplier(query) {
  return request({
    url: '/bus/supplier/list',
    method: 'get',
    params: query
  })
}

// 查询供应商基本信息详细
export function getSupplier(id) {
  return request({
    url: '/bus/supplier/' + id,
    method: 'get'
  })
}

// 新增供应商基本信息
export function addSupplier(data) {
  return request({
    url: '/bus/supplier',
    method: 'post',
    data: data
  })
}

// 修改供应商基本信息
export function updateSupplier(data) {
  return request({
    url: '/bus/supplier',
    method: 'put',
    data: data
  })
}

// 删除供应商基本信息
export function delSupplier(id) {
  return request({
    url: '/bus/supplier/' + id,
    method: 'delete'
  })
}
