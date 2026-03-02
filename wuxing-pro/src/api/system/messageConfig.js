import request from '@/utils/request'

// 查询消息配置列表
export function listSysMessageConfig(query) {
  return request({
    url: '/system/sysMessageConfig/list',
    method: 'get',
    params: query
  })
}

// 查询消息配置详细
export function getSysMessageConfig(id) {
  return request({
    url: '/system/sysMessageConfig/' + id,
    method: 'get'
  })
}

// 新增消息配置
export function addSysMessageConfig(data) {
  return request({
    url: '/system/sysMessageConfig',
    method: 'post',
    data: data
  })
}

// 修改消息配置
export function updateSysMessageConfig(data) {
  return request({
    url: '/system/sysMessageConfig',
    method: 'put',
    data: data
  })
}

// 删除消息配置
export function delSysMessageConfig(id) {
  return request({
    url: '/system/sysMessageConfig/' + id,
    method: 'delete'
  })
}
