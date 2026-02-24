import service from '@/utils/request'
// @Tags Video
// @Summary 创建视频表
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body model.Video true "创建视频表"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"创建成功"}"
// @Router /video/createVideo [post]
export const createVideo = (data) => {
  return service({
    url: '/video/createVideo',
    method: 'post',
    data
  })
}

// @Tags Video
// @Summary 删除视频表
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body model.Video true "删除视频表"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"删除成功"}"
// @Router /video/deleteVideo [delete]
export const deleteVideo = (params) => {
  return service({
    url: '/video/deleteVideo',
    method: 'delete',
    params
  })
}

// @Tags Video
// @Summary 批量删除视频表
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body request.IdsReq true "批量删除视频表"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"删除成功"}"
// @Router /video/deleteVideo [delete]
export const deleteVideoByIds = (params) => {
  return service({
    url: '/video/deleteVideoByIds',
    method: 'delete',
    params
  })
}

// @Tags Video
// @Summary 更新视频表
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body model.Video true "更新视频表"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"更新成功"}"
// @Router /video/updateVideo [put]
export const updateVideo = (data) => {
  return service({
    url: '/video/updateVideo',
    method: 'put',
    data
  })
}

// @Tags Video
// @Summary 用id查询视频表
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data query model.Video true "用id查询视频表"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"查询成功"}"
// @Router /video/findVideo [get]
export const findVideo = (params) => {
  return service({
    url: '/video/findVideo',
    method: 'get',
    params
  })
}

// @Tags Video
// @Summary 分页获取视频表列表
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data query request.PageInfo true "分页获取视频表列表"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"获取成功"}"
// @Router /video/getVideoList [get]
export const getVideoList = (params) => {
  return service({
    url: '/video/getVideoList',
    method: 'get',
    params
  })
}

// @Tags Video
// @Summary 不需要鉴权的视频表接口
// @Accept application/json
// @Produce application/json
// @Param data query cinemaReq.VideoSearch true "分页获取视频表列表"
// @Success 200 {object} response.Response{data=object,msg=string} "获取成功"
// @Router /video/getVideoPublic [get]
export const getVideoPublic = () => {
  return service({
    url: '/video/getVideoPublic',
    method: 'get',
  })
}

// @Tags Video
// @Summary 发布视频
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body request.IdsReq true "发布视频"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"发布成功"}"
// @Router /video/publicVideo [post]
export const publicVideo = (data) => {
  return service({
    url: '/video/publicVideo',
    method: 'post',
    data
  })
}

// @Tags Video
// @Summary 合成视频
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body object true "合成视频参数" {ent_id=string,vod_name=string,vod_play_url=string}
// @Success 200 {string} string "{"success":true,"data":{},"msg":"合成成功"}"
// @Router /video/composeVideo [post]
export const composeVideo = (data) => {
  return service({
    url: '/video/composeVideo',
    method: 'post',
    data
  })
}
