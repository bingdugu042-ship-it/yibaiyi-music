<template>
  <view class="noti-page">
    <!-- 头部操作 -->
    <view class="noti-header" v-if="notifications.length > 0">
      <view class="noti-tabs tabs-pill">
        <view
          :class="['tab-pill', { active: tab === 'all' }]"
          @click="tab = 'all'"
        >全部</view>
        <view
          :class="['tab-pill', { active: tab === 'unread' }]"
          @click="tab = 'unread'"
        >
          未读<text v-if="unreadCount > 0" class="tab-badge">{{ unreadCount }}</text>
        </view>
      </view>
      <view v-if="unreadCount > 0" class="mark-all" @click="markAllRead">
        <AppIcon name="check" size="sm" color="muted" />
        <text class="text-xs text-muted">全部已读</text>
      </view>
    </view>

    <!-- 加载 -->
    <view v-if="loading" class="noti-list">
      <view v-for="i in 5" :key="i" class="skeleton-row">
        <view class="skeleton" style="width:80rpx;height:80rpx;border-radius:50%;flex-shrink:0;" />
        <view style="flex:1;">
          <view class="skeleton" style="width:60%;height:28rpx;" />
          <view class="skeleton" style="width:80%;height:22rpx;margin-top:8rpx;" />
          <view class="skeleton" style="width:30%;height:20rpx;margin-top:8rpx;" />
        </view>
      </view>
    </view>

    <!-- 通知列表 -->
    <view v-else-if="filteredList.length > 0" class="noti-list">
      <view
        v-for="(item, i) in filteredList"
        :key="item._id"
        :class="['noti-item', { 'noti-unread': !item.is_read }]"
        @click="readItem(item)"
      >
        <view class="ni-icon-wrap" :class="getIconClass(item.type)">
          <AppIcon :name="getIcon(item.type)" size="sm" color="primary" />
        </view>
        <view class="ni-content">
          <view class="ni-top">
            <text class="ni-title" :class="{ 'font-semibold': !item.is_read }">{{ item.title }}</text>
            <view v-if="!item.is_read" class="ni-dot"></view>
          </view>
          <text class="ni-body text-sm text-secondary">{{ item.content }}</text>
          <text class="ni-time text-xs text-muted">{{ fmtTime(item.created_at) }}</text>
        </view>
      </view>

      <view class="noti-end">
        <text class="text-xs text-muted">— 没有更多了 —</text>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty-state">
      <view class="empty-icon-wrap">
        <AppIcon name="bell" size="lg" color="muted" />
      </view>
      <text class="empty-title">暂无通知</text>
      <text class="empty-desc">有新的消息会在这里显示</text>
    </view>

    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { getDB } from '@/utils/cloud'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
const loading = ref(true)
const tab = ref('all')
const notifications = ref([])

const unreadCount = computed(() => notifications.value.filter(n => !n.is_read).length)
const filteredList = computed(() => {
  if (tab.value === 'unread') return notifications.value.filter(n => !n.is_read)
  return notifications.value
})

onMounted(async () => {
  try {
    const openid = userStore.openid
    if (!openid) { loading.value = false; return }
    const db = getDB()
    if (!db) { loading.value = false; return }
    const res = await db.collection('notifications')
      .where({ user_id: openid })
      .orderBy('created_at', 'desc')
      .limit(30)
      .get()
    notifications.value = res.data
  } catch (e) {
    console.error('[Notifications] 加载失败:', e)
  } finally {
    loading.value = false
  }
})

function getIcon(type) {
  const map = { system: 'bell', booking: 'calendar', teacher: 'user', payment: 'check' }
  return map[type] || 'bell'
}
function getIconClass(type) {
  return `ni-icon-${type || 'system'}`
}

async function readItem(item) {
  if (item.is_read) return
  try {
    const db = getDB()
    await db.collection('notifications').doc(item._id).update({
      data: { is_read: true, read_at: db.serverDate() }
    })
    item.is_read = true
  } catch (e) { /* */ }
}

