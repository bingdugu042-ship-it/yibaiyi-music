<template>
  <view class="teachers-page">
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-box">
        <AppIcon name="search" size="sm" color="muted" />
        <input
          class="search-input"
          v-model="searchText"
          placeholder="搜索老师姓名"
          confirm-type="search"
          @confirm="doSearch"
        />
      </view>
    </view>

    <!-- 乐器筛选 -->
    <view class="filter-bar">
      <scroll-view scroll-x class="filter-scroll" :show-scrollbar="false">
        <view class="filter-list">
          <view
            v-for="item in filters"
            :key="item.value"
            :class="['filter-tag', { active: activeFilter === item.value }]"
            @click="doFilter(item.value)"
          >
            <text>{{ item.label }}</text>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 结果统计 -->
    <view class="result-header" v-if="!store.loading && store.list.length > 0">
      <text class="result-count">共 {{ store.total }} 位老师</text>
    </view>

    <!-- 骨架屏 -->
    <view v-if="store.loading && store.list.length === 0" class="list-body">
      <view v-for="i in 4" :key="i" class="skeleton-card">
        <view class="sk-row">
          <view class="skeleton" style="width:120rpx;height:120rpx;border-radius:20rpx;flex-shrink:0;" />
          <view class="sk-info">
            <view class="skeleton" style="width:60%;height:32rpx;" />
            <view class="skeleton" style="width:40%;height:24rpx;margin-top:8rpx;" />
            <view class="skeleton" style="width:50%;height:24rpx;margin-top:8rpx;" />
            <view class="sk-bottom">
              <view class="skeleton" style="width:80rpx;height:28rpx;" />
              <view class="skeleton" style="width:100rpx;height:36rpx;" />
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 老师列表 -->
    <view v-else-if="store.list.length > 0" class="list-body">
      <view
        v-for="(teacher, i) in store.list"
        :key="teacher._id"
        :class="['teacher-card', 'card', `stagger-${(i % 5) + 1}`, 'animate-slideUp']"
        @click="goDetail(teacher._id)"
      >
        <!-- 头像 -->
        <view class="tc-avatar-wrap">
          <image
            class="tc-avatar avatar"
            :src="teacher.avatar || defaultAvatar"
            mode="aspectFill"
          />
          <view v-if="teacher.gender" class="tc-cert">
            <AppIcon name="check" size="sm" color="gold" />
          </view>
        </view>

        <!-- 信息 -->
        <view class="tc-info">
          <view class="tc-name-row">
            <text class="tc-name">{{ teacher.name || '老师' }}</text>
            <view class="tag-gold tag">{{ teacher.teach_years || 0 }}年经验</view>
          </view>

          <text class="tc-instruments text-sm text-secondary">
            {{ formatInstruments(teacher.instruments) }}
          </text>

          <text class="tc-intro text-sm text-muted line-clamp-1" v-if="teacher.introduction">
            {{ teacher.introduction }}
          </text>

          <!-- 底部 -->
          <view class="tc-footer">
            <view class="tc-likes">
              <AppIcon name="heart" size="sm" color="muted" />
              <text class="text-xs text-muted">{{ fmtNum(teacher.like_count || 0) }}</text>
            </view>
            <view class="tc-students" v-if="teacher.student_count">
              <text class="text-xs text-muted">{{ teacher.student_count }}学员</text>
            </view>

            <view class="tc-price">
              <text class="price-num">¥{{ getMinPrice(teacher) }}</text>
              <text class="price-unit">/课时起</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 加载更多 -->
      <view v-if="store.hasMore" class="load-more" @click="loadMore">
        <text v-if="!store.loading" class="text-sm text-muted">加载更多</text>
        <text v-else class="text-sm text-muted">加载中...</text>
      </view>
      <view v-else class="load-end">
        <text class="text-xs text-muted">— 已经到底了 —</text>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty-state">
      <view class="empty-icon-wrap">
        <AppIcon name="search" size="lg" color="muted" />
      </view>
      <text class="empty-title">暂无老师</text>
      <text class="empty-desc" v-if="activeFilter || searchText">换个关键词或筛选条件试试</text>
      <text class="empty-desc" v-else>暂时还没有老师入驻，敬请期待</text>
    </view>

    <!-- 底部安全 -->
    <view class="safe-bottom"></view>

    
  </view>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { onShow, onPullDownRefresh } from "@dcloudio/uni-app"
import { useTeacherStore } from "@/store/modules/teacher"
import AppIcon from "@/components/common/AppIcon.vue"

const store = useTeacherStore()
const searchText = ref("")
const activeFilter = ref("")

const filters = [
  { label: "全部", value: "" },
  { label: "钢琴", value: "钢琴" },
  { label: "吉他", value: "吉他" },
  { label: "小提琴", value: "小提琴" },
  { label: "声乐", value: "声乐" },
  { label: "古筝", value: "古筝" },
  { label: "架子鼓", value: "架子鼓" },
  { label: "二胡", value: "二胡" },
  { label: "乐理", value: "乐理" }
]

const defaultAvatar = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgdmlld0JveD0iMCAwIDEyMCAxMjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIHJ4PSIyNCIgZmlsbD0iI0Y0RjRGNSIvPjxjaXJjbGUgY3g9IjYwIiBjeT0iNDYiIHI9IjE4IiBmaWxsPSIjRTRFNEU3Ii8+PGVsbGlwc2UgY3g9IjYwIiBjeT0iMTAwIiByeD0iMzQiIHJ5PSIyMiIgZmlsbD0iI0U0RTRFNyIvPjwvc3ZnPg=="

