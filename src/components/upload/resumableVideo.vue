<template>
  <div class="resumable-video-upload">
    <el-form-item label="视频文件:" prop="video_file">
      <div class="upload-container">
        <div class="button-container">
          <div class="file-upload-btn" @click="inputChange">
            <el-icon><Upload /></el-icon>
            <span>选择视频文件</span>
            <input
              v-show="false"
              ref="fileInput"
              type="file"
              accept="video/*"
              @change="choseFile"
            />
          </div>
          <el-button
            :disabled="!file || limitFileSize || uploading"
            type="primary"
            :loading="uploading"
            @click="startUpload"
          >
            {{ uploading ? '上传中...' : '开始上传' }}
          </el-button>
          <el-button
            v-if="file && percentage > 0 && percentage < 100"
            type="warning"
            @click="pauseUpload"
          >
            暂停
          </el-button>
        </div>
        <div class="el-upload__tip">支持断点续传，请上传视频文件（建议不超过2G）</div>
        
        <!-- 文件信息显示 -->
        <div v-if="file" class="file-info">
          <div class="file-item">
            <el-icon class="file-icon"><VideoPlay /></el-icon>
            <div class="file-details">
              <div class="file-name">{{ file.name }}</div>
              <div class="file-size">{{ formatFileSize(file.size) }}</div>
              <el-progress
                :percentage="percentage"
                :status="uploadStatus"
                :stroke-width="8"
                style="margin-top: 8px;"
              />
              <div v-if="percentage === 100 && uploadStatus === 'success'" class="success-info">
                <el-icon><Check /></el-icon>
                <span>上传成功</span>
                <span v-if="fileUrl" class="file-url">{{ fileUrl }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-form-item>
  </div>
</template>

<script setup>
import SparkMD5 from 'spark-md5'
import {
  findFile,
  breakpointContinueFinish,
  removeChunk,
  breakpointContinue
} from '@/api/breakpoint'
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Upload, VideoPlay, Check } from '@element-plus/icons-vue'

defineOptions({
  name: 'ResumableVideoUpload'
})

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  maxSize: {
    type: Number,
    default: 2 * 1024 * 1024 * 1024 // 默认2G
  },
  videoId: {
    type: String,
    default: ''
  },
  vodName: {
    type: String,
    default: ''
  },
  vodSerial: {
    type: [String, Number],
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'on-success', 'on-error'])

const file = ref(null)
const fileMd5 = ref('')
const formDataList = ref([])
const waitUpLoad = ref([])
const waitNum = ref(0)
const limitFileSize = ref(false)
const percentage = ref(0)
const uploading = ref(false)
const uploadStatus = ref('')
const fileUrl = ref('')
const fileInput = ref(null)
const isPaused = ref(false)

// 格式化文件大小
const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

// 选择文件
const inputChange = () => {
  fileInput.value?.dispatchEvent(new MouseEvent('click'))
}

