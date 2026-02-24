
<template>
  <div>
    <div class="gva-search-box">
      <el-form ref="elSearchFormRef" :inline="true" :model="searchInfo" class="demo-form-inline" @keyup.enter="onSubmit">

        <el-form-item label="应用" prop="app">
          <el-tree-select v-model="searchInfo.app" placeholder="请选择应用" :data="appOptions" style="width:200px" filterable :clearable="true" check-strictly></el-tree-select>
        </el-form-item>


      <el-form-item label="创建日期" prop="createdAtRange">
      <template #label>
        <span>
          创建日期
          <el-tooltip content="搜索范围是开始日期（包含）至结束日期（不包含）">
            <el-icon><QuestionFilled /></el-icon>
          </el-tooltip>
        </span>
      </template>

      <el-date-picker
            v-model="searchInfo.createdAtRange"
            class="!w-380px"
            type="datetimerange"
            range-separator="至"
            start-placeholder="开始时间"
            end-placeholder="结束时间"
          />
       </el-form-item>

        <template v-if="showAllQuery">
          <!-- 将需要控制显示状态的查询条件添加到此范围内 -->
        </template>

        <el-form-item>
          <el-button type="primary" icon="search" @click="onSubmit">查询</el-button>
          <el-button icon="refresh" @click="onReset">重置</el-button>
          <el-button link type="primary" icon="arrow-down" @click="showAllQuery=true" v-if="!showAllQuery">展开</el-button>
          <el-button link type="primary" icon="arrow-up" @click="showAllQuery=false" v-else>收起</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div class="gva-table-box">
        <div class="gva-btn-list">
            <el-button  type="primary" icon="plus" @click="openDialog()">新增</el-button>
            <el-button  icon="delete" style="margin-left: 10px;" :disabled="!multipleSelection.length" @click="onDelete">删除</el-button>
          <el-tooltip
            :content="!multipleSelection.length ? '请先选择要发布的视频' : (!isVideoIdPrefixSame ? '选择的视频ID前6位不一致，无法发布。请选择相同系列的视频。' : '')"
            :disabled="isVideoIdPrefixSame && multipleSelection.length > 0"
            placement="top"
          >
            <el-button  type="primary" icon="suitcase" :disabled="isPublishDisabled" @click="compose()">合成</el-button>
          </el-tooltip>
        </div>

        <el-table
        ref="multipleTable"
        style="width: 100%"
        tooltip-effect="dark"
        :data="tableData"
        row-key="ID"
        @selection-change="handleSelectionChange"
        >
        <el-table-column type="selection" width="55" />


            <el-table-column align="left" label="视频ID" prop="video_id" width="120" />

            <el-table-column align="left" label="剧名" prop="vod_name" width="120" />

          <el-table-column align="left" label="应用" prop="app" width="120">
            <template #default="scope">
              {{ filterDict(scope.row.app,appOptions) }}
            </template>
          </el-table-column>

            <el-table-column align="left" label="语言" prop="vod_lang" width="120">
    <template #default="scope">
    {{ filterDict(scope.row.vod_lang,languageOptions) }}
    </template>
