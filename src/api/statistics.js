import request from './index'

// 各承包商费用统计
export const getContractorFeeStats = () => request.get('/api/statistics/contractor-fee')

// 月度作业数量统计
export const getMonthlyCountStats = () => request.get('/api/statistics/monthly-count')