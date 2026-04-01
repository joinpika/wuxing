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

export function listUnreadMessages(query) {
  return request({
    url: '/system/userMessage/unreadList',
    method: 'get',
    params: query
  })
}

export function getUnreadCount() {
  return request({
    url: '/system/userMessage/unreadCount',
    method: 'get'
  })
}

export function getUserMessage(messageId) {
  return request({
    url: '/system/userMessage/' + messageId,
    method: 'get'
  })
}
