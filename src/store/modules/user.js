import { defineStore } from 'pinia'
import { wxLogin, getUserInfo } from '@/api/auth'

export const useUserStore = defineStore('user', {
  state: () => ({
    openid: '',
    userInfo: null,
    isLoggedIn: false,
    loading: false
  }),

  getters: {
    nickname: (state) => state.userInfo?.nickName || '微信用户',
    avatar:   (state) => state.userInfo?.avatarUrl || '',
    phone:    (state) => state.userInfo?.phone || '',
    role:     (state) => state.userInfo?.role || 'student'
  },

  actions: {
    /**
     * 微信登录 — 通过云函数 uni-auth
     */
    async wxLogin() {
      this.loading = true
      try {
        // 1. wx.login 获取 code
        const loginRes = await new Promise((resolve, reject) => {
          wx.login({ success: resolve, fail: reject })
        })

        if (!loginRes.code) {
          uni.showToast({ title: '获取登录凭证失败', icon: 'none' })
          return { success: false }
        }

        // 2. 调用云函数 uni-auth 换取 openid
        const res = await wxLogin(loginRes.code)

        if (!res.success) {
          uni.showToast({ title: res.message || '登录失败', icon: 'none' })
          return { success: false, message: res.message }
        }

        const { openid, isNew } = res.data
        this.openid = openid
        this.isLoggedIn = true
        uni.setStorageSync('openid', openid)

        // 3. 获取用户信息
        await this.fetchUserInfo()

        return { success: true, isNew }

      } catch (err) {
        console.error('[UserStore] 登录失败:', err)
        uni.showToast({ title: '登录失败，请重试', icon: 'none' })
        return { success: false }
      } finally {
        this.loading = false
      }
    },

    /**
     * 获取用户信息（通过云函数）
     */
    async fetchUserInfo() {
      if (!this.openid) return
      try {
        const res = await getUserInfo()
        if (res.success) {
          this.userInfo = res.data
        }
      } catch (err) {
        console.error('[UserStore] 获取用户信息失败:', err)
      }
    },

    /**
     * 更新用户信息
     */
    async updateProfile(data) {
      if (!this.openid) return false
      try {
        const { updateUserInfo } = await import('@/api/auth')
        const res = await updateUserInfo(data)
        if (res.success) {
          this.userInfo = { ...this.userInfo, ...data }
          return true
        }
        return false
      } catch (err) {
        console.error('[UserStore] 更新失败:', err)
        return false
      }
    },

    /**
     * 检查登录状态
     */
    checkLoginStatus() {
      const openid = uni.getStorageSync('openid')
      if (openid) {
        this.openid = openid
        this.isLoggedIn = true
        // 异步加载用户信息
        this.fetchUserInfo()
        return true
      }
      return false
    },

    /**
     * 退出登录
     */
    logout() {
      this.openid = ''
      this.userInfo = null
      this.isLoggedIn = false
      uni.removeStorageSync('openid')
    }
  },

  persist: {
    key: 'user-store',
    storage: {
      getItem: (key) => uni.getStorageSync(key),
      setItem: (key, value) => uni.setStorageSync(key, value)
    },
    pick: ['openid', 'isLoggedIn']
  }
})
