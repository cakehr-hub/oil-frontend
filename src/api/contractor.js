import request from './index'

// 查询全部
export const getContractors = () => request.get('/api/contractors')

// 新增
export const addContractor = (data) => request.post('/api/contractors', data)

// 修改（传入旧名称和新数据）
export const updateContractor = (oldName, data) => request.put(`/api/contractors/${oldName}`, data)

// 删除
export const deleteContractor = (name) => request.delete(`/api/contractors/${name}`)