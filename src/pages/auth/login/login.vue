<template>
  <view class="login-page" :style="{ paddingTop: statusBarHeight + 'px' }">
    <!-- 背景装饰 -->
    <view class="bg-decoration">
      <view class="bg-circle bg-circle-1"></view>
      <view class="bg-circle bg-circle-2"></view>
    </view>

    <!-- 主内容 -->
    <view class="login-content">
      <!-- Logo & 标题 -->
      <view class="login-header animate-slideUp">
        <view class="logo-icon">
          <text class="logo-char">艺</text>
        </view>
        <text class="app-name">艺百艺音乐</text>
        <text class="app-slogan">发现优质音乐教育</text>
      </view>

      <!-- 登录按钮区域 -->
      <view class="login-action animate-slideUp stagger-2">
        <button
          class="wechat-login-btn"
          :loading="loading"
          :disabled="loading"
          @click="handleLogin"
        >
          <view class="btn-wechat-icon" v-if="!loading"></view>
          <text class="btn-text">{{ loading ? '登录中...' : '微信一键登录' }}</text>
        </button>

        <text class="login-tip">
          登录即表示同意<text class="link">《用户协议》</text>和<text class="link">《隐私政策》</text>
        </text>
      </view>
    </view>

    <!-- 底部品牌 -->
    <view class="login-footer">
      <text class="footer-text">艺百艺音乐 v1.0</text>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
const loading = ref(false)
const statusBarHeight = ref(20)
onMounted(() => { try { statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight || 20 } catch(e) {} })

const handleLogin = async () => {
  if (loading.value) return
  loading.value = true

  const res = await userStore.wxLogin()

  loading.value = false

  if (res.success) {
    // 新用户跳转首页，旧用户也跳首页
    uni.switchTab({ url: '/pages/index/index' })
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background: $bg-page;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

/* 背景装饰 */
.bg-decoration {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.bg-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.04;
}

.bg-circle-1 {
  width: 600rpx;
  height: 600rpx;
  background: $color-gold;
  top: -200rpx;
  right: -150rpx;
}

.bg-circle-2 {
  width: 400rpx;
  height: 400rpx;
  background: $primary;
  bottom: 10%;
  left: -100rpx;
}

/* 主内容 */
.login-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 $spacing-8;
}

/* 头部 */
.login-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 120rpx;
}

.logo-icon {
  width: 140rpx;
  height: 140rpx;
  background: linear-gradient(135deg, $primary 0%, $color-black-light 100%);
  border-radius: $radius-3xl;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12rpx 40rpx rgba(0, 0, 0, 0.2);
  margin-bottom: $spacing-8;
}

.logo-char {
  font-size: 72rpx;
  color: $color-gold;
  font-weight: $font-bold;
}

.app-name {
  font-size: $font-2xl;
  font-weight: $font-bold;
  color: $text-primary;
  letter-spacing: 4rpx;
}

.app-slogan {
  font-size: $font-sm;
  color: $text-muted;
  margin-top: $spacing-3;
  letter-spacing: 2rpx;
}

/* 登录按钮 */
.login-action {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.wechat-login-btn {
  width: 100%;
  max-width: 560rpx;
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $spacing-3;
  background: $primary;
  border-radius: $radius-full;
  border: 1px solid $border-gold;
  box-shadow:
    0 4px 14px rgba(0, 0, 0, 0.25),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
  transition: all 0.4s $ease-in-out;
  padding: 0;

  &::after {
    display: none; /* 去掉微信 button 默认边框 */
  }

  &:active {
    transform: scale(0.97);
    box-shadow:
      0 8px 30px rgba(0, 0, 0, 0.3),
      0 0 20px rgba(212, 175, 55, 0.2);
  }

  &[disabled] {
    opacity: 0.7;
  }
}

.btn-wechat-icon {
  width: 40rpx; height: 32rpx;
  background: $text-white;
  border-radius: 4rpx;
  position: relative;
  // WeChat bubble logo using CSS
  &::before {
    content: ''; position: absolute;
    width: 50%; height: 50%;
    border: 3rpx solid $color-black;
    border-radius: 4rpx 4rpx 4rpx 2rpx;
    top: 20%; left: 25%;
  }
}

.btn-text {
  font-size: $font-lg;
  font-weight: $font-semibold;
  color: $text-white;
  letter-spacing: 2rpx;
}

.login-tip {
  font-size: $font-xs;
  color: $text-muted;
  margin-top: $spacing-8;
  text-align: center;
  line-height: 1.8;

  .link {
    color: $color-gold;
  }
}

/* 底部 */
.login-footer {
  padding: $spacing-8 $spacing-8;
  padding-bottom: calc($spacing-8 + env(safe-area-inset-bottom));
  text-align: center;
}

.footer-text {
  font-size: $font-xs;
  color: $text-placeholder;
}
</style>
