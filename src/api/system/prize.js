import request from '@/utils/request'

// 查询大转盘选项配置列表
export function listPrize(query) {
  return request({
    url: '/system/prize/list',
    method: 'get',
    params: query
  })
}

// 查询大转盘选项配置详细
export function getPrize(id) {
  return request({
    url: '/system/prize/' + id,
    method: 'get'
  })
}

// 新增大转盘选项配置
export function addPrize(data) {
  return request({
    url: '/system/prize',
    method: 'post',
    data: data
  })
}

// 修改大转盘选项配置
export function updatePrize(data) {
  return request({
    url: '/system/prize',
    method: 'put',
    data: data
  })
}

// 删除大转盘选项配置
export function delPrize(id) {
  return request({
    url: '/system/prize/' + id,
    method: 'delete'
  })
}
