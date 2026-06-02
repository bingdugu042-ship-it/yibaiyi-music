<template>
  <view class="home-page">
    <!-- 导航栏 -->
    <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
      <view class="nav-content">
        <view class="nav-brand">
          <text class="brand-char">艺</text>
          <text class="brand-text">艺百艺音乐</text>
        </view>
        <view class="nav-actions">
          <view class="nav-btn" @click="goNotifications">
            <AppIcon name="bell" size="md" color="white" />
            <view v-if="unreadCount > 0" class="nav-badge"></view>
          </view>
        </view>
      </view>
    </view>

    <!-- 搜索框 -->
    <view class="search-section">
      <view class="search-box" @click="goTeachers">
        <AppIcon name="search" size="sm" color="muted" />
        <text class="search-placeholder">搜索老师、乐器</text>
      </view>
    </view>

    <!-- 轮播Banner -->
    <view class="banner-section">
      <swiper
        class="banner-swiper"
        :indicator-dots="true"
        indicator-color="rgba(255,255,255,0.3)"
        indicator-active-color="#D4AF37"
        :autoplay="true"
        :interval="4000"
        :circular="true"
      >
        <swiper-item v-for="(item, i) in banners" :key="i">
          <view class="banner-card card-dark">
            <view class="banner-text">
              <text class="banner-tag tag-gold">{{ item.tag }}</text>
              <text class="banner-title">{{ item.title }}</text>
              <text class="banner-desc">{{ item.desc }}</text>
              <text class="banner-price">
                <text class="price-num">{{ item.price }}</text>
                <text class="price-suffix">起</text>
              </text>
            </view>
            <image
              class="banner-image"
              :src="item.image"
              mode="aspectFill"
            />
          </view>
        </swiper-item>
      </swiper>
    </view>

    <!-- 快捷入口 -->
    <view class="quick-section">
      <view class="quick-list">
        <view class="quick-item" @click="goTeachers">
          <view class="quick-icon-box icon-box-dark">
            <AppIcon name="search" size="lg" color="white" />
          </view>
          <text class="quick-label">找老师</text>
        </view>
        <view class="quick-item" @click="goTeachers">
          <view class="quick-icon-box icon-box-dark">
            <AppIcon name="music" size="lg" color="white" />
          </view>
          <text class="quick-label">乐器分类</text>
        </view>
        <view class="quick-item" @click="goActivities">
          <view class="quick-icon-box icon-box-dark">
            <AppIcon name="calendar" size="lg" color="white" />
          </view>
          <text class="quick-label">看活动</text>
        </view>
        <view class="quick-item" @click="goTeacherJoin">
          <view class="quick-icon-box icon-box-dark">
            <AppIcon name="user" size="lg" color="white" />
          </view>
          <text class="quick-label">教师入驻</text>
        </view>
      </view>
    </view>

    <!-- 热门老师推荐 -->
    <view class="teacher-section">
      <view class="section-header">
        <view>
          <text class="section-title">热门老师</text>
          <text class="section-subtitle">经验丰富的专业导师</text>
        </view>
        <view class="section-more" @click="goTeachers">
          <text class="more-text">全部</text>
          <AppIcon name="chevron-right" size="sm" color="muted" />
        </view>
      </view>

      <!-- 骨架屏 -->
      <view v-if="loading" class="teacher-scroll">
        <view v-for="i in 4" :key="i" class="skeleton-card">
          <view class="skeleton" style="width:100rpx;height:100rpx;border-radius:50%;margin:0 auto 16rpx;" />
          <view class="skeleton" style="width:80%;height:28rpx;margin:0 auto 8rpx;" />
          <view class="skeleton" style="width:60%;height:22rpx;margin:0 auto;" />
        </view>
      </view>

      <!-- 老师列表 -->
      <scroll-view v-else-if="hotTeachers.length > 0" scroll-x class="teacher-scroll" :show-scrollbar="false">
        <view class="teacher-list">
          <view
            v-for="(t, i) in hotTeachers"
            :key="t._id"
            :class="['teacher-item', `stagger-${i + 1}`, 'animate-slideUp']"
            @click="goTeacherDetail(t._id)"
          >
            <view class="teacher-card card-gold">
              <image
                class="teacher-avatar"
                :src="t.avatar || defaultAvatar"
                mode="aspectFill"
              />
              <text class="teacher-name line-clamp-1">{{ t.name }}</text>
              <text class="teacher-spec line-clamp-1">{{ t.specialty }} · {{ t.teachYears }}年</text>

              <!-- 获赞 -->
              <view class="teacher-likes">
                <AppIcon name="heart" size="sm" color="muted" />
                <text class="likes-count">{{ formatCount(t.likeCount || 0) }}</text>
              </view>

              <!-- 价格 -->
              <view class="teacher-price">
                <text class="price-num">¥{{ t.price || 0 }}</text>
                <text class="price-unit">/课时</text>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- 空状态 -->
      <view v-else class="empty-state">
        <text class="empty-title">暂无推荐老师</text>
        <text class="empty-desc">敬请期待</text>
      </view>
    </view>

    <!-- 教师入驻入口 -->
    <view class="cta-section">
      <view class="card-interactive cta-card" @click="goTeacherJoin">
        <view class="cta-icon-wrap">
          <AppIcon name="plus" size="lg" color="gold" />
        </view>
        <view class="cta-text">
          <text class="cta-title">成为入驻教师</text>
          <text class="cta-desc">高收益 · 多生源 · 更自由</text>
        </view>
        <AppIcon name="chevron-right" size="md" color="muted" />
      </view>
    </view>

    <!-- 底部安全区 -->
    <view class="safe-bottom"></view>

    
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onShow, onPullDownRefresh } from '@dcloudio/uni-app'
import AppIcon from '@/components/common/AppIcon.vue'
import { getDB } from '@/utils/cloud'

