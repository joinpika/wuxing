import request from '@/utils/request'

// 查询发票票据明细列表
export function listSalesInvoiceBill(query) {
  return request({
    url: '/bus/salesInvoiceBill/list',
    method: 'get',
    params: query
  })
}

// 查询发票票据明细详细
export function getSalesInvoiceBill(id) {
  return request({
    url: '/bus/salesInvoiceBill/' + id,
    method: 'get'
  })
}

// 新增发票票据明细
export function addSalesInvoiceBill(data) {
  return request({
    url: '/bus/salesInvoiceBill',
    method: 'post',
    data: data
  })
}

// 修改发票票据明细
export function updateSalesInvoiceBill(data) {
  return request({
    url: '/bus/salesInvoiceBill',
    method: 'put',
    data: data
  })
}

// 删除发票票据明细
export function delSalesInvoiceBill(id) {
  return request({
    url: '/bus/salesInvoiceBill/' + id,
    method: 'delete'
  })
}
