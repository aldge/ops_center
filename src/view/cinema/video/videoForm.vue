
<template>
  <div>
    <div class="gva-form-box">
      <el-form :model="formData" ref="elFormRef" label-position="right" :rules="rule" label-width="80px">
        <el-form-item label="编号:" prop="vodId">
    <el-input v-model.number="formData.vodId" :clearable="true" placeholder="请输入编号" />
</el-form-item>
        <el-form-item label="类型编号:" prop="typeId">
    <el-input v-model.number="formData.typeId" :clearable="true" placeholder="请输入类型编号" />
</el-form-item>
        <el-form-item label="子类型编号:" prop="typeId1">
    <el-input v-model.number="formData.typeId1" :clearable="true" placeholder="请输入子类型编号" />
</el-form-item>
        <el-form-item label="分组编号:" prop="groupId">
    <el-input v-model.number="formData.groupId" :clearable="true" placeholder="请输入分组编号" />
</el-form-item>
        <el-form-item label="剧名:" prop="vodName">
    <el-input v-model="formData.vodName" :clearable="true" placeholder="请输入剧名" />
</el-form-item>
        <el-form-item label="副标题:" prop="vodSub">
    <el-input v-model="formData.vodSub" :clearable="true" placeholder="请输入副标题" />
</el-form-item>
        <el-form-item label="英文名:" prop="vodEn">
    <el-input v-model="formData.vodEn" :clearable="true" placeholder="请输入英文名" />
</el-form-item>
        <el-form-item label="状态:" prop="vodStatus">
    <el-switch v-model="formData.vodStatus" active-color="#13ce66" inactive-color="#ff4949" active-text="是" inactive-text="否" clearable ></el-switch>
</el-form-item>
        <el-form-item label="首字母:" prop="vodLetter">
    <el-input v-model="formData.vodLetter" :clearable="true" placeholder="请输入首字母" />
</el-form-item>
        <el-form-item label="颜色:" prop="vodColor">
    <el-input v-model="formData.vodColor" :clearable="true" placeholder="请输入颜色" />
</el-form-item>
        <el-form-item label="标签:" prop="vodTag">
    <el-input v-model="formData.vodTag" :clearable="true" placeholder="请输入标签" />
</el-form-item>
        <el-form-item label="分类:" prop="vodClass">
    <el-input v-model="formData.vodClass" :clearable="true" placeholder="请输入分类" />
</el-form-item>
        <el-form-item label="应用:" prop="app">
    <el-tree-select v-model="formData.app" placeholder="请选择应用" :data="appOptions" style="width:100%" filterable :clearable="true" check-strictly></el-tree-select>
</el-form-item>
        <el-form-item label="封面:" prop="vodPic">
    <el-input v-model="formData.vodPic" :clearable="true" placeholder="请输入封面" />
</el-form-item>
        <el-form-item label="缩略图:" prop="vodPicThumb">
    <el-input v-model="formData.vodPicThumb" :clearable="true" placeholder="请输入缩略图" />
</el-form-item>
        <el-form-item label="海报:" prop="vodPicSlide">
    <el-input v-model="formData.vodPicSlide" :clearable="true" placeholder="请输入海报" />
</el-form-item>
        <el-form-item label="截图:" prop="vodPicScreenshot">
    <el-input v-model="formData.vodPicScreenshot" :clearable="true" placeholder="请输入截图" />
</el-form-item>
        <el-form-item label="演员:" prop="vodActor">
    <el-input v-model="formData.vodActor" :clearable="true" placeholder="请输入演员" />
</el-form-item>
        <el-form-item label="导演:" prop="vodDirector">
    <el-input v-model="formData.vodDirector" :clearable="true" placeholder="请输入导演" />
</el-form-item>
        <el-form-item label="编剧:" prop="vodWriter">
    <el-input v-model="formData.vodWriter" :clearable="true" placeholder="请输入编剧" />
