<template>
  <view class="my-page" :style="{ paddingTop: (statusBarHeight + 44) + 'px', paddingBottom: '120rpx' }">
    <!-- 头部 -->
    <view class="my-header">
      <view class="mh-bg"></view>
      <view class="mh-content">
        <image class="mh-avatar avatar avatar-lg" :src="userStore.avatar || defaultAvatar" mode="aspectFill" />
        <text class="mh-name">{{ userStore.nickname || '微信用户' }}</text>
        <text class="mh-role">{{ roleLabel }}</text>
      </view>
    </view>

    <!-- 我的咨询 -->
    <view class="my-section">
      <view class="section-header">
        <text class="section-title">我的咨询</text>
        <text class="section-hint text-xs text-muted">咨询记录</text>
      </view>

      <view v-if="consultations.length > 0" class="menu-list card">
        <view v-for="(c, i) in consultations" :key="c._id || i" class="menu-item">
          <view class="mi-left">
            <text class="mi-title">{{ c.teacherName || c.student_name }}</text>
            <text class="mi-desc text-xs text-muted">{{ c.instrument || '' }}</text>
          </view>
          <view class="mi-right">
            <status-badge :status="c.status" />
          </view>
        </view>
      </view>

      <view v-else class="card empty-mini">
        <text class="text-sm text-muted">暂无咨询记录</text>
      </view>
    </view>

    <!-- 菜单列表 -->
    <view class="my-section">
      <view class="menu-list card">
        <view class="menu-item" @click="goNotifications">
          <view class="mi-left">
            <view class="mi-icon icon-box-dark">
              <AppIcon name="bell" size="sm" color="white" />
            </view>
            <text class="mi-title">消息通知</text>
          </view>
          <AppIcon name="chevron-right" size="sm" color="muted" />
        </view>

        <view class="menu-item" @click="goHelp">
          <view class="mi-left">
            <view class="mi-icon">
              <AppIcon name="message" size="sm" color="muted" />
            </view>
            <text class="mi-title">帮助与反馈</text>
          </view>
          <AppIcon name="chevron-right" size="sm" color="muted" />
        </view>
      </view>
    </view>

    <!-- 退出 -->
    <view class="my-section">
      <view class="logout-btn" @click="handleLogout">
        <text>退出登录</text>
      </view>
    </view>

    <view class="version-text text-xs text-muted" style="text-align:center;padding:24rpx;">
      艺百艺音乐 v1.0
    </view>

    <view class="safe-bottom"></view>

    
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
const statusBarHeight = ref(20)
import AppIcon from '@/components/common/AppIcon.vue'
import { useUserStore } from '@/store/modules/user'
import { getMyConsultations } from '@/api/consultation'

const userStore = useUserStore()
const consultations = ref([])
const defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIHJ4PSI2MCIgZmlsbD0iI0Y0RjRGNSIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iNDYiIHI9IjIwIiBmaWxsPSIjRTRFNEU3Ii8+PGVsbGlwc2UgY3g9IjYwIiBjeT0iMTAwIiByeD0iMzYiIHJ5PSIyNCIgZmlsbD0iI0U0RTRFNyIvPjwvc3ZnPg=='

const roleLabel = computed(() => {
  const map = { student: '学员', parent: '家长', teacher: '教师', admin: '管理员' }
  return map[userStore.role] || '学员'
})

const statusMap = {
  pending: '待处理',
  contacted: '已联系',
  matched: '已对接',
  rejected: '已拒绝'
}

function statusBadge(s) {
  return statusMap[s] || s
}

onMounted(async () => {
  try { statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight || 20 } catch(e) {}
  if (userStore.openid) {
    const res = await getMyConsultations(userStore.openid)
    if (res.code === 0) consultations.value = res.data.list.slice(0, 3)
  }
})

function goNotifications() {
  uni.navigateTo({ url: '/pages/notifications/list' })
}
function goHelp() {
  uni.showToast({ title: '帮助页面开发中', icon: 'none' })
}
function handleLogout() {
  uni.showModal({
    title: '提示',
    content: '确定退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        userStore.logout()
        uni.reLaunch({ url: '/pages/auth/login/login' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.my-page {
  min-height: 100vh; background: $bg-page;
}

// ===== 头部 =====
.my-header {
  position: relative; padding-top: 8rpx;
}
.mh-bg {
  position: absolute; inset: 0;
  background: linear-gradient(180deg, #27272A 0%, $bg-page 100%);
}
.mh-content {
  position: relative; z-index: 1; display: flex;
  flex-direction: column; align-items: center;
  padding: $spacing-8 $spacing-8 $spacing-10;
}
.mh-avatar {
  border: 3rpx solid rgba(255,255,255,0.3);
}
.mh-name {
  margin-top: $spacing-4; font-size: $font-xl; font-weight: $font-semibold;
  color: $text-white;
}
.mh-role {
  margin-top: 4rpx; font-size: $font-xs; color: rgba(255,255,255,0.6);
}

// ===== 区块 =====
.my-section {
  padding: $spacing-4 $spacing-6;
}

.section-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: $spacing-3; padding: 0 $spacing-2;
}
.section-title {
  font-size: $font-md; font-weight: $font-semibold; color: $text-primary;
}

// 菜单
.menu-list {
  overflow: hidden;
}
.menu-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: $spacing-6; border-bottom: 1px solid $border-light;
  &:last-child { border-bottom: none; }
  &:active { background: $bg-hover; }
}
.mi-left {
  display: flex; align-items: center; gap: $spacing-4;
}
.mi-icon {
  width: 72rpx; height: 72rpx; display: flex; align-items: center;
  justify-content: center; background: $bg-muted; border-radius: $radius-lg;
}
.mi-title {
  font-size: $font-md; color: $text-primary;
}
.mi-desc { display: block; }
.mi-right {
  display: flex; align-items: center; gap: $spacing-2;
}

.empty-mini {
  padding: $spacing-8; text-align: center;
}

// 退出
.logout-btn {
  text-align: center; padding: $spacing-6;
  background: $bg-card; border-radius: $radius-lg;
  font-size: $font-md; color: $color-error;
}

.safe-bottom { padding-bottom: 160rpx; }
</style>
