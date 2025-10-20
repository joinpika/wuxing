import request from '@/utils/request'

// 查询钢厂（供应商）基本信息列表
export function listSteelMill(query) {
  return request({
    url: '/bus/steelMill/list',
    method: 'get',
    params: query
  })
}

// 查询钢厂（供应商）基本信息详细
export function getSteelMill(id) {
  return request({
    url: '/bus/steelMill/' + id,
    method: 'get'
  })
}

// 新增钢厂（供应商）基本信息
export function addSteelMill(data) {
  return request({
    url: '/bus/steelMill',
    method: 'post',
    data: data
  })
}

// 修改钢厂（供应商）基本信息
export function updateSteelMill(data) {
  return request({
    url: '/bus/steelMill',
    method: 'put',
    data: data
  })
}

// 删除钢厂（供应商）基本信息
export function delSteelMill(id) {
  return request({
    url: '/bus/steelMill/' + id,
    method: 'delete'
  })
}