</el-form-item>
        <el-form-item label="幕后人员:" prop="vodBehind">
    <el-input v-model="formData.vodBehind" :clearable="true" placeholder="请输入幕后人员" />
</el-form-item>
        <el-form-item label="剧情简介:" prop="vodBlurb">
    <RichEdit v-model="formData.vodBlurb"/>
</el-form-item>
        <el-form-item label="备注:" prop="vodRemarks">
    <el-input v-model="formData.vodRemarks" :clearable="true" placeholder="请输入备注" />
</el-form-item>
        <el-form-item label="发行日期:" prop="vodPubdate">
    <el-input v-model="formData.vodPubdate" :clearable="true" placeholder="请输入发行日期" />
</el-form-item>
        <el-form-item label="总集数:" prop="vodTotal">
    <el-input v-model.number="formData.vodTotal" :clearable="true" placeholder="请输入总集数" />
</el-form-item>
        <el-form-item label="连载状态:" prop="vodSerial">
    <el-input v-model="formData.vodSerial" :clearable="true" placeholder="请输入连载状态" />
</el-form-item>
        <el-form-item label="电视台:" prop="vodTv">
    <el-input v-model="formData.vodTv" :clearable="true" placeholder="请输入电视台" />
</el-form-item>
        <el-form-item label="更新日:" prop="vodWeekday">
    <el-input v-model="formData.vodWeekday" :clearable="true" placeholder="请输入更新日" />
</el-form-item>
        <el-form-item label="地区:" prop="vodArea">
    <el-input v-model="formData.vodArea" :clearable="true" placeholder="请输入地区" />
</el-form-item>
        <el-form-item label="语言:" prop="vodLang">
    <el-input v-model="formData.vodLang" :clearable="true" placeholder="请输入语言" />
</el-form-item>
        <el-form-item label="年份:" prop="vodYear">
    <el-input v-model="formData.vodYear" :clearable="true" placeholder="请输入年份" />
</el-form-item>
        <el-form-item label="版本:" prop="vodVersion">
    <el-input v-model="formData.vodVersion" :clearable="true" placeholder="请输入版本" />
</el-form-item>
        <el-form-item label="状态:" prop="vodState">
    <el-input v-model="formData.vodState" :clearable="true" placeholder="请输入状态" />
</el-form-item>
        <el-form-item label="作者:" prop="vodAuthor">
    <el-input v-model="formData.vodAuthor" :clearable="true" placeholder="请输入作者" />
</el-form-item>
        <el-form-item label="跳转:" prop="vodJumpurl">
    <el-input v-model="formData.vodJumpurl" :clearable="true" placeholder="请输入跳转" />
</el-form-item>
        <el-form-item label="模板:" prop="vodTpl">
    <el-input v-model="formData.vodTpl" :clearable="true" placeholder="请输入模板" />
</el-form-item>
        <el-form-item label="播放模板:" prop="vodTplPlay">
    <el-input v-model="formData.vodTplPlay" :clearable="true" placeholder="请输入播放模板" />
</el-form-item>
        <el-form-item label="下载模板:" prop="vodTplDown">
    <el-input v-model="formData.vodTplDown" :clearable="true" placeholder="请输入下载模板" />
</el-form-item>
        <el-form-item label="是否完结:" prop="vodIsend">
    <el-switch v-model="formData.vodIsend" active-color="#13ce66" inactive-color="#ff4949" active-text="是" inactive-text="否" clearable ></el-switch>
</el-form-item>
        <el-form-item label="是否锁定:" prop="vodLock">
    <el-switch v-model="formData.vodLock" active-color="#13ce66" inactive-color="#ff4949" active-text="是" inactive-text="否" clearable ></el-switch>
</el-form-item>
        <el-form-item label="等级:" prop="vodLevel">
    <el-switch v-model="formData.vodLevel" active-color="#13ce66" inactive-color="#ff4949" active-text="是" inactive-text="否" clearable ></el-switch>