</el-table-column>

            <el-table-column align="left" label="总集数" prop="vod_total" width="80" />

            <el-table-column align="left" label="集数" prop="vod_serial" width="60" />

            <el-table-column align="left" label="切片" prop="vod_cutters" width="60" />

            <el-table-column align="left" label="更新时间" prop="vod_time" width="120" />

        <el-table-column align="left" label="操作" fixed="right" :min-width="appStore.operateMinWith">
            <template #default="scope">
            <el-button  type="primary" link class="table-button" @click="getDetails(scope.row)"><el-icon style="margin-right: 5px"><InfoFilled /></el-icon>查看</el-button>
            <el-button  type="primary" link icon="edit" class="table-button" @click="updateAmateurFunc(scope.row)">编辑</el-button>
            <el-button   type="primary" link icon="delete" @click="deleteRow(scope.row)">删除</el-button>
              <el-button v-if="scope.row.status >= 2" type="primary" link icon="video-play" @click="playVideo(scope.row, 'pre')">预览</el-button>
              <el-button v-if="scope.row.status >= 2" type="primary" link icon="promotion" @click="publicChipsFunc(scope.row)">发布</el-button>
              <el-button v-if="scope.row.status >= 3" type="primary" link icon="video-play" @click="playVideo(scope.row, 'pro')">播放</el-button>
            </template>
        </el-table-column>
        </el-table>
        <div class="gva-pagination">
            <el-pagination
            layout="total, sizes, prev, pager, next, jumper"
            :current-page="page"
            :page-size="pageSize"
            :page-sizes="[10, 30, 50, 100]"
            :total="total"
            @current-change="handleCurrentChange"
            @size-change="handleSizeChange"
            />
        </div>
    </div>
    <el-drawer destroy-on-close :size="appStore.drawerSize" v-model="dialogFormVisible" :show-close="false" :before-close="closeDialog">
       <template #header>
              <div class="flex justify-between items-center">
                <span class="text-lg">{{type==='create'?'新增':'编辑'}}</span>
                <div>
                  <el-button :loading="btnLoading" type="primary" @click="enterDialog">确 定</el-button>
                  <el-button @click="closeDialog">取 消</el-button>
                </div>
              </div>
            </template>

          <el-form :model="formData" label-position="top" ref="elFormRef" :rules="rule" label-width="80px">
            <el-form-item label="应用:" prop="app">
              <el-tree-select v-model="formData.app" placeholder="请选择应用" :data="appOptions" style="width:100%" filterable :clearable="true" check-strictly></el-tree-select>
            </el-form-item>

            <el-form-item label="视频ID:" prop="video_id">
    <el-input v-model="formData.video_id" :clearable="true" disabled placeholder="自动生成" />
</el-form-item>

            <el-form-item label="剧名:" prop="vod_name">
    <el-input v-model="formData.vod_name" :clearable="true" placeholder="请输入剧名" />
</el-form-item>
            <el-form-item label="语言:" prop="vod_lang">
    <el-tree-select v-model="formData.vod_lang" placeholder="请选择语言" :data="languageOptions" style="width:100%" filterable :clearable="true" check-strictly></el-tree-select>
</el-form-item>

            <el-form-item label="总集数:" prop="vod_total">
    <el-input v-model="formData.vod_total" :clearable="true" placeholder="请输入总集数" />
</el-form-item>
            <el-form-item label="集数:" prop="vod_serial">
    <el-input v-model.number="formData.vod_serial" :clearable="true" placeholder="请输入序列号" />
</el-form-item>

            <el-form-item label="视频文件:" prop="video_file">
              <ResumableVideoUpload
                v-model="formData.video_file"
                :video-id="formData.video_id"
                :vod-name="formData.vod_name"
                :vod-serial="formData.vod_serial"
                @on-success="handleVideoUploadSuccess"
                @on-error="handleVideoUploadError"
              />
            </el-form-item>

          </el-form>
    </el-drawer>

    <el-drawer destroy-on-close :size="appStore.drawerSize" v-model="detailShow" :show-close="true" :before-close="closeDetailShow" title="查看">
            <el-descriptions :column="1" border>
                    <el-descriptions-item label="视频ID">
    {{ detailForm.video_id }}
</el-descriptions-item>
                    <el-descriptions-item label="剧名">
    {{ detailForm.vod_name }}
</el-descriptions-item>
                    <el-descriptions-item label="语言">
    {{ detailForm.vod_lang }}
</el-descriptions-item>
                    <el-descriptions-item label="应用">
    {{ filterDict(detailForm.app,appOptions) }}
</el-descriptions-item>
                    <el-descriptions-item label="总集数">
    {{ detailForm.vod_total }}
</el-descriptions-item>
                    <el-descriptions-item label="集数">
    {{ detailForm.vod_serial }}
