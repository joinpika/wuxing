import request from '@/utils/request'

// 下载导入模板
export function importTemplate() {
  return request({
    url: '/system/inbound/importTemplate',
    method: 'post',
    responseType: 'blob'
  })
}

// 导入数据
export function importData(steelMillId, data) {
  return request({
    url: '/system/inbound/importData/' + steelMillId,
    method: 'post',
    data: data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function getInbound(id) {
  return request({
    url: '/system/inbound/' + id,
    method: 'get'
  })
}