</el-form-item>
        <el-form-item label="版权:" prop="vodCopyright">
    <el-switch v-model="formData.vodCopyright" active-color="#13ce66" inactive-color="#ff4949" active-text="是" inactive-text="否" clearable ></el-switch>
</el-form-item>
        <el-form-item label="积分:" prop="vodPoints">
    <el-input v-model.number="formData.vodPoints" :clearable="true" placeholder="请输入积分" />
</el-form-item>
        <el-form-item label="播放积分:" prop="vodPointsPlay">
    <el-input v-model.number="formData.vodPointsPlay" :clearable="true" placeholder="请输入播放积分" />
</el-form-item>
        <el-form-item label="下载积分:" prop="vodPointsDown">
    <el-input v-model.number="formData.vodPointsDown" :clearable="true" placeholder="请输入下载积分" />
</el-form-item>
        <el-form-item label="总点击量:" prop="vodHits">
    <el-input v-model.number="formData.vodHits" :clearable="true" placeholder="请输入总点击量" />
</el-form-item>
        <el-form-item label="日点击量:" prop="vodHitsDay">
    <el-input v-model.number="formData.vodHitsDay" :clearable="true" placeholder="请输入日点击量" />
</el-form-item>
        <el-form-item label="周点击量:" prop="vodHitsWeek">
    <el-input v-model.number="formData.vodHitsWeek" :clearable="true" placeholder="请输入周点击量" />
</el-form-item>
        <el-form-item label="月点击量:" prop="vodHitsMonth">
    <el-input v-model.number="formData.vodHitsMonth" :clearable="true" placeholder="请输入月点击量" />
</el-form-item>
        <el-form-item label="单集时长:" prop="vodDuration">
    <el-input v-model="formData.vodDuration" :clearable="true" placeholder="请输入单集时长" />
</el-form-item>
        <el-form-item label="顶数:" prop="vodUp">
    <el-input v-model.number="formData.vodUp" :clearable="true" placeholder="请输入顶数" />
</el-form-item>
        <el-form-item label="踩数:" prop="vodDown">
    <el-input v-model.number="formData.vodDown" :clearable="true" placeholder="请输入踩数" />
</el-form-item>
        <el-form-item label="当前评分:" prop="vodScore">
    <el-input-number v-model="formData.vodScore" style="width:100%" :precision="2" :clearable="true" />
</el-form-item>
        <el-form-item label="总评分:" prop="vodScoreAll">
    <el-input v-model.number="formData.vodScoreAll" :clearable="true" placeholder="请输入总评分" />
</el-form-item>
        <el-form-item label="评分人数:" prop="vodScoreNum">
    <el-input v-model.number="formData.vodScoreNum" :clearable="true" placeholder="请输入评分人数" />
</el-form-item>
        <el-form-item label="更新时间:" prop="vodTime">
    <el-input v-model.number="formData.vodTime" :clearable="true" placeholder="请输入更新时间" />
</el-form-item>
        <el-form-item label="添加时间:" prop="vodTimeAdd">
    <el-input v-model.number="formData.vodTimeAdd" :clearable="true" placeholder="请输入添加时间" />
</el-form-item>
        <el-form-item label="点击时间:" prop="vodTimeHits">
    <el-input v-model.number="formData.vodTimeHits" :clearable="true" placeholder="请输入点击时间" />
</el-form-item>
        <el-form-item label="制作时间:" prop="vodTimeMake">
    <el-input v-model.number="formData.vodTimeMake" :clearable="true" placeholder="请输入制作时间" />
</el-form-item>
        <el-form-item label="试看集数:" prop="vodTrysee">
    <el-input v-model.number="formData.vodTrysee" :clearable="true" placeholder="请输入试看集数" />
</el-form-item>
        <el-form-item label="豆瓣ID:" prop="vodDoubanId">
    <el-input v-model.number="formData.vodDoubanId" :clearable="true" placeholder="请输入豆瓣ID" />
