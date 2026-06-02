<script setup>
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { initCloud } from '@/utils/cloud'
import { useUserStore } from '@/store/modules/user'

let cloudReady = false

onLaunch(() => {
  console.log('[App] Launch')
  // 初始化云开发
  cloudReady = initCloud()
  // 延迟恢复登录状态，避免阻塞启动
  if (cloudReady) {
    setTimeout(() => {
      try {
        const userStore = useUserStore()
        userStore.checkLoginStatus()
      } catch (e) { console.log('[App] 登录恢复跳过:', e.message) }
    }, 500)
  }
})

onShow(() => {
  console.log('[App] Show')
})

onHide(() => {
  console.log('[App] Hide')
})
</script>

<style lang="scss">
@import '@/styles/themes/black-gold.scss';
@import '@/styles/global.scss';

/* 全局基础 */
page {
  background-color: $bg-page;
  color: $text-primary;
  font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Helvetica Neue', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-size: $font-md;
  line-height: 1.6;
}

/* 安全区域 */
.safe-bottom {
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}

/* 隐藏滚动条 */
::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
}
</style>
