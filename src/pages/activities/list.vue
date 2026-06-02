<template>
  <view class="acts-page">
    <!-- 顶部 -->
    <view class="acts-header">
      <text class="ah-title">精彩活动</text>
      <text class="ah-sub">丰富的音乐交流活动</text>
    </view>

    <!-- 骨架屏 -->
    <view v-if="loading" class="acts-grid">
      <view v-for="i in 4" :key="i" class="skeleton-act-card">
        <view class="skeleton" style="width:100%;height:240rpx;border-radius:16rpx;" />
        <view class="skeleton" style="width:70%;height:28rpx;margin-top:16rpx;" />
        <view class="skeleton" style="width:50%;height:22rpx;margin-top:8rpx;" />
      </view>
    </view>

    <!-- 活动列表 -->
    <view v-else-if="activities.length > 0" class="acts-grid">
      <view
        v-for="(item, i) in activities"
        :key="item._id"
        :class="['act-card', 'card', `stagger-${(i % 4) + 1}`, 'animate-slideUp']"
        @click="goDetail(item)"
      >
        <view class="act-cover-wrap">
          <image class="act-cover" :src="item.cover_image" mode="aspectFill" />
          <view v-if="item.is_new" class="act-badge tag-dark tag">新活动</view>
        </view>
        <view class="act-info">
          <text class="act-name line-clamp-1">{{ item.title }}</text>
          <text class="act-desc line-clamp-1">{{ item.description }}</text>
          <view class="act-meta">
            <text class="text-xs text-muted">点击查看详情</text>
            <AppIcon name="chevron-right" size="sm" color="muted" />
          </view>
        </view>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty-state">
      <view class="empty-icon-wrap">
        <AppIcon name="calendar" size="lg" color="muted" />
      </view>
      <text class="empty-title">暂无活动</text>
      <text class="empty-desc">精彩活动即将上线，敬请期待</text>
    </view>

    <view class="safe-bottom"></view>

    
  </view>
</template>

<script setup>
import { ref } from "vue"
import { onShow, onPullDownRefresh } from "@dcloudio/uni-app"
import AppIcon from "@/components/common/AppIcon.vue"
import { getDB } from "@/utils/cloud"

const activities = ref([])
const loading = ref(true)

const placeholderImages = [
  "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&h=320&fit=crop",
  "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=320&fit=crop"
]

onShow(() => { loadActivities() })
onPullDownRefresh(() => { loadActivities().finally(() => uni.stopPullDownRefresh()) })

async function loadActivities() {
  loading.value = true
  try {
    const db = getDB()
    if (!db) { activities.value = []; return }
    const res = await db.collection("activities").where({ is_active: true }).orderBy("sort_order", "asc").get()
    activities.value = res.data.map((a, i) => ({ ...a, cover_image: a.cover_image || placeholderImages[i % 2], is_new: i < 2 && !a.cover_image }))
  } catch (e) { console.error("[Activities] 加载失败:", e) }
  finally { loading.value = false }
}

function goDetail(item) {
  if (!item.link_url) return
  uni.navigateTo({ url: item.link_url, fail: () => { uni.showToast({ title: "即将上线", icon: "none" }) } })
}
</script>

<style lang="scss" scoped>
.acts-page {
  min-height: 100vh; background: $bg-page;
}

.acts-header {
  padding: $spacing-8 $spacing-8 $spacing-6;
  background: $bg-card; border-bottom: 1px solid $border-light;
}
.ah-title {
  display: block; font-size: $font-2xl; font-weight: $font-bold;
  color: $text-primary; letter-spacing: 2rpx;
}
.ah-sub {
  display: block; font-size: $font-xs; color: $text-muted; margin-top: 4rpx;
}

.acts-grid {
  padding: $spacing-6; display: grid;
  grid-template-columns: repeat(2, 1fr); gap: $spacing-4;
}

.act-card {
  overflow: hidden;
  &:active { box-shadow: $shadow-card-hover; transform: translateY(-2rpx); }
}

.act-cover-wrap {
  position: relative; overflow: hidden;
}
.act-cover {
  width: 100%; height: 240rpx; display: block;
}
.act-badge {
  position: absolute; top: $spacing-3; left: $spacing-3;
}

.act-info {
  padding: $spacing-4 $spacing-4 $spacing-5;
}
.act-name {
  font-size: $font-md; font-weight: $font-semibold; color: $text-primary;
}
.act-desc {
  display: block; font-size: $font-xs; color: $text-muted; margin-top: 4rpx;
}
.act-meta {
  display: flex; align-items: center; justify-content: space-between;
  margin-top: $spacing-4; padding-top: $spacing-3;
  border-top: 1px solid $border-light;
}

.skeleton-act-card {
  padding: 0;
}

.safe-bottom { padding-bottom: calc(140rpx + env(safe-area-inset-bottom)); }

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
