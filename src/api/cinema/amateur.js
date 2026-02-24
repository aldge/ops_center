import service from '@/utils/request'
// @Tags Amateur
// @Summary 创建自制视频
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body model.Amateur true "创建自制视频"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"创建成功"}"
// @Router /amateur/createAmateur [post]
export const createAmateur = (data) => {
  return service({
    url: '/amateur/createAmateur',
    method: 'post',
    data
  })
}

// @Tags Amateur
// @Summary 删除自制视频
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body model.Amateur true "删除自制视频"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"删除成功"}"
// @Router /amateur/deleteAmateur [delete]
export const deleteAmateur = (params) => {
  return service({
    url: '/amateur/deleteAmateur',
    method: 'delete',
    params
  })
}

// @Tags Amateur
// @Summary 批量删除自制视频
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body request.IdsReq true "批量删除自制视频"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"删除成功"}"
// @Router /amateur/deleteAmateur [delete]
export const deleteAmateurByIds = (params) => {
  return service({
    url: '/amateur/deleteAmateurByIds',
    method: 'delete',
    params
  })
}

// @Tags Amateur
// @Summary 更新自制视频
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data body model.Amateur true "更新自制视频"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"更新成功"}"
// @Router /amateur/updateAmateur [put]
export const updateAmateur = (data) => {
  return service({
    url: '/amateur/updateAmateur',
    method: 'put',
    data
  })
}

// @Tags Amateur
// @Summary 用id查询自制视频
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data query model.Amateur true "用id查询自制视频"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"查询成功"}"
// @Router /amateur/findAmateur [get]
export const findAmateur = (params) => {
  return service({
    url: '/amateur/findAmateur',
    method: 'get',
    params
  })
}

// @Tags Amateur
// @Summary 分页获取自制视频列表
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data query request.PageInfo true "分页获取自制视频列表"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"获取成功"}"
// @Router /amateur/getAmateurList [get]
export const getAmateurList = (params) => {
  return service({
    url: '/amateur/getAmateurList',
    method: 'get',
    params
  })
}

// @Tags Amateur
// @Summary 不需要鉴权的自制视频接口
// @Accept application/json
// @Produce application/json
// @Param data query cinemaReq.AmateurSearch true "分页获取自制视频列表"
// @Success 200 {object} response.Response{data=object,msg=string} "获取成功"
// @Router /amateur/getAmateurPublic [get]
export const getAmateurPublic = () => {
  return service({
    url: '/amateur/getAmateurPublic',
    method: 'get',
  })
}

// @Tags Amateur
// @Summary 获取视频ID
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param vod_name query string false "视频名称"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"获取成功"}"
// @Router /amateur/getVideoID [get]
export const getVideoID = (params) => {
  return service({
    url: '/amateur/getVideoID',
    method: 'get',
    params
  })
}

// @Tags Video
// @Summary 发布切片
// @Security ApiKeyAuth
// @Accept application/json
// @Produce application/json
// @Param data query object true "发布切片参数"
// @Success 200 {string} string "{"success":true,"data":{},"msg":"发布成功"}"
// @Router /video/publicChips [get]
export const publicChips = (params) => {
  return service({
    url: '/amateur/publicChips',
    method: 'get',
    params
  })
}