</el-descriptions-item>
                    <el-descriptions-item label="切片">
    {{ detailForm.vod_cutters }}
</el-descriptions-item>
                    <el-descriptions-item label="更新时间">
    {{ detailForm.vod_time }}
</el-descriptions-item>
                    <el-descriptions-item label="添加时间">
    {{ detailForm.vod_time_add }}
</el-descriptions-item>
            </el-descriptions>
        </el-drawer>

    <el-drawer destroy-on-close :size="appStore.drawerSize" v-model="publishDialogVisible" :show-close="false" :before-close="closePublishDialog">
       <template #header>
              <div class="flex justify-between items-center">
                <span class="text-lg">合成</span>
                <div>
                  <el-button :loading="publishBtnLoading" type="primary" @click="confirmPublish">确 定</el-button>
                  <el-button @click="closePublishDialog">取 消</el-button>
                </div>
              </div>
            </template>

          <el-form :model="composeFormData" label-position="top" ref="publishFormRef" label-width="80px">
            <el-form-item label="应用:" prop="app">
              <el-tree-select v-model="composeFormData.app" placeholder="请选择应用" :data="appOptions" style="width:100%" filterable :clearable="true" check-strictly></el-tree-select>
            </el-form-item>

            <el-form-item label="发行号:" prop="ent_id">
              <el-input v-model="composeFormData.ent_id" :clearable="true" placeholder="自动生成" />
            </el-form-item>

            <el-form-item label="剧名:" prop="vod_name">
              <el-input v-model="composeFormData.vod_name" :clearable="true" placeholder="请输入剧名" />
            </el-form-item>

            <el-form-item label="播放地址:" prop="vod_play_url">
              <el-input
                v-model="composeFormData.vod_play_url"
                type="textarea"
                :rows="6"
                :clearable="true"
                placeholder="自动生成"
              />
            </el-form-item>
          </el-form>
    </el-drawer>

  </div>
</template>

<script setup>
import {
  createAmateur,
  deleteAmateur,
  deleteAmateurByIds,
  updateAmateur,
  findAmateur,
  getAmateurList,
  getVideoID,
  publicChips
} from '@/api/cinema/amateur'
import { composeVideo } from '@/api/cinema/video'

// 全量引入格式化工具 请按需保留
import { getDictFunc, formatDate, formatBoolean, filterDict ,filterDataSource, returnArrImg, onDownloadFile } from '@/utils/format'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref, reactive, watch, computed } from 'vue'
import { useAppStore } from "@/pinia"
import ResumableVideoUpload from '@/components/upload/resumableVideo.vue'




defineOptions({
    name: 'Amateur'
})

// 提交按钮loading
const btnLoading = ref(false)
const appStore = useAppStore()

// 控制更多查询条件显示/隐藏状态
const showAllQuery = ref(false)

// 自动化生成的字典（可能为空）以及字段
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
            video_file: '',
        })



// 验证规则
const rule = reactive({
})

const elFormRef = ref()
const elSearchFormRef = ref()

// =========== 表格控制部分 ===========
const page = ref(1)
const total = ref(0)
const pageSize = ref(10)
const tableData = ref([])
const searchInfo = ref({
  app: ''
})
const cutterPlayUrl = ref('')
const streamPlayUrl = ref('')
// 重置
const onReset = () => {
  // 重置时保持 app 的默认值（第一个选项）
  const defaultApp = appOptions.value && appOptions.value.length > 0 ? getFirstValue(appOptions.value) : ''
  searchInfo.value = {
    createdAtRange: undefined,
    app: defaultApp
  }
  getTableData()
}

// 搜索
const onSubmit = () => {
  elSearchFormRef.value?.validate(async(valid) => {
    if (!valid) return
    page.value = 1
    getTableData()
  })
}

// 分页
const handleSizeChange = (val) => {
  pageSize.value = val
  getTableData()
}

// 修改页面容量
const handleCurrentChange = (val) => {
  page.value = val
  getTableData()
}

