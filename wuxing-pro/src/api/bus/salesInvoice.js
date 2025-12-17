import request from '@/utils/request'

// 查询销售开票主列表
export function listSalesInvoice(query) {
  return request({
    url: '/bus/salesInvoice/list',
    method: 'get',
    params: query
  })
}

// 查询销售开票主详细
export function getSalesInvoice(id) {
  return request({
    url: '/bus/salesInvoice/' + id,
    method: 'get'
  })
}

// 新增销售开票主
export function addSalesInvoice(data) {
  return request({
    url: '/bus/salesInvoice',
    method: 'post',
    data: data
  })
}

// 修改销售开票主
export function updateSalesInvoice(data) {
  return request({
    url: '/bus/salesInvoice',
    method: 'put',
    data: data
  })
}

// 删除销售开票主
export function delSalesInvoice(id) {
  return request({
    url: '/bus/salesInvoice/' + id,
    method: 'delete'
  })
}

// 开票产品明细
export function listSalesInvoiceDetail(query) {
  return request({
    url: '/bus/salesInvoiceProduct/listByParam',
    method: 'get',
    params: query
  })
}

// 查询内部销售订单主列表
export function listSalesOrder(query) {
  return request({
    url: '/bus/BusSalesOrderInternal/list',
    method: 'get',
    params: query
  })
}

// 导出
export function exportSalesInvoiceBill(data) {
  return request({
    url: '/bus/BusSalesOrderInternal/export',
    method: 'post',
    data: data
  })
}

// 内部销售订单新增
export function addSalesOrderInternal(data) {
  return request({
    url: '/bus/BusSalesOrderInternal/add', // 请求的API地址
    method: 'post', // 请求方法为POST
    data: data // 发送的请求数据
  })
}


// 查询内部销售订单明细
export function listInternalSalesOrderItem(query) {
  return request({
    url: '/bus/BusSalesOrderInternalItem/list',
    method: 'get',
    params: query
  })
}

// 修改内部销售订单明细
export function updateInternalSalesOrderItem(data) {
  return request({
    url: '/bus/BusSalesOrderInternalItem/batch',
    method: 'put',
    data: data
  })
}

// 新增内部销售订单开票信息
export function addInternalSalesInvoice(data) {
  return request({
    url: '/bus/BusSalesOrderInternalInvoice/add',
    method: 'post',
    data: data
  })
}

// 发起内部销售订单审批
export function initiateInternalSalesOrderApproval(data, salesOrderInternalId) {
  return request({
    url: '/processer/salesOrderInternal/' + salesOrderInternalId,
    method: 'post',
    data: data
  })
}

// 内部销售订单详情--基础信息
export function getInternalSalesOrderInternal(query,id) {
  return request({
    url: '/bus/BusSalesOrderInternal/' + id,
    method: 'get',
    params: query
  })
}

// 根据开票主表Id查询开票记录明细及主表
export function listInternalInvoiceDetail(query) {
  return request({
    url: '/bus/internalInvoiceDetail/listDetail',
    method: 'get',
    params: query
  })
}
