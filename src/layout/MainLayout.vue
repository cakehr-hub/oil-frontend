<template>
  <el-container style="height: 100vh">
    <!-- 侧边栏 -->
    <el-aside width="220px" style="background-color: #304156">
      <div style="height:60px; display:flex; align-items:center; justify-content:center; color:white; font-size:18px; font-weight:bold">
        油田作业系统
      </div>
      <el-menu
        :default-active="activeMenu"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
        router
      >
        <el-menu-item index="/">
          <el-icon><HomeFilled /></el-icon>
          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/projects">
          <el-icon><Document /></el-icon>
          <span>作业项目</span>
        </el-menu-item>
        <el-menu-item index="/contractors">
          <el-icon><UserFilled /></el-icon>
          <span>承包商管理</span>
        </el-menu-item>
        <el-menu-item index="/materials">
          <el-icon><Box /></el-icon>
          <span>材料管理</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧内容 -->
    <el-container>
      <el-header style="background:#fff; border-bottom:1px solid #dcdfe6; display:flex; align-items:center; justify-content:space-between; padding:0 20px">
        <h3 style="margin:0">油田作业管理系统</h3>
        <div>
          <span style="margin-right:15px">{{ currentUser?.username || '' }}</span>
          <el-button type="danger" size="small" @click="handleLogout">退出登录</el-button>
        </div>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { HomeFilled, Document, UserFilled, Box } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { logout } from '../api/auth'

const route = useRoute()
const router = useRouter()
const activeMenu = computed(() => route.path)

const currentUser = ref(null)

onMounted(() => {
  const userStr = sessionStorage.getItem('currentUser')
  if (userStr) {
    currentUser.value = JSON.parse(userStr)
  }
})

const handleLogout = async () => {
  try {
    await logout()
  } catch (e) {
    // 忽略接口错误
  }
  sessionStorage.removeItem('currentUser')
  ElMessage.success('已退出登录')
  router.push('/login')
}
</script>