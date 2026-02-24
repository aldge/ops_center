
<template>
  <div>
    <div class="gva-form-box">
      <el-form :model="formData" ref="elFormRef" label-position="right" :rules="rule" label-width="80px">
        <el-form-item label="视频ID:" prop="video_id">
    <el-input v-model="formData.video_id" :clearable="true" placeholder="请输入视频ID" />
</el-form-item>
        <el-form-item label="剧名:" prop="vod_name">
    <el-input v-model="formData.vod_name" :clearable="true" placeholder="请输入剧名" />
</el-form-item>
        <el-form-item label="语言:" prop="vod_lang">
    <el-tree-select v-model="formData.vod_lang" placeholder="请选择语言" :data="languageOptions" style="width:100%" filterable :clearable="true" check-strictly></el-tree-select>
</el-form-item>
        <el-form-item label="应用:" prop="app">
    <el-tree-select v-model="formData.app" placeholder="请选择应用" :data="appOptions" style="width:100%" filterable :clearable="true" check-strictly></el-tree-select>
</el-form-item>
        <el-form-item label="总集数:" prop="vod_total">
    <el-input v-model="formData.vod_total" :clearable="true" placeholder="请输入总集数" />
</el-form-item>
        <el-form-item label="序列号:" prop="vod_serial">
    <el-input v-model.number="formData.vod_serial" :clearable="true" placeholder="请输入序列号" />
</el-form-item>
        <el-form-item label="切片数量:" prop="vod_cutters">
    <el-input v-model.number="formData.vod_cutters" :clearable="true" placeholder="请输入切片数量" />
</el-form-item>
        <el-form-item label="更新时间:" prop="vod_time">
    <el-input v-model.number="formData.vod_time" :clearable="true" placeholder="请输入更新时间" />
</el-form-item>
        <el-form-item label="添加时间:" prop="vod_time_add">
    <el-input v-model.number="formData.vod_time_add" :clearable="true" placeholder="请输入添加时间" />
</el-form-item>
        <el-form-item>
          <el-button :loading="btnLoading" type="primary" @click="save">保存</el-button>
          <el-button type="primary" @click="back">返回</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import {
  createAmateur,
  updateAmateur,
  findAmateur
} from '@/api/cinema/amateur'

defineOptions({
    name: 'AmateurForm'
})

// 自动获取字典
import { getDictFunc } from '@/utils/format'
import { useRoute, useRouter } from "vue-router"
import { ElMessage } from 'element-plus'
import { ref, reactive } from 'vue'


const route = useRoute()
const router = useRouter()

// 提交按钮loading
const btnLoading = ref(false)

const type = ref('')
const languageOptions = ref([])
const appOptions = ref([])
const formData = ref({
            video_id: '',
            vod_name: '',
            vod_lang: '',
            app: '',
            vod_total: '',
            vod_serial: undefined,
            vod_cutters: undefined,
            vod_time: undefined,
            vod_time_add: undefined,
        })
// 验证规则
const rule = reactive({
})

const elFormRef = ref()

// 初始化方法
const init = async () => {
 // 建议通过url传参获取目标数据ID 调用 find方法进行查询数据操作 从而决定本页面是create还是update 以下为id作为url参数示例
    if (route.query.id) {
      const res = await findAmateur({ ID: route.query.id })
      if (res.code === 0) {
        formData.value = res.data
        type.value = 'update'
      }
    } else {
      type.value = 'create'
    }
    languageOptions.value = await getDictFunc('language')
    appOptions.value = await getDictFunc('app')
}

init()
// 保存按钮
const save = async() => {
      btnLoading.value = true
      elFormRef.value?.validate( async (valid) => {
         if (!valid) return btnLoading.value = false
            let res
           switch (type.value) {
             case 'create':
               res = await createAmateur(formData.value)
               break
             case 'update':
               res = await updateAmateur(formData.value)
               break
             default:
               res = await createAmateur(formData.value)
               break
           }
           btnLoading.value = false
           if (res.code === 0) {
             ElMessage({
               type: 'success',
               message: '创建/更改成功'
             })
           }
       })
}

// 返回按钮
const back = () => {
    router.go(-1)
}

</script>

<style>
</style>