</el-form-item>
        <el-form-item label="豆瓣评分:" prop="vodDoubanScore">
    <el-input-number v-model="formData.vodDoubanScore" style="width:100%" :precision="2" :clearable="true" />
</el-form-item>
        <el-form-item label="重定向URL:" prop="vodReurl">
    <el-input v-model="formData.vodReurl" :clearable="true" placeholder="请输入重定向URL" />
</el-form-item>
        <el-form-item label="相关影视:" prop="vodRelVod">
    <el-input v-model="formData.vodRelVod" :clearable="true" placeholder="请输入相关影视" />
</el-form-item>
        <el-form-item label="相关文章:" prop="vodRelArt">
    <el-input v-model="formData.vodRelArt" :clearable="true" placeholder="请输入相关文章" />
</el-form-item>
        <el-form-item label="密码:" prop="vodPwd">
    <el-input v-model="formData.vodPwd" :clearable="true" placeholder="请输入密码" />
</el-form-item>
        <el-form-item label="密码页URL:" prop="vodPwdUrl">
    <el-input v-model="formData.vodPwdUrl" :clearable="true" placeholder="请输入密码页URL" />
</el-form-item>
        <el-form-item label="播放密码:" prop="vodPwdPlay">
    <el-input v-model="formData.vodPwdPlay" :clearable="true" placeholder="请输入播放密码" />
</el-form-item>
        <el-form-item label="播放页URL:" prop="vodPwdPlayUrl">
    <el-input v-model="formData.vodPwdPlayUrl" :clearable="true" placeholder="请输入播放页URL" />
</el-form-item>
        <el-form-item label="下载密码:" prop="vodPwdDown">
    <el-input v-model="formData.vodPwdDown" :clearable="true" placeholder="请输入下载密码" />
</el-form-item>
        <el-form-item label="下载密码URL:" prop="vodPwdDownUrl">
    <el-input v-model="formData.vodPwdDownUrl" :clearable="true" placeholder="请输入下载密码URL" />
</el-form-item>
        <el-form-item label="剧情介绍:" prop="vodContent">
    <RichEdit v-model="formData.vodContent"/>
</el-form-item>
        <el-form-item label="播放来源:" prop="vodPlayFrom">
    <el-input v-model="formData.vodPlayFrom" :clearable="true" placeholder="请输入播放来源" />
</el-form-item>
        <el-form-item label="播放服务器:" prop="vodPlayServer">
    <el-input v-model="formData.vodPlayServer" :clearable="true" placeholder="请输入播放服务器" />
</el-form-item>
        <el-form-item label="播放说明:" prop="vodPlayNote">
    <el-input v-model="formData.vodPlayNote" :clearable="true" placeholder="请输入播放说明" />
</el-form-item>
        <el-form-item label="播放地址:" prop="vodPlayUrl">
    <RichEdit v-model="formData.vodPlayUrl"/>
</el-form-item>
        <el-form-item label="下载来源:" prop="vodDownFrom">
    <el-input v-model="formData.vodDownFrom" :clearable="true" placeholder="请输入下载来源" />
</el-form-item>
        <el-form-item label="下载服务器:" prop="vodDownServer">
    <el-input v-model="formData.vodDownServer" :clearable="true" placeholder="请输入下载服务器" />
</el-form-item>
        <el-form-item label="下载说明:" prop="vodDownNote">
    <el-input v-model="formData.vodDownNote" :clearable="true" placeholder="请输入下载说明" />
</el-form-item>
        <el-form-item label="下载地址:" prop="vodDownUrl">
    <el-input v-model="formData.vodDownUrl" :clearable="true" placeholder="请输入下载地址" />
</el-form-item>
        <el-form-item label="是否有分集剧情:" prop="vodPlot">
    <el-switch v-model="formData.vodPlot" active-color="#13ce66" inactive-color="#ff4949" active-text="是" inactive-text="否" clearable ></el-switch>
