
<template>
  <div>
    <div class="gva-search-box">
      <el-form ref="elSearchFormRef" :inline="true" :model="searchInfo" class="demo-form-inline" @keyup.enter="onSubmit">
        <el-form-item label="应用" prop="app">
  <el-tree-select v-model="searchInfo.app" placeholder="请选择应用" :data="appOptions" style="width:200px" filterable :clearable="true" check-strictly></el-tree-select>
</el-form-item>


            <el-form-item label="编号" prop="vodId">
  <el-input v-model.number="searchInfo.vodId" placeholder="搜索条件" />
</el-form-item>

            <el-form-item label="剧名" prop="vodName">
  <el-input v-model="searchInfo.vodName" placeholder="搜索条件" />
</el-form-item>

            <el-form-item label="分类" prop="vodClass">
  <el-input v-model="searchInfo.vodClass" placeholder="搜索条件" />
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
            <el-button  type="primary" icon="promotion" :disabled="!multipleSelection.length" @click="publishVideo()">发布</el-button>
            <el-button  icon="delete" style="margin-left: 10px;" :disabled="!multipleSelection.length" @click="onDelete">删除</el-button>

        </div>
        <el-table
        ref="multipleTable"
        style="width: 100%"
        tooltip-effect="dark"
        :data="tableData"
        row-key="vodId"
        @selection-change="handleSelectionChange"
        >
        <el-table-column type="selection" width="55" />

            <el-table-column align="left" label="编号" prop="vodId" width="120" />

            <el-table-column align="left" label="剧名" prop="vodName" width="300" />

            <el-table-column align="left" label="应用" prop="app" width="120">
    <template #default="scope">
      {{ filterDict(scope.row.app,appOptions) }}
    </template>
</el-table-column>

            <el-table-column align="left" label="状态" prop="vodStatus" width="120">
    <template #default="scope">{{ formatBoolean(scope.row.vodStatus) }}</template>
</el-table-column>

            <el-table-column align="left" label="分类" prop="vodClass" width="120" />




            <el-table-column align="left" label="语言" prop="vodLang" width="120" />

            <el-table-column align="left" label="年份" prop="vodYear" width="120" />

            <el-table-column align="left" label="更新时间" prop="vodTime" width="200">
    <template #default="scope">{{ formatDateTime(scope.row.vodTime) }}</template>
</el-table-column>

        <el-table-column align="left" label="操作" fixed="right" :min-width="appStore.operateMinWith">
            <template #default="scope">
            <el-button  type="primary" link class="table-button" @click="getDetails(scope.row)"><el-icon style="margin-right: 5px"><InfoFilled /></el-icon>查看</el-button>
            <el-button  type="primary" link icon="edit" class="table-button" @click="updateVideoFunc(scope.row)">编辑</el-button>
            <el-button   type="primary" link icon="delete" @click="deleteRow(scope.row)">删除</el-button>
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
          </el-form>
    </el-drawer>

    <el-drawer destroy-on-close :size="appStore.drawerSize" v-model="detailShow" :show-close="true" :before-close="closeDetailShow" title="查看">
            <el-descriptions :column="1" border>
                    <el-descriptions-item label="编号">
    {{ detailForm.vodId }}
</el-descriptions-item>
                    <el-descriptions-item label="类型编号">
    {{ detailForm.typeId }}
</el-descriptions-item>
                    <el-descriptions-item label="子类型编号">
    {{ detailForm.typeId1 }}
</el-descriptions-item>
                    <el-descriptions-item label="分组编号">
    {{ detailForm.groupId }}
</el-descriptions-item>
                    <el-descriptions-item label="剧名">
    {{ detailForm.vodName }}
</el-descriptions-item>
                    <el-descriptions-item label="副标题">
    {{ detailForm.vodSub }}
</el-descriptions-item>
                    <el-descriptions-item label="英文名">
    {{ detailForm.vodEn }}
</el-descriptions-item>
                    <el-descriptions-item label="状态">
    {{ detailForm.vodStatus }}
</el-descriptions-item>
                    <el-descriptions-item label="首字母">
    {{ detailForm.vodLetter }}
</el-descriptions-item>
                    <el-descriptions-item label="颜色">
    {{ detailForm.vodColor }}
</el-descriptions-item>
                    <el-descriptions-item label="标签">
    {{ detailForm.vodTag }}
</el-descriptions-item>
                    <el-descriptions-item label="分类">
    {{ detailForm.vodClass }}
</el-descriptions-item>
                    <el-descriptions-item label="应用">
    {{ filterDict(detailForm.app,appOptions) }}
</el-descriptions-item>
                    <el-descriptions-item label="封面">
    {{ detailForm.vodPic }}
