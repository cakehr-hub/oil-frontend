<template>
  <div>
    <h2>承包商管理</h2>

    <el-button type="primary" @click="showAddDialog" style="margin-bottom:10px">新增承包商</el-button>

    <el-table :data="contractors" border style="width:500px">
      <el-table-column prop="contractorName" label="承包商名称" width="300"></el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)">修改</el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row.contractorName)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/修改对话框 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '修改承包商' : '新增承包商'" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="承包商名称">
          <el-input v-model="form.contractorName" placeholder="请输入承包商名称"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getContractors, addContractor, updateContractor, deleteContractor } from '../api/contractor'

const contractors = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const oldName = ref('') // 修改时记录原名称
const form = ref({
  contractorName: ''
})

// 加载全部
const loadContractors = async () => {
  const res = await getContractors()
  contractors.value = res.data
}

// 新增按钮
const showAddDialog = () => {
  isEdit.value = false
  oldName.value = ''
  form.value.contractorName = ''
  dialogVisible.value = true
}

// 修改按钮
const handleEdit = (row) => {
  isEdit.value = true
  oldName.value = row.contractorName
  form.value.contractorName = row.contractorName
  dialogVisible.value = true
}

// 提交
const submitForm = async () => {
  if (!form.value.contractorName) {
    ElMessage.warning('请输入承包商名称')
    return
  }
  try {
    if (isEdit.value) {
      await updateContractor(oldName.value, { contractorName: form.value.contractorName })
      ElMessage.success('修改成功')
    } else {
      await addContractor({ contractorName: form.value.contractorName })
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    loadContractors()
  } catch (error) {
    ElMessage.error('操作失败，可能名称已存在')
  }
}

// 删除
const handleDelete = (contractorName) => {
  ElMessageBox.confirm(`确定删除承包商 "${contractorName}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteContractor(contractorName)
      ElMessage.success('删除成功')
      loadContractors()
    } catch (error) {
      ElMessage.error('删除失败，可能有关联的作业项目')
    }
  }).catch(() => {})
}

onMounted(() => {
  loadContractors()
})
</script>