// 处理文件选择
const choseFile = async (e) => {
  if (!e.target.files.length) {
    return
  }
  
  const fileInput = e.target.files[0]
  
  // 验证文件类型
  if (!fileInput.type.startsWith('video/')) {
    ElMessage.error('请选择视频文件')
    return
  }
  
  // 验证文件大小
  if (fileInput.size > props.maxSize) {
    ElMessage.error(`文件大小不能超过 ${formatFileSize(props.maxSize)}`)
    limitFileSize.value = true
    return
  }
  
  limitFileSize.value = false
  file.value = fileInput
  percentage.value = 0
  uploadStatus.value = ''
  fileUrl.value = ''
  isPaused.value = false
  
  // 计算文件MD5并切片
  const fileR = new FileReader()
  fileR.readAsArrayBuffer(file.value)
  
  fileR.onload = async (e) => {
    try {
      const blob = e.target.result
      const spark = new SparkMD5.ArrayBuffer()
      spark.append(blob)
      fileMd5.value = spark.end()
      
      // 文件切片（每片1MB）
      const FileSliceCap = 1 * 1024 * 1024
      let start = 0
      let end = 0
      let i = 0
      formDataList.value = []
      
      while (end < file.value.size) {
        start = i * FileSliceCap
        end = Math.min((i + 1) * FileSliceCap, file.value.size)
        const fileSlice = file.value.slice(start, end)
        
        const formData = new window.FormData()
        formData.append('fileMd5', fileMd5.value)
        formData.append('file', fileSlice)
        formData.append('chunkNumber', i)
        formData.append('fileName', file.value.name)
        // 如果有 video_id，则添加到 FormData 中
        if (props.videoId) {
          formData.append('video_id', props.videoId)
        }
        // 如果有 vod_name，则添加到 FormData 中
        if (props.vodName) {
          formData.append('vod_name', props.vodName)
        }
        // 如果有 vod_serial，则添加到 FormData 中
        if (props.vodSerial !== undefined && props.vodSerial !== null && props.vodSerial !== '') {
          formData.append('vod_serial', String(props.vodSerial))
        }
        
        formDataList.value.push({ key: i, formData })
        i++
      }
      
      // 查询已上传的切片
      const params = {
        fileName: file.value.name,
        fileMd5: fileMd5.value,
        chunkTotal: formDataList.value.length
      }
      
      const res = await findFile(params)
      const finishList = res.data.file.ExaFileChunk || []
      const IsFinish = res.data.file.IsFinish
      
      if (IsFinish) {
        // 秒传
        waitUpLoad.value = []
        percentage.value = 100
        uploadStatus.value = 'success'
        fileUrl.value = res.data.filePath || ''
        ElMessage.success('文件已秒传!')
        emit('update:modelValue', fileUrl.value)
        emit('on-success', { filePath: fileUrl.value, fileName: file.value.name })
      } else {
        // 断点续传：找出需要上传的切片
        waitUpLoad.value = formDataList.value.filter((all) => {
          return !finishList.some((fi) => fi.FileChunkNumber === all.key)
        })
        waitNum.value = waitUpLoad.value.length
        
        if (waitUpLoad.value.length === 0) {
          // 所有切片都已上传，直接合成
          await finishUpload()
        } else {
          ElMessage.info(`检测到 ${formDataList.value.length - waitUpLoad.value.length} 个切片已上传，可继续上传`)
        }
      }
    } catch (error) {
      ElMessage.error('文件处理失败：' + error.message)
      emit('on-error', error)
    }
  }
  
  fileR.onerror = () => {
    ElMessage.error('文件读取失败')
    emit('on-error', new Error('文件读取失败'))
  }
}

// 开始上传
const startUpload = async () => {
  if (!file.value) {
    ElMessage.warning('请先选择文件')
    return
  }
  
  if (percentage.value === 100) {
    ElMessage.success('上传已完成!')
    return
  }
  
  if (waitUpLoad.value.length === 0) {
    await finishUpload()
    return
  }
  
  isPaused.value = false
  uploading.value = true
  uploadStatus.value = ''
  sliceFile()
}

// 暂停上传
const pauseUpload = () => {
  isPaused.value = true
  uploading.value = false
  ElMessage.info('已暂停上传，可稍后继续')
}

// 上传切片
const sliceFile = () => {
  if (isPaused.value) {
    return
  }
  
  waitUpLoad.value.forEach((item) => {
    if (isPaused.value) {
      return
    }
    
    item.formData.append('chunkTotal', formDataList.value.length)
    // 确保 video_id 是最新的（如果 video_id 已存在，删除后重新添加）
    if (item.formData.has('video_id')) {
      item.formData.delete('video_id')
    }
    if (props.videoId) {
      item.formData.append('video_id', props.videoId)
    }
    // 确保 vod_name 是最新的
    if (item.formData.has('vod_name')) {
      item.formData.delete('vod_name')
    }
    if (props.vodName) {
      item.formData.append('vod_name', props.vodName)
    }
    // 确保 vod_serial 是最新的
    if (item.formData.has('vod_serial')) {
      item.formData.delete('vod_serial')
    }
    if (props.vodSerial !== undefined && props.vodSerial !== null && props.vodSerial !== '') {
      item.formData.append('vod_serial', String(props.vodSerial))
    }
    const fileR = new FileReader()
    const fileF = item.formData.get('file')
    fileR.readAsArrayBuffer(fileF)
    
    fileR.onload = (e) => {
      if (isPaused.value) {
        return
      }
      
      const spark = new SparkMD5.ArrayBuffer()
      spark.append(e.target.result)
      item.formData.append('chunkMd5', spark.end())
      upLoadFileSlice(item)
    }
  })
}