async function markAllRead() {
  try {
    const db = getDB()
    const ids = notifications.value.filter(n => !n.is_read).map(n => n._id)
    if (ids.length === 0) return
    // CloudBase不支持批量update by ids，逐条更新
    for (const id of ids) {
      await db.collection('notifications').doc(id).update({
        data: { is_read: true, read_at: db.serverDate() }
      })
    }
    notifications.value.forEach(n => { n.is_read = true })
    uni.showToast({ title: '已全部标记已读', icon: 'none' })
  } catch (e) {
    uni.showToast({ title: '操作失败', icon: 'none' })
  }
}

function fmtTime(d) {
  if (!d) return ''
  const now = new Date()
  const t = new Date(d)
  const diff = now - t
  if (diff < 3600000) return Math.floor(diff / 60000) + '分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + '小时前'
  if (diff < 2592000000) return Math.floor(diff / 86400000) + '天前'
  return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`
}
</script>

<style lang="scss" scoped>
.noti-page {
  min-height: 100vh; background: $bg-page;
}

.noti-header {
  display: flex; align-items: center; justify-content: space-between;
  padding: $spacing-4 $spacing-6;
  background: $bg-card; border-bottom: 1px solid $border-light;
  position: sticky; top: 0; z-index: 10;
}
.noti-tabs { flex-shrink: 0; }
.tab-badge {
  margin-left: 6rpx; padding: 2rpx 10rpx;
  background: $color-gold; color: $color-black;
  font-size: $font-xs; border-radius: $radius-full;
  font-weight: $font-semibold;
}
.mark-all {
  display: flex; align-items: center; gap: 4rpx; padding: $spacing-2 $spacing-4;
  border-radius: $radius-full;
  &:active { background: $bg-muted; }
}

.noti-list {
  padding: 0 $spacing-6;
}

.noti-item {
  display: flex; gap: $spacing-4; padding: $spacing-5 0;
  border-bottom: 1px solid $border-light;
  transition: background 0.2s;
  &:active { background: $bg-hover; margin: 0 (-$spacing-6); padding: $spacing-5 $spacing-6; }
}

.noti-unread {
  background: rgba(212, 175, 55, 0.04);
}

.ni-icon-wrap {
  width: 80rpx; height: 80rpx; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%; background: $bg-muted;
}
.ni-icon-booking { background: $color-gold-soft; }
.ni-icon-teacher { background: $color-purple-soft; }

.ni-content { flex: 1; min-width: 0; }
.ni-top {
  display: flex; align-items: center; gap: $spacing-2;
}
.ni-title {
  font-size: $font-md; color: $text-primary; flex: 1;
}
.ni-dot {
  width: 12rpx; height: 12rpx; border-radius: 50%;
  background: $color-gold; flex-shrink: 0;
}
.ni-body {
  display: block; margin-top: 4rpx; line-height: 1.5;
}
.ni-time {
  display: block; margin-top: $spacing-2;
}

.noti-end {
  text-align: center; padding: $spacing-8;
}

.skeleton-row {
  display: flex; gap: $spacing-4; padding: $spacing-5 0;
}

.safe-bottom { padding-bottom: 140rpx; }

.empty-state {
  padding: 200rpx $spacing-8; text-align: center;
  display: flex; flex-direction: column; align-items: center;
}
.empty-icon-wrap {
  width: 96rpx; height: 96rpx; display: flex; align-items: center;
  justify-content: center; background: $bg-muted; border-radius: 50%;
  margin-bottom: $spacing-6; opacity: 0.5;
}
.empty-title {
  font-size: $font-lg; font-weight: $font-semibold; color: $text-primary;
}
.empty-desc {
  font-size: $font-sm; color: $text-muted; margin-top: $spacing-2;
}
</style>
