import request from './index'

// 查询全部
export const getMaterials = () => request.get('/api/materials')

// 新增
export const addMaterial = (data) => request.post('/api/materials', data)

// 修改（传入旧编码和新数据）
export const updateMaterial = (oldCode, data) => request.put(`/api/materials/${oldCode}`, data)

// 删除
export const deleteMaterial = (code) => request.delete(`/api/materials/${code}`)