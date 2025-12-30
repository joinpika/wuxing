import request from '@/utils/request'

// 查询合同模板列表
export function listContractTemplate(query) {
  return request({
    url: '/bus/contractTemplate/list',
    method: 'get',
    params: query
  })
}

// 查询合同模板详细
export function getContractTemplate(id) {
  return request({
    url: '/bus/contractTemplate/' + id,
    method: 'get'
  })
}

// 根据客户id，查询通用合同 和 专属合同
export function getContractTemplateQuery(customerId) {
  return request({
    url: '/bus/contractTemplate/query/' + customerId,
    method: 'get'
  })
}

// 新增合同模板
export function addContractTemplate(data) {
  return request({
    url: '/bus/contractTemplate',
    method: 'post',
    data: data
  })
}

// 修改合同模板
export function updateContractTemplate(data) {
  return request({
    url: '/bus/contractTemplate',
    method: 'put',
    data: data
  })
}

// 删除合同模板
export function delContractTemplate(id) {
  return request({
    url: '/bus/contractTemplate/' + id,
    method: 'delete'
  })
}

// 生成合同
export function generateContract(templateId, orderId) {
  return request({
    url: `/bus/contractTemplate/generate/${templateId}/${orderId}`,
    method: 'post'
  })
}

// 预览合同，返回PDF url
export function generateContractPDF(templateId, orderId) {
  return request({
    url: `/bus/contractTemplate/generatePDF/${templateId}/${orderId}`,
    method: 'post'
  })
}

// 上传合同
export function addBusSalesOrderInternal(data) {
  return request({
    url: '/bus/BusSalesOrderInternal',
    method: 'put',
    data: data
  })
}