// 查询
const getTableData = async() => {
  const table = await getAmateurList({ page: page.value, pageSize: pageSize.value, ...searchInfo.value })
  if (table.code === 0) {
    tableData.value = table.data.list
    total.value = table.data.total
    page.value = table.data.page
    pageSize.value = table.data.pageSize
    cutterPlayUrl.value = table.data.cutterPlayUrl
    streamPlayUrl.value = table.data.streamPlayUrl
  }
}

getTableData()

// ============== 表格控制部分结束 ===============

// 获取字典树形数据的第一个值（递归查找）
const getFirstValue = (options) => {
  if (!options || options.length === 0) return ''
  const firstOption = options[0]
  // 如果有 value 字段，返回 value；否则返回 label
  if (firstOption.value !== undefined && firstOption.value !== null) {
    return firstOption.value
  }
  // 如果有 children，递归查找第一个子项
  if (firstOption.children && firstOption.children.length > 0) {
    return getFirstValue(firstOption.children)
  }
  return ''
}

// 获取需要的字典 可能为空 按需保留
const setOptions = async () =>{
    languageOptions.value = await getDictFunc('language')
    appOptions.value = await getDictFunc('app')
    // 设置 app 默认值为第一个选项
    if (appOptions.value && appOptions.value.length > 0) {
      const defaultApp = getFirstValue(appOptions.value)
      if (defaultApp) {
        searchInfo.value.app = defaultApp
      }
    }
    // 字典加载完成后执行查询
    getTableData()
}

// 获取需要的字典 可能为空 按需保留
setOptions()


// 多选数据
const multipleSelection = ref([])
// 多选
const handleSelectionChange = (val) => {
    multipleSelection.value = val
}

// 检查所有选中视频的 video_id 前 6 位是否一致
const isVideoIdPrefixSame = computed(() => {
  if (!multipleSelection.value || multipleSelection.value.length === 0) {
    return true // 没有选择时返回 true，让按钮禁用
  }

  const videoIds = multipleSelection.value
    .filter(item => item.video_id)
    .map(item => {
      if (item.video_id.length >= 6) {
        return item.video_id.substring(0, 6)
      }
      return item.video_id
    })

  if (videoIds.length === 0) {
    return false // 没有有效的 video_id
  }

  // 检查是否所有前 6 位都相同
  const firstSixChars = videoIds[0]
  return videoIds.every(id => id === firstSixChars)
})

// 发布按钮是否禁用
const isPublishDisabled = computed(() => {
  return !multipleSelection.value.length || !isVideoIdPrefixSame.value
})

// 删除行
const deleteRow = (row) => {
    ElMessageBox.confirm('确定要删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
            deleteAmateurFunc(row)
        })
    }

// 多选删除
const onDelete = async() => {
  ElMessageBox.confirm('确定要删除吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async() => {
      const IDs = []
      if (multipleSelection.value.length === 0) {
        ElMessage({
          type: 'warning',
          message: '请选择要删除的数据'
        })
        return
      }
      multipleSelection.value &&
        multipleSelection.value.map(item => {
          IDs.push(item.ID)
        })
      const res = await deleteAmateurByIds({ IDs })
      if (res.code === 0) {
        ElMessage({
          type: 'success',
          message: '删除成功'
        })
        if (tableData.value.length === IDs.length && page.value > 1) {
          page.value--
        }
        getTableData()
      }
      })
    }

// 行为控制标记（弹窗内部需要增还是改）
const type = ref('')

// 更新行
const updateAmateurFunc = async(row) => {
    const res = await findAmateur({ ID: row.ID })
    type.value = 'update'
    if (res.code === 0) {
        formData.value = res.data
        // 编辑时使用已有的 video_id，不需要重新获取
        dialogFormVisible.value = true
    }
}


