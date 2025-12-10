import request from '@/utils/request'

// 收发存统计
export function inventoryStats(query) {
  return request({
    url: '/statistics/inventory/price',
    method: 'get',
    params: query
  })
}

// 项目毛利
export function projectGrossProfit(query) {
  return request({
    url: '/statistics/inventory/project/profit',
    method: 'get',
    params: query
  })
}


// // 查询发货提货模板详细
// export function getShippingTemplate(id) {
//   return request({
//     url: '/bus/shippingTemplate/' + id,
//     method: 'get'
//   })
// }

// // 新增发货提货模板
// export function addShippingTemplate(data) {
//   return request({
//     url: '/bus/shippingTemplate',
//     method: 'post',
//     data: data
//   })
// }

// // 修改发货提货模板
// export function updateShippingTemplate(data) {
//   return request({
//     url: '/bus/shippingTemplate',
//     method: 'put',
//     data: data
//   })
// }

// // 删除发货提货模板
// export function delShippingTemplate(id) {
//   return request({
//     url: '/bus/shippingTemplate/' + id,
//     method: 'delete'
//   })
// }