</el-descriptions-item>
                    <el-descriptions-item label="缩略图">
    {{ detailForm.vodPicThumb }}
</el-descriptions-item>
                    <el-descriptions-item label="海报">
    {{ detailForm.vodPicSlide }}
</el-descriptions-item>
                    <el-descriptions-item label="截图">
    {{ detailForm.vodPicScreenshot }}
</el-descriptions-item>
                    <el-descriptions-item label="演员">
    {{ detailForm.vodActor }}
</el-descriptions-item>
                    <el-descriptions-item label="导演">
    {{ detailForm.vodDirector }}
</el-descriptions-item>
                    <el-descriptions-item label="编剧">
    {{ detailForm.vodWriter }}
</el-descriptions-item>
                    <el-descriptions-item label="幕后人员">
    {{ detailForm.vodBehind }}
</el-descriptions-item>
                    <el-descriptions-item label="剧情简介">
    <RichView v-model="detailForm.vodBlurb" />
</el-descriptions-item>
                    <el-descriptions-item label="备注">
    {{ detailForm.vodRemarks }}
</el-descriptions-item>
                    <el-descriptions-item label="发行日期">
    {{ detailForm.vodPubdate }}
</el-descriptions-item>
                    <el-descriptions-item label="总集数">
    {{ detailForm.vodTotal }}
</el-descriptions-item>
                    <el-descriptions-item label="连载状态">
    {{ detailForm.vodSerial }}
</el-descriptions-item>
                    <el-descriptions-item label="电视台">
    {{ detailForm.vodTv }}
</el-descriptions-item>
                    <el-descriptions-item label="更新日">
    {{ detailForm.vodWeekday }}
</el-descriptions-item>
                    <el-descriptions-item label="地区">
    {{ detailForm.vodArea }}
</el-descriptions-item>
                    <el-descriptions-item label="语言">
    {{ detailForm.vodLang }}
</el-descriptions-item>
                    <el-descriptions-item label="年份">
    {{ detailForm.vodYear }}
</el-descriptions-item>
                    <el-descriptions-item label="版本">
    {{ detailForm.vodVersion }}
</el-descriptions-item>
                    <el-descriptions-item label="状态">
    {{ detailForm.vodState }}
</el-descriptions-item>
                    <el-descriptions-item label="作者">
    {{ detailForm.vodAuthor }}
</el-descriptions-item>
                    <el-descriptions-item label="跳转">
    {{ detailForm.vodJumpurl }}
</el-descriptions-item>
                    <el-descriptions-item label="模板">
    {{ detailForm.vodTpl }}
</el-descriptions-item>
                    <el-descriptions-item label="播放模板">
    {{ detailForm.vodTplPlay }}
</el-descriptions-item>
                    <el-descriptions-item label="下载模板">
    {{ detailForm.vodTplDown }}
</el-descriptions-item>
                    <el-descriptions-item label="是否完结">
    {{ detailForm.vodIsend }}
</el-descriptions-item>
                    <el-descriptions-item label="是否锁定">
    {{ detailForm.vodLock }}
</el-descriptions-item>
                    <el-descriptions-item label="等级">
    {{ detailForm.vodLevel }}
</el-descriptions-item>
                    <el-descriptions-item label="版权">
    {{ detailForm.vodCopyright }}
</el-descriptions-item>
                    <el-descriptions-item label="积分">
    {{ detailForm.vodPoints }}
</el-descriptions-item>
                    <el-descriptions-item label="播放积分">
    {{ detailForm.vodPointsPlay }}
</el-descriptions-item>
                    <el-descriptions-item label="下载积分">
    {{ detailForm.vodPointsDown }}
</el-descriptions-item>
                    <el-descriptions-item label="总点击量">
    {{ detailForm.vodHits }}
</el-descriptions-item>
                    <el-descriptions-item label="日点击量">
    {{ detailForm.vodHitsDay }}
</el-descriptions-item>
                    <el-descriptions-item label="周点击量">
    {{ detailForm.vodHitsWeek }}
</el-descriptions-item>
                    <el-descriptions-item label="月点击量">
    {{ detailForm.vodHitsMonth }}
</el-descriptions-item>
                    <el-descriptions-item label="单集时长">
    {{ detailForm.vodDuration }}
</el-descriptions-item>
                    <el-descriptions-item label="顶数">
    {{ detailForm.vodUp }}
</el-descriptions-item>
                    <el-descriptions-item label="踩数">
    {{ detailForm.vodDown }}
</el-descriptions-item>
                    <el-descriptions-item label="当前评分">
    {{ detailForm.vodScore }}
