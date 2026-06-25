<template>
  <div>
    <h2>材料管理</h2>

    <el-button type="primary" @click="showAddDialog" style="margin-bottom:10px">新增材料</el-button>

    <el-table :data="materials" border style="width:650px">
      <el-table-column prop="materialCode" label="材料编码" width="150"></el-table-column>
      <el-table-column prop="materialName" label="材料名称" width="200"></el-table-column>
      <el-table-column prop="materialUnit" label="单位" width="100"></el-table-column>
      <el-table-column label="操作" width="180">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)">修改</el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row.materialCode)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/修改对话框 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '修改材料' : '新增材料'" width="500px">
      <el-form :model="form" label-width="100px">
        <el-form-item label="材料编码">
          <el-input v-model="form.materialCode" :disabled="isEdit" placeholder="请输入材料编码"></el-input>
        </el-form-item>
        <el-form-item label="材料名称">
          <el-input v-model="form.materialName" placeholder="请输入材料名称"></el-input>
        </el-form-item>
        <el-form-item label="单位">
          <el-input v-model="form.materialUnit" placeholder="如：吨、米、桶、袋"></el-input>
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
import { getMaterials, addMaterial, updateMaterial, deleteMaterial } from '../api/material'

const materials = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const oldCode = ref('')
const form = ref({
  materialCode: '',
  materialName: '',
  materialUnit: ''
})

// 加载全部材料
const loadMaterials = async () => {
  const res = await getMaterials()
  materials.value = res.data
}

// 新增按钮
const showAddDialog = () => {
  isEdit.value = false
  oldCode.value = ''
  form.value = { materialCode: '', materialName: '', materialUnit: '' }
  dialogVisible.value = true
}

// 修改按钮
const handleEdit = (row) => {
  isEdit.value = true
  oldCode.value = row.materialCode
  form.value = { ...row }
  dialogVisible.value = true
}

// 提交
const submitForm = async () => {
  if (!form.value.materialCode || !form.value.materialName || !form.value.materialUnit) {
    ElMessage.warning('请填写完整信息')
    return
  }
  try {
    if (isEdit.value) {
      await updateMaterial(oldCode.value, form.value)
      ElMessage.success('修改成功')
    } else {
      await addMaterial(form.value)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    loadMaterials()
  } catch (error) {
    ElMessage.error('操作失败，可能编码已存在')
  }
}

// 删除
const handleDelete = (materialCode) => {
  ElMessageBox.confirm(`确定删除材料 "${materialCode}" 吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    try {
      await deleteMaterial(materialCode)
      ElMessage.success('删除成功')
      loadMaterials()
    } catch (error) {
      ElMessage.error('删除失败，可能有关联的作业项目材料明细')
    }
  }).catch(() => {})
}

onMounted(() => {
  loadMaterials()
})
</script>