const statusBarHeight = ref(20)
const banners = ref([])
const hotTeachers = ref([])
const loading = ref(false)
const unreadCount = ref(0)

const defaultAvatar = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHJ4PSI1MCIgZmlsbD0iI0Y0RjRGNSIvPjxjaXJjbGUgY3g9IjUwIiBjeT0iMzgiIHI9IjE2IiBmaWxsPSIjRTRFNEU3Ii8+PGVsbGlwc2UgY3g9IjUwIiBjeT0iODAiIHJ4PSIyOCIgcnk9IjIwIiBmaWxsPSIjRTRFNEU3Ii8+PC9zdmc+'

const fallbackBanners = [
  { tag: '限时活动', title: '钢琴启蒙体验课', desc: '名师一对一 · 零基础友好', price: '9.9元', image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400' },
  { tag: '热门推荐', title: '吉他入门精品课', desc: '6周学会弹唱', price: '免费试听', image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400' },
  { tag: '新课上线', title: '声乐基础训练营', desc: '科学发声 · 快速入门', price: '88元起', image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400' }
]

onMounted(() => {
  try { statusBarHeight.value = uni.getSystemInfoSync().statusBarHeight || 20 } catch(e) {}
  loadAll()
})
onShow(() => { loadTeachers() })
onPullDownRefresh(() => { loadAll().finally(() => uni.stopPullDownRefresh()) })

async function loadAll() {
  // 5秒超时保护，防止阻塞页面渲染
  await Promise.race([
    Promise.all([loadBanners(), loadTeachers()]),
    new Promise(r => setTimeout(r, 5000))
  ])
}

async function loadBanners() {
  try {
    const db = getDB()
    if (!db) { banners.value = fallbackBanners; return }
    const res = await db.collection('banners').where({ is_active: true }).orderBy('sort_order', 'asc').get()
    if (res.data && res.data.length > 0) { banners.value = res.data.map(b => ({ tag: b.title, title: b.title, desc: '', price: '', image: b.image_url })) }
    else { banners.value = fallbackBanners }
  } catch (e) { console.log('[Banners] 使用默认数据'); banners.value = fallbackBanners }
}

async function loadTeachers() {
  loading.value = true
  try {
    const db = getDB()
    if (!db) { hotTeachers.value = []; return }
    const res = await db.collection('teachers').where({ audit_status: 'approved', listing_status: 'listed' }).limit(6).get()
    if (res.data) {
      hotTeachers.value = res.data.map(t => ({ _id: t._id, name: t.name || '老师', avatar: t.avatar || '', specialty: t.instruments ? t.instruments.split(',')[0] : '音乐', teachYears: t.teach_years || 0, likeCount: t.like_count || 0, price: t.course_plans && t.course_plans[0] ? t.course_plans[0].price : 0 }))
    }
  } catch (err) { console.log('[Teachers] 加载失败:', err.message) }
  finally { loading.value = false }
}

function formatCount(n) { if (n >= 1000) return (n / 1000).toFixed(1) + "k"; return String(n) }
function goTeachers() { uni.switchTab({ url: '/pages/teachers/list' }) }
function goActivities() { uni.switchTab({ url: '/pages/activities/list' }) }
function goTeacherDetail(id) { uni.navigateTo({ url: '/pages/teachers/detail?id=' + id }) }
function goNotifications() { uni.navigateTo({ url: '/pages/notifications/list' }) }
function goTeacherJoin() { uni.navigateTo({ url: '/pages/teacher-join/apply' }) }
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  background: $bg-page;
  padding-bottom: 140rpx;
}

// ===== 导航栏 =====
.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: $z-sticky;
  background: rgba(24, 24, 27, 0.92);
  backdrop-filter: blur(20rpx);
  padding-top: env(safe-area-inset-top);
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  padding: 0 $spacing-8;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: $spacing-3;
}

.brand-char {
  width: 52rpx;
  height: 52rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: $color-gold;
  color: $color-black;
  font-size: $font-xl;
  font-weight: $font-bold;
  border-radius: $radius-lg;
  text-align: center;
  line-height: 52rpx;
}

.brand-text {
  font-size: $font-lg;
  font-weight: $font-semibold;
  color: $text-white;
  letter-spacing: 2rpx;
}

.nav-actions {
  display: flex;
  gap: $spacing-4;
}

.nav-btn {
  position: relative;
  width: 72rpx;
  height: 72rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 50%;
}

.nav-badge {
  position: absolute;
  top: 12rpx;
  right: 12rpx;
  width: 14rpx;
  height: 14rpx;
  background: $color-error;
  border-radius: 50%;
  border: 2rpx solid $color-black;
}

// ===== 搜索框 =====
.search-section {
  padding: 160rpx $spacing-8 0;
  padding-top: calc(160rpx + env(safe-area-inset-top));
}

.search-box {
  display: flex;
  align-items: center;
  gap: $spacing-3;
  background: $bg-card;
  border: 1px solid $border-default;
  border-radius: $radius-xl;
  padding: $spacing-5 $spacing-6;
  transition: all 0.3s ease;

  &:active {
    border-color: $border-gold;
    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.08);
  }
}

