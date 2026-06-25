<template>
  <div style="padding:20px">
    <h2>油田作业项目管理</h2>

    <el-button type="primary" @click="showAddDialog">新增作业项目</el-button>

    <el-table :data="projects" border style="width:100%; margin-top:10px" max-height="600">
      <el-table-column prop="projectNo" label="项目编号" width="120" fixed></el-table-column>
      <el-table-column prop="wellNo" label="井号" width="100"></el-table-column>
      <el-table-column prop="workContent" label="工作内容" width="120"></el-table-column>
      <el-table-column prop="budgetUnit" label="预算单位" width="120"></el-table-column>
      <el-table-column prop="contractorName" label="承包商" width="150"></el-table-column>
      <el-table-column prop="budgetAmount" label="预算金额" width="100" sortable></el-table-column>
      <el-table-column prop="materialFee" label="材料费" width="100"></el-table-column>
      <el-table-column prop="laborFee" label="人工费" width="100"></el-table-column>
      <el-table-column prop="equipmentFee" label="设备费" width="100"></el-table-column>
      <el-table-column prop="otherFee" label="其他费" width="100"></el-table-column>
      <el-table-column prop="settlementAmount" label="结算金额" width="100" sortable></el-table-column>
      <el-table-column prop="accountAmount" label="入账金额" width="100"></el-table-column>
      <el-table-column prop="budgetDate" label="预算日期" width="110"></el-table-column>
      <el-table-column prop="startDate" label="开始日期" width="110"></el-table-column>
      <el-table-column prop="finishDate" label="完成日期" width="110"></el-table-column>
      <el-table-column prop="settlementPerson" label="结算人" width="100"></el-table-column>
      <el-table-column prop="accountPerson" label="入账人" width="100"></el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="scope">
          <el-button size="small" @click="handleEdit(scope.row)">修改</el-button>
          <el-button size="small" type="danger" @click="handleDelete(scope.row.projectNo)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/修改对话框 -->
    <el-dialog v-model="dialogVisible" :title="isEdit ? '修改作业项目' : '新增作业项目'" width="750px">
      <el-form :model="form" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="项目编号">
              <el-input v-model="form.projectNo" :disabled="isEdit"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="井号">
              <el-input v-model="form.wellNo"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="工作内容">
              <el-input v-model="form.workContent"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="承包商">
              <el-input v-model="form.contractorName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="预算单位">
              <el-input v-model="form.budgetUnit"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="预算金额">
              <el-input-number v-model="form.budgetAmount" :precision="2" style="width:100%"></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="材料费">
              <el-input-number v-model="form.materialFee" :precision="2" style="width:100%"></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="人工费">
              <el-input-number v-model="form.laborFee" :precision="2" style="width:100%"></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="设备费">
              <el-input-number v-model="form.equipmentFee" :precision="2" style="width:100%"></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="其他费">
              <el-input-number v-model="form.otherFee" :precision="2" style="width:100%"></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="结算金额">
              <el-input-number v-model="form.settlementAmount" :precision="2" style="width:100%"></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入账金额">
              <el-input-number v-model="form.accountAmount" :precision="2" style="width:100%"></el-input-number>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="预算日期">
              <el-date-picker v-model="form.budgetDate" type="date" placeholder="选择日期" style="width:100%"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开始日期">
              <el-date-picker v-model="form.startDate" type="date" placeholder="选择日期" style="width:100%"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="完成日期">
              <el-date-picker v-model="form.finishDate" type="date" placeholder="选择日期" style="width:100%"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算日期">
              <el-date-picker v-model="form.settlementDate" type="date" placeholder="选择日期" style="width:100%"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>

        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="结算人">
              <el-input v-model="form.settlementPerson"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入账人">
              <el-input v-model="form.accountPerson"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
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
import request from '../api/index'
import { ElMessage, ElMessageBox } from 'element-plus'

const projects = ref([])
const dialogVisible = ref(false)
const isEdit = ref(false)
const form = ref({
  projectNo: '',
  wellNo: '',
  workContent: '',
  budgetUnit: '',
  contractorName: '',
  budgetAmount: 0,
  materialFee: 0,
  laborFee: 0,
  equipmentFee: 0,
  otherFee: 0,
  settlementAmount: 0,
  accountAmount: 0,
  budgetDate: '',
  startDate: '',
  finishDate: '',
  settlementDate: '',
  accountDate: '',
  settlementPerson: '',
  accountPerson: '',
  budgetPerson: '',
})

const loadProjects = async () => {
  const res = await request.get('/api/projects')
  projects.value = res.data
}

const showAddDialog = () => {
  isEdit.value = false
  form.value = {
    projectNo: '',
    wellNo: '',
    workContent: '',
    budgetUnit: '',
    contractorName: '',
    budgetAmount: 0,
    materialFee: 0,
    laborFee: 0,
    equipmentFee: 0,
    otherFee: 0,
    settlementAmount: 0,
    accountAmount: 0,
    budgetDate: '',
    startDate: '',
    finishDate: '',
    settlementDate: '',
    accountDate: '',
    settlementPerson: '',
    accountPerson: '',
    budgetPerson: '',
  }
  dialogVisible.value = true
}

const handleEdit = (row) => {
  isEdit.value = true
  form.value = { ...row }
  dialogVisible.value = true
}

const submitForm = async () => {
  try {
    // 处理日期格式（如果后端需要 yyyy-MM-dd 字符串，el-date-picker 默认返回 Date 对象，需要转换）
    const data = { ...form.value }
    if (data.budgetDate instanceof Date) data.budgetDate = data.budgetDate.toISOString().split('T')[0]
    if (data.startDate instanceof Date) data.startDate = data.startDate.toISOString().split('T')[0]
    if (data.finishDate instanceof Date) data.finishDate = data.finishDate.toISOString().split('T')[0]
    if (data.settlementDate instanceof Date) data.settlementDate = data.settlementDate.toISOString().split('T')[0]
    if (data.accountDate instanceof Date) data.accountDate = data.accountDate.toISOString().split('T')[0]

    if (isEdit.value) {
      await request.put(`/api/projects/${data.projectNo}`, data)
      ElMessage.success('修改成功')
    } else {
      await request.post('/api/projects', data)
      ElMessage.success('新增成功')
    }
    dialogVisible.value = false
    loadProjects()
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleDelete = (projectNo) => {
  ElMessageBox.confirm('确定删除该项目吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async () => {
    await request.delete(`/api/projects/${projectNo}`)
    ElMessage.success('删除成功')
    loadProjects()
  }).catch(() => {})
}

onMounted(() => {
  loadProjects()
})
</script>