// 上传单个切片
const upLoadFileSlice = async (item) => {
  if (isPaused.value) {
    return
  }
  
  try {
    const fileRe = await breakpointContinue(item.formData)
    if (fileRe.code !== 0) {
      ElMessage.error('切片上传失败')
      uploading.value = false
      uploadStatus.value = 'exception'
      emit('on-error', new Error('切片上传失败'))
      return
    }
    
    waitNum.value--
    
    if (waitNum.value === 0) {
      // 所有切片上传完成，合成文件
      await finishUpload()
    }
  } catch (error) {
    ElMessage.error('上传失败：' + error.message)
    uploading.value = false
    uploadStatus.value = 'exception'
    emit('on-error', error)
  }
}

// 完成上传
const finishUpload = async () => {
  try {
    const params = {
      fileName: file.value.name,
      fileMd5: fileMd5.value
    }
    // 如果有 video_id，则添加到参数中
    if (props.videoId) {
      params.video_id = props.videoId
    }
    // 如果有 vod_name，则添加到参数中
    if (props.vodName) {
      params.vod_name = props.vodName
    }
    // 如果有 vod_serial，则添加到参数中
    if (props.vodSerial !== undefined && props.vodSerial !== null && props.vodSerial !== '') {
      params.vod_serial = props.vodSerial
    }
    
    const res = await breakpointContinueFinish(params)
    if (res.code === 0) {
      fileUrl.value = res.data.filePath || ''
      percentage.value = 100
      uploadStatus.value = 'success'
      uploading.value = false
      
      ElMessage.success('上传成功')
      
      // 删除缓存切片
      try {
        await removeChunk({
          fileName: file.value.name,
          fileMd5: fileMd5.value,
          filePath: fileUrl.value
        })
      } catch (error) {
        console.warn('清理切片缓存失败', error)
      }
      
      emit('update:modelValue', fileUrl.value)
      emit('on-success', { filePath: fileUrl.value, fileName: file.value.name })
    } else {
      throw new Error(res.msg || '文件合成失败')
    }
  } catch (error) {
    ElMessage.error('上传完成但文件合成失败：' + error.message)
    uploadStatus.value = 'exception'
    uploading.value = false
    emit('on-error', error)
  }
}

// 监听上传进度
watch(
  () => waitNum.value,
  () => {
    if (formDataList.value.length > 0) {
      percentage.value = Math.floor(
        ((formDataList.value.length - waitNum.value) / formDataList.value.length) * 100
      )
    }
  }
)

// 重置组件
const reset = () => {
  file.value = null
  fileMd5.value = ''
  formDataList.value = []
  waitUpLoad.value = []
  waitNum.value = 0
  percentage.value = 0
  uploading.value = false
  uploadStatus.value = ''
  fileUrl.value = ''
  isPaused.value = false
  limitFileSize.value = false
}

defineExpose({
  reset
})
</script>

<style lang="scss" scoped>
.resumable-video-upload {
  .upload-container {
    width: 100%;
  }
  
  .button-container {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 10px;
  }
  
  .file-upload-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    background-color: #409eff;
    color: #fff;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.3s;
    font-size: 14px;
    
    &:hover {
      background-color: #66b1ff;
    }
    
    input {
      display: none;
    }
  }
  
  .el-upload__tip {
    font-size: 12px;
    color: #909399;
    margin-bottom: 15px;
  }
  
  .file-info {
    margin-top: 15px;
  }
  
  .file-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px;
    background-color: #f5f7fa;
    border-radius: 4px;
    border: 1px solid #e4e7ed;
  }
  
  .file-icon {
    font-size: 24px;
    color: #409eff;
    margin-top: 2px;
  }
  
  .file-details {
    flex: 1;
    min-width: 0;
  }
  
  .file-name {
    font-size: 14px;
    color: #303133;
    font-weight: 500;
    margin-bottom: 4px;
    word-break: break-all;
  }
  
  .file-size {
    font-size: 12px;
    color: #909399;
    margin-bottom: 8px;
  }
  
  .success-info {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 8px;
    font-size: 12px;
    color: #67c23a;
    
    .file-url {
      color: #409eff;
      text-decoration: underline;
      cursor: pointer;
      word-break: break-all;
    }
  }
}
</style>

