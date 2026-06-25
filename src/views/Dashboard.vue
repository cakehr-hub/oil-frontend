<template>
  <div>
    <h2>系统首页 · 数据概览</h2>

    <el-row :gutter="20" style="margin-top:20px">
      <!-- 承包商费用对比柱状图 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>各承包商费用对比</span>
          </template>
          <div ref="contractorChart" style="height:350px"></div>
        </el-card>
      </el-col>

      <!-- 月度作业量趋势折线图 -->
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>月度作业量趋势</span>
          </template>
          <div ref="monthlyChart" style="height:350px"></div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as echarts from 'echarts'
import { getContractorFeeStats, getMonthlyCountStats } from '../api/statistics'

const contractorChart = ref(null)
const monthlyChart = ref(null)
let contractorInstance = null
let monthlyInstance = null

// 初始化承包商费用柱状图
const initContractorChart = async () => {
  const res = await getContractorFeeStats()
  const data = res.data

  const names = data.map(item => item.contractorName)
  const budgetData = data.map(item => item.budgetTotal)
  const settlementData = data.map(item => item.settlementTotal)

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    legend: {
      data: ['预算总额', '结算总额']
    },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: { rotate: 15 }
    },
    yAxis: {
      type: 'value',
      name: '金额（元）'
    },
    series: [
      {
        name: '预算总额',
        type: 'bar',
        data: budgetData,
        itemStyle: { color: '#409EFF' }
      },
      {
        name: '结算总额',
        type: 'bar',
        data: settlementData,
        itemStyle: { color: '#67C23A' }
      }
    ]
  }

  contractorInstance = echarts.init(contractorChart.value)
  contractorInstance.setOption(option)
}

// 初始化月度作业量折线图
const initMonthlyChart = async () => {
  const res = await getMonthlyCountStats()
  const data = res.data

  const months = data.map(item => item.month)
  const counts = data.map(item => item.count)

  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: months
    },
    yAxis: {
      type: 'value',
      name: '项目数量',
      minInterval: 1
    },
    series: [
      {
        name: '作业项目数',
        type: 'line',
        data: counts,
        smooth: true,
        itemStyle: { color: '#E6A23C' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(230, 162, 60, 0.4)' },
            { offset: 1, color: 'rgba(230, 162, 60, 0.05)' }
          ])
        }
      }
    ]
  }

  monthlyInstance = echarts.init(monthlyChart.value)
  monthlyInstance.setOption(option)
}

// 窗口大小变化时自适应
const handleResize = () => {
  contractorInstance?.resize()
  monthlyInstance?.resize()
}

onMounted(() => {
  initContractorChart()
  initMonthlyChart()
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
  contractorInstance?.dispose()
  monthlyInstance?.dispose()
})
</script>