// 删除行
const deleteAmateurFunc = async (row) => {
    const res = await deleteAmateur({ ID: row.ID })
    if (res.code === 0) {
        ElMessage({
                type: 'success',
                message: '删除成功'
            })
            if (tableData.value.length === 1 && page.value > 1) {
            page.value--
        }
        getTableData()
    }
}

// 弹窗控制标记
const dialogFormVisible = ref(false)

// 发布弹窗控制标记
const publishDialogVisible = ref(false)
const publishBtnLoading = ref(false)
const publishFormRef = ref()
const composeFormData = ref({
  app: '',
  ent_id: '',
  vod_name: '',
  vod_play_url: ''
})

// 获取视频ID
const fetchVideoID = async () => {
  try {
    const params = {}
    // 如果有剧名，则传递 video_name 参数
    if (formData.value.vod_name) {
      params.vod_name = formData.value.vod_name
    }
    const res = await getVideoID(params)
    if (res.code === 0) {
      // 处理不同的返回格式：可能是字符串、对象或对象中的字段
      if (typeof res.data === 'string') {
        formData.value.video_id = res.data
      } else if (res.data?.video_id) {
        formData.value.video_id = res.data.video_id
      } else if (res.data) {
        formData.value.video_id = res.data
      }
    } else {
      ElMessage.error('获取视频ID失败：' + (res.msg || '未知错误'))
    }
  } catch (error) {
    console.error('获取视频ID失败:', error)
    ElMessage.error('获取视频ID失败')
  }
}

// 打开弹窗
const openDialog = async () => {
    type.value = 'create'
    dialogFormVisible.value = true
    // 新增时获取最新的视频ID
    await fetchVideoID()
}

// 关闭弹窗
const closeDialog = () => {
    dialogFormVisible.value = false
    formData.value = {
        video_id: '',
        vod_name: '',
        vod_lang: '',
        app: '',
        vod_total: '',
        vod_serial: undefined,
        vod_cutters: undefined,
        vod_time: undefined,
        vod_time_add: undefined,
        video_file: '',
        }
}

// 视频上传成功回调
const handleVideoUploadSuccess = (data) => {
  formData.value.video_file = data.filePath
  ElMessage.success('视频上传成功')
}

// 视频上传失败回调
const handleVideoUploadError = (error) => {
  console.error('视频上传失败:', error)
}
// 弹窗确定
const enterDialog = async () => {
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
                closeDialog()
                getTableData()
              }
      })
}

const detailForm = ref({})

// 查看详情控制标记
const detailShow = ref(false)


// 打开详情弹窗
const openDetailShow = () => {
  detailShow.value = true
}


// 打开详情
const getDetails = async (row) => {
  // 打开弹窗
  const res = await findAmateur({ ID: row.ID })
  if (res.code === 0) {
    detailForm.value = res.data
    openDetailShow()
  }
}


// 关闭详情弹窗
const closeDetailShow = () => {
  detailShow.value = false
  detailForm.value = {}
}

  // 播放视频
const playVideo = (row, channel) => {
  if (!row.video_id) {
    ElMessage.error('视频ID不存在')
    return
  }
  // 拼接 playUrl + video_id
  let fullPlayUrl = cutterPlayUrl.value + row.video_id
  if(channel === "pro"){
    fullPlayUrl = streamPlayUrl.value.replace('%s', row.video_id)
  }

  // 在新窗口打开
  window.open(fullPlayUrl, '_blank')
}

// 发布视频切片
const publicChipsFunc = async (row) => {
  if (!row.video_id) {
    ElMessage.error('视频ID不存在')
    return
  }

  try {
    ElMessageBox.confirm('确定要发布该视频的切片吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(async () => {
      const res = await publicChips({ video_id: row.video_id })
      if (res.code === 0) {
        ElMessage.success('发布成功')
        getTableData()
      } else {
        ElMessage.error(res.msg || '发布失败')
      }
    }).catch(() => {
      // 用户取消操作
    })
  } catch (error) {
    console.error('发布切片失败:', error)
    ElMessage.error('发布失败')
  }
}