</el-form-item>
        <el-form-item label="分集剧情名称:" prop="vodPlotName">
    <el-input v-model="formData.vodPlotName" :clearable="true" placeholder="请输入分集剧情名称" />
</el-form-item>
        <el-form-item label="分集剧情详情:" prop="vodPlotDetail">
    <RichEdit v-model="formData.vodPlotDetail"/>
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
  createVideo,
  updateVideo,
  findVideo
} from '@/api/cinema/video'

defineOptions({
    name: 'VideoForm'
})

// 自动获取字典
import { getDictFunc } from '@/utils/format'
import { useRoute, useRouter } from "vue-router"
import { ElMessage } from 'element-plus'
import { ref, reactive } from 'vue'
// 富文本组件
import RichEdit from '@/components/richtext/rich-edit.vue'


const route = useRoute()
const router = useRouter()

// 提交按钮loading
const btnLoading = ref(false)

const type = ref('')
const appOptions = ref([])
const formData = ref({
            vodId: undefined,
            typeId: undefined,
            typeId1: undefined,
            groupId: undefined,
            vodName: '',
            vodSub: '',
            vodEn: '',
            vodStatus: false,
            vodLetter: '',
            vodColor: '',
            vodTag: '',
            vodClass: '',
            app: '',
            vodPic: '',
            vodPicThumb: '',
            vodPicSlide: '',
            vodPicScreenshot: '',
            vodActor: '',
            vodDirector: '',
            vodWriter: '',
            vodBehind: '',
            vodBlurb: '',
            vodRemarks: '',
            vodPubdate: '',
            vodTotal: undefined,
            vodSerial: '',
            vodTv: '',
            vodWeekday: '',
            vodArea: '',
            vodLang: '',
            vodYear: '',
            vodVersion: '',
            vodState: '',
            vodAuthor: '',
            vodJumpurl: '',
            vodTpl: '',
            vodTplPlay: '',
            vodTplDown: '',
            vodIsend: false,
            vodLock: false,
            vodLevel: false,
            vodCopyright: false,
            vodPoints: undefined,
            vodPointsPlay: undefined,
            vodPointsDown: undefined,
            vodHits: undefined,
            vodHitsDay: undefined,
            vodHitsWeek: undefined,
            vodHitsMonth: undefined,
            vodDuration: '',
            vodUp: undefined,
            vodDown: undefined,
            vodScore: 0,
            vodScoreAll: undefined,
            vodScoreNum: undefined,
            vodTime: undefined,
            vodTimeAdd: undefined,
            vodTimeHits: undefined,
            vodTimeMake: undefined,
            vodTrysee: undefined,
            vodDoubanId: undefined,
            vodDoubanScore: 0,
            vodReurl: '',
            vodRelVod: '',
            vodRelArt: '',
            vodPwd: '',
            vodPwdUrl: '',
            vodPwdPlay: '',
            vodPwdPlayUrl: '',
            vodPwdDown: '',
            vodPwdDownUrl: '',
            vodContent: '',
            vodPlayFrom: '',
            vodPlayServer: '',
            vodPlayNote: '',
            vodPlayUrl: '',
            vodDownFrom: '',
            vodDownServer: '',
            vodDownNote: '',
            vodDownUrl: '',
            vodPlot: false,
            vodPlotName: '',
            vodPlotDetail: '',
        })
// 验证规则
const rule = reactive({
})

const elFormRef = ref()

// 初始化方法
const init = async () => {
 // 建议通过url传参获取目标数据ID 调用 find方法进行查询数据操作 从而决定本页面是create还是update 以下为id作为url参数示例
    if (route.query.id) {
      const res = await findVideo({ ID: route.query.id })
      if (res.code === 0) {
        formData.value = res.data
        type.value = 'update'
      }
    } else {
      type.value = 'create'
    }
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
               res = await createVideo(formData.value)
               break
             case 'update':
               res = await updateVideo(formData.value)
               break
             default:
               res = await createVideo(formData.value)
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
