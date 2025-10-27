import request from '@/utils/request';

// 查询生成表数据
export function upload(file) {
    const formData = new FormData();
    formData.append('file', file);
    return request.post('/common/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });

}
