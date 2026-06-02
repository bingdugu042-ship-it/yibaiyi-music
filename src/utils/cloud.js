/**
 * 云开发工具类
 * CloudBase 环境连接
 */

// 云开发环境 ID
const CLOUD_ENV = 'yibaiyi-prod-d6g1bfe0z2bfba04a'

/**
 * 初始化云开发
 */
export function initCloud() {
  if (!wx.cloud) {
    console.error('[Cloud] 请使用 2.2.3 或以上的基础库以使用云能力')
    return false
  }

  try {
    wx.cloud.init({
      env: CLOUD_ENV,
      traceUser: true
    })
    console.log('[Cloud] 初始化成功, 环境:', CLOUD_ENV)
    return true
  } catch (err) {
    console.error('[Cloud] 初始化失败:', err)
    return false
  }
}

/**
 * 获取数据库引用
 */
export function getDB() {
  if (!wx.cloud) {
    console.error('[Cloud] 云能力不可用')
    return null
  }

  // 确保初始化
  try {
    wx.cloud.init({ env: CLOUD_ENV, traceUser: true })
  } catch (err) {
    // 已初始化过会报错，忽略
  }

  return wx.cloud.database()
}

/**
 * 调用云函数
 * @param {string} name - 函数名
 * @param {object} data - 参数
 */
export async function callCloudFunction(name, data = {}) {
  try {
    const res = await wx.cloud.callFunction({ name, data })
    if (res.result && res.result.code === 0) {
      return { success: true, data: res.result.data, message: res.result.message }
    }
    return {
      success: false,
      message: res.result ? res.result.message : '操作失败'
    }
  } catch (err) {
    console.error(`[Cloud] 调用云函数 ${name} 失败:`, err)
    return { success: false, message: err.message || '网络错误' }
  }
}

/**
 * 获取用户 openid（通过云函数）
 */
export async function getOpenId() {
  try {
    const res = await wx.cloud.callFunction({
      name: 'login',
      data: {}
    })
    return res.result?.openid || null
  } catch (err) {
    console.error('[Cloud] 获取openid失败:', err)
    return null
  }
}

export default { initCloud, getDB, callCloudFunction, getOpenId }