onMounted(() => { if (store.list.length === 0) store.fetchList({ page: 1, reset: true }) })
onShow(() => { store.refresh() })
onPullDownRefresh(() => { store.refresh().finally(() => uni.stopPullDownRefresh()) })

function doSearch() { store.search(searchText.value.trim()) }
function doFilter(val) { activeFilter.value = val; store.filterByInstrument(val) }
function loadMore() { store.loadMore() }
function goDetail(id) { uni.navigateTo({ url: "/pages/teachers/detail?id=" + id }) }
function formatInstruments(instruments) { if (!instruments) return ""; return typeof instruments === "string" ? instruments.split(",").slice(0, 3).join(" · ") : instruments.slice(0, 3).join(" · ") }
function getMinPrice(teacher) { if (teacher.course_plans && teacher.course_plans.length > 0) return Math.min(...teacher.course_plans.map(p => p.price || 0)); return 0 }
function fmtNum(n) { if (n >= 1000) return (n / 1000).toFixed(1) + "k"; return String(n) }
</script>

<style lang="scss" scoped>
.teachers-page {
  min-height: 100vh;
  background: $bg-page;
}

// ===== 搜索栏 =====
.search-bar {
  position: sticky;
  top: 0;
  z-index: 10;
  background: $bg-page;
  padding: $spacing-4 $spacing-8;
}

.search-box {
  display: flex; align-items: center; gap: $spacing-3;
  background: $bg-card; border: 1px solid $border-default;
  border-radius: $radius-xl; padding: $spacing-5 $spacing-6;
  transition: all 0.3s;
  &:focus-within { border-color: $border-gold; }
}

.search-input {
  flex: 1; background: none; border: none; outline: none;
  font-size: $font-sm; color: $text-primary;
  &::placeholder { color: $text-placeholder; }
}

// ===== 筛选 =====
.filter-bar {
  padding: 0 $spacing-8 $spacing-4;
}

.filter-scroll { white-space: nowrap; }

.filter-list {
  display: inline-flex; gap: $spacing-3;
}

.filter-tag {
  flex-shrink: 0; padding: 14rpx 32rpx;
  font-size: $font-xs; font-weight: $font-medium;
  border-radius: $radius-full;
  background: $bg-card; color: $text-secondary;
  border: 1px solid $border-default;
  transition: all 0.25s;
  &.active {
    background: $color-black; color: $text-white;
    border-color: $color-black;
  }
}

// ===== 结果 =====
.result-header {
  padding: 0 $spacing-8 $spacing-2;
}
.result-count {
  font-size: $font-xs; color: $text-muted;
}

// ===== 列表 =====
.list-body {
  padding: 0 $spacing-6;
}

.teacher-card {
  display: flex; gap: $spacing-5;
  padding: $spacing-6; margin-bottom: $spacing-4;
  background: $bg-card; border-radius: $radius-xl;
  border: 1px solid $border-default;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  transition: all 0.35s $ease-in-out;
  &:active {
    box-shadow: 0 8px 30px rgba(0,0,0,0.08); transform: translateY(-2rpx);
    border-color: $border-gold;
  }
}

.tc-avatar-wrap {
  position: relative; flex-shrink: 0;
}
.tc-avatar {
  width: 120rpx; height: 120rpx;
  border-radius: $radius-lg; border: 1px solid $border-default;
}
.tc-cert {
  position: absolute; bottom: -6rpx; right: -6rpx;
  width: 36rpx; height: 36rpx;
  background: $color-black; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
}

.tc-info {
  flex: 1; min-width: 0;
  display: flex; flex-direction: column;
}
.tc-name-row {
  display: flex; align-items: center; gap: $spacing-3;
}
.tc-name {
  font-size: $font-lg; font-weight: $font-semibold; color: $text-primary;
}
.tc-instruments {
  margin-top: 4rpx;
}
.tc-intro {
  margin-top: 8rpx;
}
.tc-footer {
  display: flex; align-items: center; gap: $spacing-4;
  margin-top: auto; padding-top: $spacing-4;
}
.tc-likes {
  display: flex; align-items: center; gap: 4rpx;
}

.tc-price {
  margin-left: auto; display: flex; align-items: baseline; gap: 2rpx;
}
.price-num {
  font-size: $font-xl; font-weight: $font-bold; color: $text-primary;
}
.price-unit {
  font-size: $font-xs; font-weight: $font-normal; color: $text-muted;
}

// ===== 骨架屏 =====
.skeleton-card {
  padding: $spacing-6; margin-bottom: $spacing-4;
  background: $bg-card; border-radius: $radius-xl;
}
.sk-row { display: flex; gap: $spacing-5; }
.sk-info {
  flex: 1; display: flex; flex-direction: column; gap: 0;
}
.sk-bottom {
  display: flex; justify-content: space-between; align-items: center;
  margin-top: auto; padding-top: $spacing-4;
}

// ===== 加载/底部 =====
.load-more {
  padding: $spacing-6; text-align: center;
}
.load-end {
  padding: $spacing-8; text-align: center;
}

// ===== 空状态 =====
.empty-state {
  padding: 160rpx $spacing-8; text-align: center; display: flex;
  flex-direction: column; align-items: center;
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

.safe-bottom { padding-bottom: calc(140rpx + env(safe-area-inset-bottom)); }
</style>
