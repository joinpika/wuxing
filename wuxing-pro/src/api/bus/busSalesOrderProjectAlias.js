import request from '@/utils/request'

// 查询订单项目别称附件列表
export function listBusSalesOrderProjectAlias(query) {
  return request({
    url: '/bus/salesOrderProjectAlias/list',
    method: 'get',
    params: query
  })
}

// 查询订单项目别称附件详细
export function getBusSalesOrderProjectAlias(id) {
  return request({
    url: '/bus/salesOrderProjectAlias/' + id,
    method: 'get'
  })
}

// 新增订单项目别称附件
export function addBusSalesOrderProjectAlias(data) {
  return request({
    url: '/bus/salesOrderProjectAlias',
    method: 'post',
    data: data
  })
}

// 修改订单项目别称附件
export function updateBusSalesOrderProjectAlias(data) {
  return request({
    url: '/bus/salesOrderProjectAlias',
    method: 'put',
    data: data
  })
}

// 删除订单项目别称附件
export function delBusSalesOrderProjectAlias(id) {
  return request({
    url: '/bus/salesOrderProjectAlias/' + id,
    method: 'delete'
  })
}
