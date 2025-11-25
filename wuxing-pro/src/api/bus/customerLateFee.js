import request from '@/utils/request'

// 查询客户滞纳金主列表
export function listCustomerLateFee(query) {
  return request({
    url: '/bus/customerLateFee/list',
    method: 'get',
    params: query
  })
}

// 查询客户滞纳金主详细
export function getCustomerLateFee(id) {
  return request({
    url: '/bus/customerLateFee/' + id,
    method: 'get'
  })
}

// 新增客户滞纳金主
export function addCustomerLateFee(data) {
  return request({
    url: '/bus/customerLateFee',
    method: 'post',
    data: data
  })
}

// 修改客户滞纳金主
export function updateCustomerLateFee(data) {
  return request({
    url: '/bus/customerLateFee',
    method: 'put',
    data: data
  })
}

// 删除客户滞纳金主
export function delCustomerLateFee(id) {
  return request({
    url: '/bus/customerLateFee/' + id,
    method: 'delete'
  })
}

// 客户滞纳金明细
export function listCustomerFeeDetail(query) {
  return request({
    url: '/bus/customerLateFeeDetail/unregistered',
    method: 'get',
    params: query
  })
}

// 查询合同模版列表
export function listContractTemplate(query) {
  return request({
    url: '/bus/contractTemplate/list',
    method: 'get',
    params: query
  })
}
