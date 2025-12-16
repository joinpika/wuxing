import request from '@/utils/request'

// 查询质量异议列表
export function listBusQualityObjection(query) {
  return request({
    url: '/bus/BusQualityObjection/list',
    method: 'get',
    params: query
  })
}

// 查询质量异议详细
export function getBusQualityObjection(id) {
  return request({
    url: '/bus/BusQualityObjection/' + id,
    method: 'get'
  })
}

// 新增质量异议
export function addBusQualityObjection(data) {
  return request({
    url: '/bus/BusQualityObjection',
    method: 'post',
    data: data
  })
}

// 修改质量异议
export function updateBusQualityObjection(data) {
  return request({
    url: '/bus/BusQualityObjection',
    method: 'put',
    data: data
  })
}

// 删除质量异议
export function delBusQualityObjection(id) {
  return request({
    url: '/bus/BusQualityObjection/' + id,
    method: 'delete'
  })
}