.search-placeholder {
  font-size: $font-sm;
  color: $text-placeholder;
}

// ===== Banner轮播 =====
.banner-section {
  padding: $spacing-6 $spacing-8;
}

.banner-swiper {
  height: 300rpx;
  border-radius: $radius-2xl;
  overflow: hidden;
}

.banner-card {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-8;
  overflow: hidden;
}

.banner-text {
  position: relative;
  z-index: 1;
  flex: 1;
}

.banner-tag {
  margin-bottom: $spacing-3;
}

.banner-title {
  display: block;
  font-size: $font-xl;
  font-weight: $font-bold;
  color: $text-white;
  margin-top: $spacing-3;
  letter-spacing: 1rpx;
}

.banner-desc {
  display: block;
  font-size: $font-sm;
  color: rgba(255, 255, 255, 0.7);
  margin-top: $spacing-2;
}

.banner-price {
  display: inline-block;
  margin-top: $spacing-4;
}

.price-num {
  font-size: $font-2xl;
  font-weight: $font-bold;
  color: $color-gold;
}

.price-suffix {
  font-size: $font-sm;
  color: rgba(255, 255, 255, 0.6);
  margin-left: 4rpx;
}

.banner-image {
  position: absolute;
  right: -20rpx;
  bottom: 0;
  width: 240rpx;
  height: 240rpx;
  border-radius: $radius-xl 0 0 0;
  opacity: 0.85;
}

