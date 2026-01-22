import request from '@/utils/request'

// 查询采购合同列表
export function listBusPurchaseContract(query) {
  return request({
    url: '/bus/busPurchaseContract/list',
    method: 'get',
    params: query
  })
}

// 查询采购合同详细
export function getBusPurchaseContract(id) {
  return request({
    url: '/bus/busPurchaseContract/' + id,
    method: 'get'
  })
}

// 新增采购合同
export function addBusPurchaseContract(data) {
  return request({
    url: '/bus/busPurchaseContract',
    method: 'post',
    data: data
  })
}

// 修改采购合同
export function updateBusPurchaseContract(data) {
  return request({
    url: '/bus/busPurchaseContract',
    method: 'put',
    data: data
  })
}

// 删除采购合同
export function delBusPurchaseContract(id) {
  return request({
    url: '/bus/busPurchaseContract/' + id,
    method: 'delete'
  })
}

// 根据供应商、本方公司、是框架合同 查询框架合同、是否有效为有效
export function listUnboundContract(query) {
  return request({
    url: '/bus/busPurchaseContract/unboundList',
    method: 'get',
    params: query
  })
}
