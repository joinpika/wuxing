import request from '@/utils/request'

// 查询每日销售定价列表
export function listDayPricing(query) {
  return request({
    url: '/bus/dayPricing/list',
    method: 'get',
    params: query
  })
}

// 查询每日销售定价详细
export function getDayPricing(id) {
  return request({
    url: '/bus/dayPricing/' + id,
    method: 'get'
  })
}

// 根据参考区域+钢厂 查询每日销售定价详细
export function getDayPricingByReceiveRegion(query) {
  return request({
    url: '/bus/dayPricing/dayFourEList/'+query,
    method: 'get' 
  })
}

// 新增每日销售定价
export function addDayPricing(data) {
  return request({
    url: '/bus/dayPricing',
    method: 'post',
    data: data
  })
}

// 修改每日销售定价
export function updateDayPricing(data) {
  return request({
    url: '/bus/dayPricing',
    method: 'put',
    data: data
  })
}

// 删除每日销售定价
export function delDayPricing(id) {
  return request({
    url: '/bus/dayPricing/' + id,
    method: 'delete'
  })
}

// 获取发货省份
export function listReceiveRegion(keyword) {
  return request({
    url: '/bus/dayPricing/receiveRegionList?keyWord=' + keyword,
    method: 'get'
  })
}

// 通过材质和收货区域查询每日销售定价信息
export function listReceiveMaterials(query) {
  return request({
    url: '/bus/dayPricing/selectByReceiveRegionMaterials',
    method: 'get',
    params: query
  })
}

export function listBackupDateList() {
  return request({
    url: '/bus/dayPricing/backup/dateList',
    method: 'get'
  })
}