// ===== 快捷入口 =====
.quick-section {
  padding: $spacing-4 $spacing-8 $spacing-6;
}

.quick-list {
  display: flex;
  justify-content: space-between;
}

.quick-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-3;
}

.quick-icon-box {
  width: 104rpx;
  height: 104rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: $radius-xl;
  transition: all 0.3s ease;

  &:active {
    transform: scale(0.93);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
}

.quick-label {
  font-size: $font-xs;
  font-weight: $font-medium;
  color: $text-primary;
}

// ===== 热门老师 =====
.teacher-section {
  padding: $spacing-4 $spacing-8 $spacing-6;
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: $spacing-6;
}

.section-title {
  display: block;
  font-size: $font-xl;
  font-weight: $font-bold;
  color: $text-primary;
}

.section-subtitle {
  display: block;
  font-size: $font-xs;
  color: $text-muted;
  margin-top: 4rpx;
}

.section-more {
  display: flex;
  align-items: center;
  gap: 4rpx;
}

.more-text {
  font-size: $font-xs;
  color: $text-muted;
}

.teacher-scroll {
  white-space: nowrap;
}

.teacher-list {
  display: inline-flex;
  gap: $spacing-5;
  padding-right: $spacing-8;
}

.teacher-item {
  width: 220rpx;
}

.teacher-card {
  padding: $spacing-6 $spacing-4 $spacing-5;
  text-align: center;
}

.teacher-avatar {
  display: block;
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  margin: 0 auto $spacing-4;
  border: 2rpx solid $border-gold;
  box-shadow: 0 2px 12px rgba(212, 175, 55, 0.15);
}

.teacher-name {
  display: block;
  font-size: $font-md;
  font-weight: $font-semibold;
  color: $text-primary;
}

.teacher-spec {
  display: block;
  font-size: $font-xs;
  color: $text-muted;
  margin-top: 4rpx;
}

.teacher-likes {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4rpx;
  margin-top: $spacing-3;
}

.likes-count {
  font-size: $font-xs;
  color: $text-muted;
}

.teacher-price {
  margin-top: $spacing-2;

  .price-num {
    font-size: $font-md;
    font-weight: $font-bold;
    color: $text-primary;
  }

  .price-unit {
    font-size: $font-xs;
    color: $text-muted;
    margin-left: 2rpx;
  }
}

// 骨架屏
.skeleton-card {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  width: 220rpx;
  padding: $spacing-6 $spacing-4;
}

// ===== 教师入驻CTA =====
.cta-section {
  padding: 0 $spacing-8;
}

.cta-card {
  display: flex;
  align-items: center;
  gap: $spacing-4;
  padding: $spacing-6 $spacing-6;
}

.cta-icon-wrap {
  width: 88rpx;
  height: 88rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: $radius-xl;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05));
  flex-shrink: 0;
}

.cta-text {
  flex: 1;
}

.cta-title {
  display: block;
  font-size: $font-md;
  font-weight: $font-semibold;
  color: $text-primary;
}

.cta-desc {
  display: block;
  font-size: $font-xs;
  color: $text-muted;
  margin-top: 4rpx;
}

// ===== 底部 =====
.safe-bottom {
  padding-bottom: calc(120rpx + env(safe-area-inset-bottom));
}
</style>