</el-descriptions-item>
                    <el-descriptions-item label="总评分">
    {{ detailForm.vodScoreAll }}
</el-descriptions-item>
                    <el-descriptions-item label="评分人数">
    {{ detailForm.vodScoreNum }}
</el-descriptions-item>
                    <el-descriptions-item label="更新时间">
    {{ detailForm.vodTime }}
</el-descriptions-item>
                    <el-descriptions-item label="添加时间">
    {{ detailForm.vodTimeAdd }}
</el-descriptions-item>
                    <el-descriptions-item label="点击时间">
    {{ detailForm.vodTimeHits }}
</el-descriptions-item>
                    <el-descriptions-item label="制作时间">
    {{ detailForm.vodTimeMake }}
</el-descriptions-item>
                    <el-descriptions-item label="试看集数">
    {{ detailForm.vodTrysee }}
</el-descriptions-item>
                    <el-descriptions-item label="豆瓣ID">
    {{ detailForm.vodDoubanId }}
</el-descriptions-item>
                    <el-descriptions-item label="豆瓣评分">
    {{ detailForm.vodDoubanScore }}
</el-descriptions-item>
                    <el-descriptions-item label="重定向URL">
    {{ detailForm.vodReurl }}
</el-descriptions-item>
                    <el-descriptions-item label="相关影视">
    {{ detailForm.vodRelVod }}
</el-descriptions-item>
                    <el-descriptions-item label="相关文章">
    {{ detailForm.vodRelArt }}
</el-descriptions-item>
                    <el-descriptions-item label="密码">
    {{ detailForm.vodPwd }}
</el-descriptions-item>
                    <el-descriptions-item label="密码页URL">
    {{ detailForm.vodPwdUrl }}
</el-descriptions-item>
                    <el-descriptions-item label="播放密码">
    {{ detailForm.vodPwdPlay }}
</el-descriptions-item>
                    <el-descriptions-item label="播放页URL">
    {{ detailForm.vodPwdPlayUrl }}
</el-descriptions-item>
                    <el-descriptions-item label="下载密码">
    {{ detailForm.vodPwdDown }}
</el-descriptions-item>
                    <el-descriptions-item label="下载密码URL">
    {{ detailForm.vodPwdDownUrl }}
</el-descriptions-item>
                    <el-descriptions-item label="剧情介绍">
    <RichView v-model="detailForm.vodContent" />
</el-descriptions-item>
                    <el-descriptions-item label="播放来源">
    {{ detailForm.vodPlayFrom }}
</el-descriptions-item>
                    <el-descriptions-item label="播放服务器">
    {{ detailForm.vodPlayServer }}
</el-descriptions-item>
                    <el-descriptions-item label="播放说明">
    {{ detailForm.vodPlayNote }}
</el-descriptions-item>
                    <el-descriptions-item label="播放地址">
    <RichView v-model="detailForm.vodPlayUrl" />
</el-descriptions-item>
                    <el-descriptions-item label="下载来源">
    {{ detailForm.vodDownFrom }}
</el-descriptions-item>
                    <el-descriptions-item label="下载服务器">
    {{ detailForm.vodDownServer }}
</el-descriptions-item>
                    <el-descriptions-item label="下载说明">
    {{ detailForm.vodDownNote }}
</el-descriptions-item>
                    <el-descriptions-item label="下载地址">
    {{ detailForm.vodDownUrl }}
</el-descriptions-item>
                    <el-descriptions-item label="是否有分集剧情">
    {{ detailForm.vodPlot }}
</el-descriptions-item>
                    <el-descriptions-item label="分集剧情名称">
    {{ detailForm.vodPlotName }}
</el-descriptions-item>
                    <el-descriptions-item label="分集剧情详情">
    <RichView v-model="detailForm.vodPlotDetail" />
</el-descriptions-item>
            </el-descriptions>
        </el-drawer>

  </div>
</template>

<script setup>
import {
  createVideo,
  deleteVideo,
  deleteVideoByIds,
  updateVideo,
  findVideo,
  getVideoList,
  publicVideo
} from '@/api/cinema/video'
// 富文本组件
import RichEdit from '@/components/richtext/rich-edit.vue'
import RichView from '@/components/richtext/rich-view.vue'

// 全量引入格式化工具 请按需保留
import { getDictFunc, formatDate, formatBoolean, filterDict ,filterDataSource, returnArrImg, onDownloadFile } from '@/utils/format'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref, reactive } from 'vue'
import { useAppStore } from "@/pinia"




defineOptions({
    name: 'Video'
})

// 提交按钮loading
const btnLoading = ref(false)
const appStore = useAppStore()

