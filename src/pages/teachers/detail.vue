<template>
  <view class="detail-page">
    <!-- 自定义导航 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-back" @click="goBack">
          <AppIcon name="chevron-right" size="md" color="white" />
        </view>
        <text class="nav-title" v-if="scrolled">{{ teacher.name }}</text>
        <view class="nav-share">
          <AppIcon name="heart" size="sm" color="white" />
        </view>
      </view>
    </view>

    <!-- 头部Banner -->
    <view class="header-banner">
      <view class="banner-bg"></view>
      <view class="banner-content">
        <!-- 头像 -->
        <view class="h-avatar-wrap">
          <image
            class="h-avatar"
            :src="teacher.avatar || defaultAvatar"
            mode="aspectFill"
          />
          <view class="h-cert-badge">
            <AppIcon name="check" size="sm" color="white" customStyle="width:24rpx;height:24rpx;" />
          </view>
        </view>

        <!-- 基本信息 -->
        <view class="h-info">
          <view class="h-name-row">
            <text class="h-name">{{ teacher.name }}</text>
            <view v-if="teacher.audit_status === 'approved'" class="tag-gold tag">已认证</view>
          </view>
          <text class="h-edu text-sm text-muted">{{ teacher.education || '' }}</text>
          <view class="h-tags">
            <view class="h-tag">
              <AppIcon name="music" size="sm" color="muted" customStyle="width:24rpx;height:24rpx;" />
              <text class="text-xs text-secondary">{{ formatInstruments(teacher.instruments) }}</text>
            </view>
            <view class="h-tag">
              <AppIcon name="clock" size="sm" color="muted" customStyle="width:24rpx;height:24rpx;" />
              <text class="text-xs text-secondary">{{ teacher.teach_years }}年教龄</text>
            </view>
            <view class="h-tag">
              <AppIcon name="map-pin" size="sm" color="muted" customStyle="width:24rpx;height:24rpx;" />
              <text class="text-xs text-secondary">{{ teacher.location || '未设置' }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 数据栏 -->
      <view class="h-stats">
        <view class="stat-item">
          <text class="stat-num">{{ teacher.student_count || 0 }}</text>
          <text class="stat-label">学员</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-num">{{ teacher.like_count || 0 }}</text>
          <text class="stat-label">获赞</text>
        </view>
        <view class="stat-divider"></view>
        <view class="stat-item">
          <text class="stat-num">{{ teacher.avgRating || '-' }}</text>
          <text class="stat-label">评分</text>
        </view>
      </view>
    </view>

    <scroll-view scroll-y class="detail-body" @scroll="onScroll">
      <!-- 个人简介 -->
      <view class="section card">
        <text class="section-title">个人简介</text>
        <text class="intro-text">{{ teacher.introduction || '暂无简介' }}</text>
      </view>

      <!-- 课程方案 -->
      <view class="section" v-if="teacher.course_plans && teacher.course_plans.length > 0">
        <text class="section-title">课程方案</text>
        <view
          v-for="(plan, i) in teacher.course_plans"
          :key="i"
          :class="['plan-card', 'card', { 'plan-selected': selectedPlan === i }]"
          @click="selectedPlan = i"
        >
          <view class="plan-info">
            <text class="plan-name">{{ plan.name }}</text>
            <text class="plan-desc text-sm text-muted" v-if="plan.desc">{{ plan.desc }}</text>
            <text class="text-xs text-muted" v-if="plan.duration">约{{ plan.duration }}分钟/课时</text>
          </view>
          <view class="plan-price">
            <text class="price-num">¥{{ plan.price }}</text>
            <text class="price-unit">/课时</text>
          </view>
        </view>
      </view>

      <!-- 资质证书 -->
      <view class="section" v-if="teacher.certificates && teacher.certificates.length > 0">
        <text class="section-title">资质证书</text>
        <scroll-view scroll-x class="cert-scroll" :show-scrollbar="false">
          <view class="cert-list">
            <image
              v-for="(cert, i) in teacher.certificates"
              :key="i"
              :src="cert"
              class="cert-image"
              mode="aspectFill"
              @click="previewCert(cert)"
            />
          </view>
        </scroll-view>
      </view>

      <!-- 视频/图片展示 -->
      <view class="section" v-if="teacher.media && teacher.media.length > 0">
        <text class="section-title">教学展示</text>
        <view class="media-grid">
          <view
            v-for="(item, i) in teacher.media"
            :key="i"
            class="media-item"
            @click="previewMedia(item)"
          >
            <image :src="item.url || item" class="media-img" mode="aspectFill" />
            <view v-if="item.type === 'video'" class="media-play-icon">
              <view class="play-triangle"></view>
            </view>
          </view>
        </view>
      </view>

      <!-- 评价 -->
      <view class="section">
        <view class="eval-header">
          <text class="section-title">学员评价</text>
          <text class="text-sm text-muted" v-if="teacher.evaluationCount">共{{ teacher.evaluationCount }}条</text>
        </view>

        <view v-if="teacher.evaluations && teacher.evaluations.length > 0">
          <view
            v-for="(ev, i) in teacher.evaluations"
            :key="ev._id || i"
            class="eval-item"
          >
            <view class="eval-top">
              <text class="eval-rating">
                <text v-for="s in 5" :key="s" :class="{ 'text-gold': s <= ev.rating, 'text-muted': s > ev.rating }">★</text>
              </text>
              <text class="text-xs text-muted">{{ ev.created_at ? formatDate(ev.created_at) : '' }}</text>
            </view>
            <text class="eval-content text-sm" v-if="ev.content">{{ ev.content }}</text>
          </view>
        </view>

        <view v-else class="eval-empty">
          <text class="text-sm text-muted">暂无评价</text>
        </view>
      </view>

      <!-- 底部占位 -->
      <view style="height: 160rpx;"></view>
    </scroll-view>

    <!-- 底部咨询栏 -->
    <view class="bottom-bar">
      <view class="bb-price">
        <text class="bb-price-label">最低</text>
        <text class="bb-price-num">¥{{ minPrice }}</text>
        <text class="bb-price-unit">/课时</text>
      </view>
      <button class="btn-cta bb-btn" @click="showConsult = true">
        咨询老师
      </button>
    </view>

    <!-- 咨询弹窗 -->
    <ConsultModal
      v-if="showConsult"
      :teacher="teacher"
      @close="showConsult = false"
      @submit="handleConsult"
    />
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import AppIcon from '@/components/common/AppIcon.vue'
import ConsultModal from '@/components/business/ConsultModal.vue'
import { getTeacherDetail } from '@/api/teacher'
import { submitConsultation } from '@/api/consultation'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
const statusBarHeight = ref(20)
const scrolled = ref(false)
const showConsult = ref(false)
const selectedPlan = ref(0)
const teacher = ref({})
const defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYwIiBoZWlnaHQ9IjE2MCIgdmlld0JveD0iMCAwIDE2MCAxNjAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxNjAiIHJ4PSI0MCIgZmlsbD0iI0Y0RjRGNSIvPjxjaXJjbGUgY3g9IjgwIiBjeT0iNjUiIHI9IjI0IiBmaWxsPSIjRTRFNEU3Ii8+PGVsbGlwc2UgY3g9IjgwIiBjeT0iMTMwIiByeD0iNDQiIHJ5PSIyOCIgZmlsbD0iI0U0RTRFNyIvPjwvc3ZnPg=='

const minPrice = computed(() => {
  if (teacher.value.course_plans && teacher.value.course_plans.length > 0) {
    return Math.min(...teacher.value.course_plans.map(p => p.price || 0))
  }
  return 0
})

onLoad((options) => {
  // 获取状态栏高度
  try {
    const info = uni.getSystemInfoSync()
    statusBarHeight.value = info.statusBarHeight || 20
  } catch (e) { /* */ }

  if (options && options.id) {
    loadDetail(options.id)
  }
})

async function loadDetail(id) {
  try {
    uni.showLoading({ title: '加载中' })
    const res = await getTeacherDetail(id)
    if (res.code === 0) {
      teacher.value = res.data
    } else {
      uni.showToast({ title: res.message || '加载失败', icon: 'none' })
    }
  } catch (err) {
    uni.showToast({ title: '加载失败', icon: 'none' })
  } finally {
    uni.hideLoading()
  }
}

async function handleConsult(formData) {
  if (!userStore.isLoggedIn) {
    uni.showToast({ title: '请先登录', icon: 'none' })
    return
  }

  const res = await submitConsultation({
    teacher_id: teacher.value._id,
    user_id: userStore.openid,
    student_name: formData.name,
    phone: formData.phone,
    instrument: formData.instrument || teacher.value.instruments,
    note: formData.note
  })

  if (res.code === 0) {
    uni.showToast({ title: '已提交，我们将在24小时内联系您', icon: 'none', duration: 3000 })
    showConsult.value = false
  } else {
    uni.showToast({ title: res.message || '提交失败', icon: 'none' })
  }
}

function onScroll(e) {
  scrolled.value = e.detail.scrollTop > 200
}

function goBack() {
  uni.navigateBack({ delta: 1 })
}

function previewCert(url) {
  uni.previewImage({ urls: [url], current: url })
}

function previewMedia(item) {
  const url = item.url || item
  if (item.type === 'video') {
    uni.showToast({ title: '视频播放', icon: 'none' })
  } else {
    uni.previewImage({ urls: [url], current: url })
  }
}

function formatInstruments(instruments) {
  if (!instruments) return ''
  return typeof instruments === 'string' ? instruments.split(',').join(' · ') : instruments.join(' · ')
}

function formatDate(d) {
  if (!d) return ''
  const date = new Date(d)
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`
}
</script>

<style lang="scss" scoped>
.detail-page {
  min-height: 100vh; background: $bg-page;
}

// ===== 导航栏 =====
.nav-bar {
  position: fixed; top: 0; left: 0; right: 0; z-index: $z-sticky;
  background: transparent; transition: background 0.3s;
}
.nav-content {
  display: flex; align-items: center; justify-content: space-between;
  height: 88rpx; padding: 0 $spacing-6;
}
.nav-back {
  width: 64rpx; height: 64rpx; display: flex; align-items: center;
  justify-content: center; background: rgba(0,0,0,0.3);
  border-radius: 50%; transform: rotate(180deg);
}
.nav-title {
  font-size: $font-lg; font-weight: $font-semibold; color: $text-white;
}
.nav-share {
  width: 64rpx; height: 64rpx; display: flex; align-items: center;
  justify-content: center; background: rgba(0,0,0,0.3); border-radius: 50%;
}

// ===== 头部Banner =====
.header-banner {
  position: relative; overflow: hidden; padding-top: 180rpx;
}
.banner-bg {
  position: absolute; inset: 0;
  background: linear-gradient(180deg, #27272A 0%, $bg-page 100%);
}
.banner-content {
  position: relative; z-index: 1;
  display: flex; gap: $spacing-6;
  padding: 0 $spacing-8 $spacing-6;
}
.h-avatar-wrap {
  position: relative; flex-shrink: 0;
}
.h-avatar {
  width: 140rpx; height: 140rpx; border-radius: $radius-xl;
  border: 3rpx solid rgba(255,255,255,0.3);
}
.h-cert-badge {
  position: absolute; bottom: -8rpx; right: -8rpx;
  width: 40rpx; height: 40rpx; border-radius: 50%;
  background: linear-gradient(135deg, $color-gold 0%, #C4A030 100%);
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 12px rgba(212,175,55,0.4);
}
.h-info { flex: 1; min-width: 0; }
.h-name-row {
  display: flex; align-items: center; gap: $spacing-3;
}
.h-name {
  font-size: $font-2xl; font-weight: $font-bold; color: $text-white;
}
.h-edu { margin-top: 4rpx; color: rgba(255,255,255,0.7) !important; }
.h-tags {
  display: flex; flex-wrap: wrap; gap: $spacing-2; margin-top: $spacing-4;
}
.h-tag {
  display: flex; align-items: center; gap: 4rpx;
  background: rgba(255,255,255,0.12); padding: 8rpx 16rpx;
  border-radius: $radius-sm;
  text { color: rgba(255,255,255,0.8) !important; }
}

// 数据栏
.h-stats {
  position: relative; z-index: 1;
  display: flex; justify-content: center; gap: 0;
  margin: 0 $spacing-8; padding: $spacing-6 $spacing-8;
  background: rgba(255,255,255,0.08); backdrop-filter: blur(20rpx);
  border-radius: $radius-xl; border: 1px solid rgba(255,255,255,0.1);
}
.stat-item {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4rpx;
}
.stat-num {
  font-size: $font-xl; font-weight: $font-bold; color: $color-gold;
}
.stat-label {
  font-size: $font-xs; color: rgba(255,255,255,0.6);
}
.stat-divider {
  width: 1rpx; background: rgba(255,255,255,0.12); align-self: stretch;
}

// ===== 内容区 =====
.detail-body {
  position: relative; z-index: 1;
  padding: 0 $spacing-6;
}

.section {
  padding: $spacing-6; margin-bottom: $spacing-4;
}
.section-title {
  font-size: $font-lg; font-weight: $font-semibold; color: $text-primary;
  margin-bottom: $spacing-4; display: block;
}

// 简介
.intro-text {
  font-size: $font-sm; color: $text-secondary; line-height: 1.8;
}

// 课程方案
.plan-card {
  display: flex; align-items: center; justify-content: space-between;
  padding: $spacing-5 $spacing-6; margin-bottom: $spacing-3;
  transition: all 0.3s;
  &.plan-selected {
    border-color: $color-gold;
    background: $color-gold-soft;
  }
  &:active { border-color: $color-gold; }
}
.plan-info { flex: 1; min-width: 0; }
.plan-name {
  font-size: $font-md; font-weight: $font-semibold; color: $text-primary;
}
.plan-desc { margin-top: 4rpx; }
.plan-price {
  flex-shrink: 0; text-align: right; margin-left: $spacing-6;
}
.price-num {
  font-size: $font-xl; font-weight: $font-bold; color: $text-primary;
}
.price-unit {
  font-size: $font-xs; color: $text-muted; margin-left: 2rpx;
}

// 证书
.cert-scroll { white-space: nowrap; }
.cert-list {
  display: inline-flex; gap: $spacing-4;
}
.cert-image {
  width: 200rpx; height: 280rpx; border-radius: $radius-lg;
  border: 1px solid $border-default; flex-shrink: 0;
}

// 媒体
.media-grid {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: $spacing-3;
}
.media-item {
  position: relative; aspect-ratio: 1; border-radius: $radius-lg;
  overflow: hidden; border: 1px solid $border-default;
}
.media-img { width: 100%; height: 100%; }
.media-play-icon {
  position: absolute; inset: 0; display: flex; align-items: center;
  justify-content: center; background: rgba(0,0,0,0.3);
}
.play-triangle {
  width: 0; height: 0;
  border-left: 24rpx solid white;
  border-top: 14rpx solid transparent;
  border-bottom: 14rpx solid transparent;
}

// 评价
.eval-header {
  display: flex; align-items: baseline; justify-content: space-between;
  margin-bottom: $spacing-4;
  .section-title { margin-bottom: 0; }
}
.eval-item {
  padding: $spacing-4 0; border-bottom: 1rpx solid $border-light;
  &:last-child { border-bottom: none; }
}
.eval-top {
  display: flex; justify-content: space-between; align-items: center;
}
.eval-rating {
  font-size: $font-sm;
}
.eval-content {
  margin-top: $spacing-2; color: $text-secondary; line-height: 1.7;
}
.eval-empty {
  padding: $spacing-8; text-align: center;
}

// ===== 底部 =====
.bottom-bar {
  position: fixed; bottom: 0; left: 0; right: 0; z-index: $z-sticky;
  display: flex; align-items: center; gap: $spacing-4;
  padding: $spacing-4 $spacing-6;
  padding-bottom: calc($spacing-4 + env(safe-area-inset-bottom));
  background: rgba(255,255,255,0.95); backdrop-filter: blur(20px);
  border-top: 1px solid $border-default;
}
.bb-price {
  display: flex; align-items: baseline; gap: 2rpx;
}
.bb-price-label {
  font-size: $font-xs; color: $text-muted;
}
.bb-price-num {
  font-size: $font-2xl; font-weight: $font-bold; color: $text-primary;
}
.bb-price-unit {
  font-size: $font-xs; color: $text-muted;
}
.bb-btn {
  flex: 1; max-width: 320rpx;
}
</style>
