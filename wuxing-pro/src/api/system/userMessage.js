import request from '@/utils/request'

export function listMyMessages(query) {
  return request({
    url: '/system/userMessage/myList',
    method: 'get',
    params: query
  })
}

export function readMessage(messageId) {
  return request({
    url: '/system/userMessage/read/' + messageId,
    method: 'put'
  })
}

