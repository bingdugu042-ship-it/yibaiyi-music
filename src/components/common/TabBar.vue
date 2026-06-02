<template>
  <view class="tab-bar">
    <view class="tab-items">
      <view
        v-for="item in tabs"
        :key="item.path"
        :class="['tab-item', { active: currentPath === item.path }]"
        @click="switchTo(item.path)"
      >
        <view class="tab-icon-wrap">
          <AppIcon
            :name="currentPath === item.path ? item.iconActive : item.icon"
            size="sm"
            :color="currentPath === item.path ? 'gold' : 'muted'"
          />
        </view>
        <text class="tab-label">{{ item.text }}</text>
        <view v-if="currentPath === item.path" class="tab-dot"></view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import AppIcon from '@/components/common/AppIcon.vue'

const tabs = [
  { path: 'pages/index/index',       text: '首页', icon: 'music',        iconActive: 'music' },
  { path: 'pages/teachers/list',     text: '老师', icon: 'user',         iconActive: 'user' },
  { path: 'pages/activities/list',   text: '活动', icon: 'calendar',     iconActive: 'calendar' },
  { path: 'pages/my/index',          text: '我的', icon: 'user',         iconActive: 'user' }
]

const currentPath = ref('')

onMounted(() => {
  const pages = getCurrentPages()
  if (pages.length > 0) {
    currentPath.value = pages[pages.length - 1].route
  }
})

function switchTo(path) {
  if (currentPath.value === path) return
  uni.reLaunch({ url: '/' + path })
}
</script>

<style lang="scss" scoped>
.tab-bar {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  z-index: $z-tabbar;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(20rpx);
  border-top: 1px solid $border-default;
  padding-bottom: env(safe-area-inset-bottom);
}

.tab-items {
  display: flex;
  height: 100rpx;
}

.tab-item {
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2rpx;
  color: $text-muted;
  transition: all 0.25s ease;

  &.active {
    color: $primary;
  }
}

.tab-icon-wrap {
  width: 44rpx;
  height: 44rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s ease;

  .active & {
    transform: translateY(-4rpx);
  }
}

.tab-label {
  font-size: 20rpx;
  font-weight: $font-medium;
  letter-spacing: 1rpx;
}

.tab-dot {
  position: absolute;
  bottom: 4rpx;
  width: 16rpx;
  height: 4rpx;
  background: $color-gold;
  border-radius: 2rpx;
}
</style>