// 控制更多查询条件显示/隐藏状态
const showAllQuery = ref(false)

// 自动化生成的字典（可能为空）以及字段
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
const elSearchFormRef = ref()

// =========== 表格控制部分 ===========
const page = ref(1)
const total = ref(0)
const pageSize = ref(10)
const tableData = ref([])
const searchInfo = ref({})
// 重置
const onReset = () => {
  // 重置时保持 app 的默认值（第一个选项）
  const defaultApp = appOptions.value && appOptions.value.length > 0 ? getFirstValue(appOptions.value) : ''
  searchInfo.value = {
    app: defaultApp
  }
  getTableData()
}

// 搜索
const onSubmit = () => {
  elSearchFormRef.value?.validate(async(valid) => {
    if (!valid) return
    page.value = 1
    if (searchInfo.value.vodStatus === ""){
        searchInfo.value.vodStatus=null
    }
    if (searchInfo.value.vodIsend === ""){
        searchInfo.value.vodIsend=null
    }
    if (searchInfo.value.vodLock === ""){
        searchInfo.value.vodLock=null
    }
    if (searchInfo.value.vodLevel === ""){
        searchInfo.value.vodLevel=null
    }
    if (searchInfo.value.vodCopyright === ""){
        searchInfo.value.vodCopyright=null
    }
    if (searchInfo.value.vodPlot === ""){
        searchInfo.value.vodPlot=null
    }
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
  const table = await getVideoList({ page: page.value, pageSize: pageSize.value, ...searchInfo.value })
  if (table.code === 0) {
    tableData.value = table.data.list
    total.value = table.data.total
    page.value = table.data.page
    pageSize.value = table.data.pageSize
  }
}

// ============== 表格控制部分结束 ===============

// 格式化日期时间为 yyyy-MM-dd hh:mm 格式
const formatDateTime = (time) => {
  if (time !== null && time !== '' && time !== undefined) {
    // 如果是数字类型的时间戳，需要判断是秒级还是毫秒级
    let timestamp = time
    if (typeof time === 'number') {
      // 如果时间戳小于 10000000000，说明是秒级时间戳，需要转换为毫秒
      if (time < 10000000000) {
        timestamp = time * 1000
      }
    }
    const date = new Date(timestamp)
    // 检查日期是否有效
    if (isNaN(date.getTime())) {
      return ''
    }
    return date.Format('yyyy-MM-dd hh:mm')
  } else {
    return ''
  }
}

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

// 删除行
const deleteRow = (row) => {
    ElMessageBox.confirm('确定要删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
    }).then(() => {
            deleteVideoFunc(row)
        })
    }

// 发布视频
const publishVideo = async() => {
  const vodIds = []
  if (multipleSelection.value.length === 0) {
    ElMessage({
      type: 'warning',
      message: '请选择要发布的数据'
    })
    return
  }
  multipleSelection.value &&
    multipleSelection.value.map(item => {
      vodIds.push(String(item.vodId))
    })
  const res = await publicVideo({ vodIds })
  if (res.code === 0) {
    ElMessage({
      type: 'success',
      message: '发布成功'
    })
    getTableData()
  }
}

// 多选删除
const onDelete = async() => {
  ElMessageBox.confirm('确定要删除吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(async() => {
      const vodIds = []
      if (multipleSelection.value.length === 0) {
        ElMessage({
          type: 'warning',
          message: '请选择要删除的数据'
        })
        return
      }
      multipleSelection.value &&
        multipleSelection.value.map(item => {
          vodIds.push(item.vodId)
        })
      const res = await deleteVideoByIds({ vodIds })
      if (res.code === 0) {
        ElMessage({
          type: 'success',
          message: '删除成功'
        })
        if (tableData.value.length === vodIds.length && page.value > 1) {
          page.value--
        }
        getTableData()
      }
      })
    }

// 行为控制标记（弹窗内部需要增还是改）
const type = ref('')

// 更新行
const updateVideoFunc = async(row) => {
    const res = await findVideo({ vodId: row.vodId })
    type.value = 'update'
    if (res.code === 0) {
        formData.value = res.data
        dialogFormVisible.value = true
    }
}


// 删除行
const deleteVideoFunc = async (row) => {
    const res = await deleteVideo({ vodId: row.vodId })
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

// 打开弹窗
const openDialog = () => {
    type.value = 'create'
    dialogFormVisible.value = true
}

// 关闭弹窗
const closeDialog = () => {
    dialogFormVisible.value = false
    formData.value = {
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
        }
}
// 弹窗确定
const enterDialog = async () => {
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
  const res = await findVideo({ vodId: row.vodId })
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


</script>

<style>

</style>
