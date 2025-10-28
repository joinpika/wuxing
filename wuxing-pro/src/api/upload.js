import request from '@/utils/request'

// 通用上传接口
export function uploadFile(data) {
  return request({
    url: '/common/upload',
    method: 'post',
    data: data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 上传头像
export function uploadAvatar(data) {
  return request({
    url: '/system/user/profile/avatar',
    method: 'post',
    data: data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 上传文件（指定目录）
export function uploadFileToDir(dir, data) {
  return request({
    url: `/common/upload/${dir}`,
    method: 'post',
    data: data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export default {
  uploadFile,
  uploadAvatar,
  uploadFileToDir
}