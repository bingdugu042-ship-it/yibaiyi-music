/**
 * 认证相关 API — 通过云函数 uni-auth
 */

/**
 * 微信登录（通过云函数）
 */
export async function wxLogin(code) {
  try {
    const { result } = await wx.cloud.callFunction({
      name: 'uni-auth',
      data: { action: 'login', code }
    })

    if (result && result.code === 0) {
      return { success: true, data: result.data, message: result.message }
    }
    return { success: false, message: (result && result.message) || '登录失败' }
  } catch (err) {
    console.error('[API] wxLogin 失败:', err)
    return { success: false, message: err.message || '网络错误' }
  }
}

/**
 * 获取用户信息
 */
export async function getUserInfo() {
  try {
    const { result } = await wx.cloud.callFunction({
      name: 'uni-auth',
      data: { action: 'getUserInfo' }
    })

    if (result && result.code === 0) {
      return { success: true, data: result.data }
    }
    return { success: false, message: (result && result.message) || '获取失败' }
  } catch (err) {
    console.error('[API] getUserInfo 失败:', err)
    return { success: false, message: err.message || '网络错误' }
  }
}

/**
 * 更新用户信息
 */
export async function updateUserInfo(updateData) {
  try {
    const { result } = await wx.cloud.callFunction({
      name: 'uni-auth',
      data: { action: 'updateUserInfo', data: updateData }
    })

    if (result && result.code === 0) {
      return { success: true, message: result.message }
    }
    return { success: false, message: (result && result.message) || '更新失败' }
  } catch (err) {
    console.error('[API] updateUserInfo 失败:', err)
    return { success: false, message: err.message || '网络错误' }
  }
}