// 发布
const compose = () => {
  if (!multipleSelection.value || multipleSelection.value.length === 0) {
    ElMessage.warning('请先选择要发布的视频')
    return
  }

  // 检查所有选中视频的 video_id 前 6 位是否一致
  const videoIds = multipleSelection.value
    .filter(item => item.video_id)
    .map(item => {
      if (item.video_id.length >= 6) {
        return item.video_id.substring(0, 6)
      }
      return item.video_id
    })

  if (videoIds.length === 0) {
    ElMessage.error('选中的视频中没有有效的视频ID')
    return
  }

  // 检查是否所有前 6 位都相同
  const firstSixChars = videoIds[0]
  const allSame = videoIds.every(id => id === firstSixChars)

  if (!allSame) {
    ElMessage.error('选择的视频ID前6位不一致，无法发布。请选择相同系列的视频。')
    return
  }

  // 按 vod_serial 排序
  const sortedSelections = [...multipleSelection.value].sort((a, b) => {
    const serialA = a.vod_serial || 0
    const serialB = b.vod_serial || 0
    return serialA - serialB
  })

  // 获取第一个视频的信息
  const firstVideo = sortedSelections[0]

  // 生成 ent_id（video_id 的前 6 位）
  let entId = ''
  if (firstVideo.video_id && firstVideo.video_id.length >= 6) {
    entId = firstVideo.video_id.substring(0, 6)
  } else if (firstVideo.video_id) {
    entId = firstVideo.video_id
  }

  // 获取剧名（使用第一个视频的剧名）
  const vodName = firstVideo.vod_name || ''

  // 生成 vod_play_url
  const playUrlParts = []
  sortedSelections.forEach((item) => {
    if (item.video_id && item.vod_serial !== undefined && item.vod_serial !== null) {
      const serial = item.vod_serial
      const videoUrl = cutterPlayUrl.value ? (cutterPlayUrl.value + item.video_id) : `https://bf.jisuziyuanbf.com/play/${item.video_id}`
      playUrlParts.push(`第${serial}集$${videoUrl}`)
    }
  })
  const vodPlayUrl = playUrlParts.join('#')

  // 获取应用（使用第一个视频的应用）
  const app = firstVideo.app || ''

  // 填充表单数据
  composeFormData.value = {
    app: app,
    ent_id: entId,
    vod_name: vodName,
    vod_play_url: vodPlayUrl
  }

  // 打开发布抽屉
  publishDialogVisible.value = true
}

// 确认发布
const confirmPublish = async () => {
  publishBtnLoading.value = true
  try {
    const param = {
      "app": composeFormData.value.app,
      "entId": composeFormData.value.ent_id,
      "vodName": composeFormData.value.vod_name,
      "vodPlayUrl": composeFormData.value.vod_play_url
    }
    const res = await composeVideo(param)
    if (res.code === 0) {
      ElMessage.success('合成成功')
      closePublishDialog()
      getTableData()
    } else {
      ElMessage.error(res.msg || '合成失败')
    }
  } catch (error) {
    console.error('合成视频失败:', error)
    ElMessage.error('合成失败')
  } finally {
    publishBtnLoading.value = false
  }
}

// 关闭发布抽屉
const closePublishDialog = () => {
  publishDialogVisible.value = false
  composeFormData.value = {
    app: '',
    ent_id: '',
    vod_name: '',
    vod_play_url: ''
  }
}

// 监听 vod_name 的变化，当变化时获取最新的 videoID（仅在新增模式下）
watch(
  () => formData.value.vod_name,
  (newVal, oldVal) => {
    // 只在新增模式下，且弹窗打开时，vod_name 有值且发生变化时获取新的 videoID
    // oldVal !== undefined 确保不是初始化时的触发
    if (type.value === 'create' && dialogFormVisible.value && newVal && oldVal !== undefined && newVal !== oldVal) {
      fetchVideoID()
    }
  }
)

</script>

<style>

</style>
