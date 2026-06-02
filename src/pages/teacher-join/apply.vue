<template>
  <view class="join-page">
    <!-- 头部 -->
    <view class="join-header">
      <view class="jh-decor"></view>
      <text class="jh-title">成为筑梦人</text>
      <text class="jh-sub">加入艺百艺音乐，分享你的音乐才华</text>
    </view>

    <!-- 表单 -->
    <view class="join-form">
      <!-- 姓名 -->
      <view class="form-group">
        <text class="form-label">姓名 <text class="required">*</text></text>
        <input
          class="input-field"
          v-model="form.name"
          placeholder="请输入真实姓名"
          placeholder-class="ph"
          maxlength="20"
        />
      </view>

      <!-- 手机号 -->
      <view class="form-group">
        <text class="form-label">手机号码 <text class="required">*</text></text>
        <input
          class="input-field"
          v-model="form.phone"
          type="number"
          maxlength="11"
          placeholder="请输入手机号码"
          placeholder-class="ph"
        />
      </view>

      <!-- 教授乐器 -->
      <view class="form-group">
        <text class="form-label">教授乐器 <text class="required">*</text></text>
        <view class="instrument-tags">
          <view
            v-for="item in instruments"
            :key="item"
            :class="['inst-tag', { selected: form.instruments.includes(item) }]"
            @click="toggleInstrument(item)"
          >
            <text>{{ item }}</text>
          </view>
        </view>
      </view>

      <!-- 教龄 -->
      <view class="form-group">
        <text class="form-label">教龄</text>
        <view class="years-row">
          <view
            v-for="y in [1,3,5,8,10,15]"
            :key="y"
            :class="['year-tag', { selected: form.teachYears === y }]"
            @click="form.teachYears = y"
          >
            <text>{{ y }}年</text>
          </view>
        </view>
      </view>

      <!-- 性别 -->
      <view class="form-group">
        <text class="form-label">性别</text>
        <view class="gender-row">
          <view
            v-for="g in genders"
            :key="g.value"
            :class="['gender-tag', { selected: form.gender === g.value }]"
            @click="form.gender = g.value"
          >
            <text>{{ g.label }}</text>
          </view>
        </view>
      </view>

      <!-- 所获奖项 -->
      <view class="form-group">
        <text class="form-label">所获奖项</text>
        <textarea
          class="input-field textarea-field"
          v-model="form.awards"
          placeholder="如：2023年全国钢琴比赛金奖、中央音乐学院考级优秀指导教师..."
          placeholder-class="ph"
          maxlength="300"
        />
      </view>

      <!-- 个人简介 -->
      <view class="form-group">
        <text class="form-label">个人简介</text>
        <textarea
          class="input-field textarea-field"
          v-model="form.introduction"
          placeholder="简要介绍你的教育背景、教学风格和教学理念..."
          placeholder-class="ph"
          maxlength="500"
        />
      </view>

      <!-- 资质证书上传 -->
      <view class="form-group">
        <text class="form-label">资质证书</text>
        <text class="form-hint">请上传身份证、教师资格证、学历证书等</text>
        <view class="upload-grid" v-if="uploadedCerts.length < 6">
          <image
            v-for="(img, i) in uploadedCerts"
            :key="i"
            :src="img"
            class="upload-img"
            mode="aspectFill"
            @click="previewImg(img)"
          />
          <view class="upload-btn" @click="chooseImage">
            <AppIcon name="plus" size="md" color="muted" />
          </view>
        </view>
        <view v-if="uploadedCerts.length > 0" class="upload-hint">
          <text class="text-xs text-muted">已上传 {{ uploadedCerts.length }}/6 张</text>
        </view>
      </view>

      <!-- 教学展示（图片/视频）-->
      <view class="form-group">
        <text class="form-label">教学展示</text>
        <text class="form-hint">可上传教学照片或录制视频，最多6个</text>
        <view class="upload-grid" v-if="uploadedMedia.length < 6">
          <view
            v-for="(item, i) in uploadedMedia"
            :key="i"
            class="media-thumb"
            @click="previewMedia(item)"
          >
            <image :src="item.url" class="upload-img" mode="aspectFill" />
            <view v-if="item.type === 'video'" class="video-overlay">
              <view class="play-icon"></view>
            </view>
          </view>
          <view class="upload-btn" @click="chooseMedia">
            <AppIcon name="plus" size="md" color="muted" />
          </view>
        </view>
        <view v-if="uploadedMedia.length > 0" class="upload-hint">
          <text class="text-xs text-muted">已上传 {{ uploadedMedia.length }}/6 个</text>
        </view>
      </view>

      <!-- 提交 -->
      <button
        class="btn-cta submit-btn"
        :class="{ 'btn-disabled': !canSubmit || submitting }"
        :disabled="!canSubmit || submitting"
        @click="handleSubmit"
      >
        {{ submitting ? '提交中...' : '提交申请' }}
      </button>

      <view class="form-footer">
        <text class="text-xs text-muted">提交后我们将在3个工作日内审核</text>
      </view>
    </view>

    <view class="safe-bottom"></view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { getDB } from '@/utils/cloud'
import { useUserStore } from '@/store/modules/user'

const userStore = useUserStore()
const submitting = ref(false)
const uploadedCerts = ref([]) // base64 strings or temp file paths
const uploadedMedia = ref([]) // { url, type: 'image'|'video' }

const instruments = ['钢琴', '吉他', '小提琴', '声乐', '古筝', '架子鼓', '二胡', '琵琶', '长笛', '乐理', '作曲']
const genders = [
  { label: '男', value: 'male' },
  { label: '女', value: 'female' },
]

const form = reactive({
  name: '',
  phone: '',
  instruments: [],
  teachYears: 5,
  gender: '',
  awards: '',
  introduction: ''
})

const canSubmit = computed(() => {
  return form.name.trim() && form.phone.trim() &&
    /^1[3-9]\d{9}$/.test(form.phone) &&
    form.instruments.length > 0
})

function toggleInstrument(item) {
  const idx = form.instruments.indexOf(item)
  if (idx > -1) form.instruments.splice(idx, 1)
  else form.instruments.push(item)
}

async function chooseImage() {
  try {
    const res = await uni.chooseImage({
      count: 6 - uploadedCerts.value.length,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera']
    })
    uploadedCerts.value.push(...res.tempFilePaths)
  } catch (e) { /* user cancelled */ }
}

function chooseMedia() {
  uni.showActionSheet({
    itemList: ['拍照', '从相册选择', '录制视频'],
    success: async (res) => {
      if (res.tapIndex === 2) {
        // 录制视频
        try {
          const r = await uni.chooseVideo({
            maxDuration: 60,
            sourceType: ['camera', 'album']
          })
          uploadedMedia.value.push({ url: r.tempFilePath, type: 'video' })
        } catch (e) { /* cancelled */ }
      } else {
        try {
          const r = await uni.chooseImage({
            count: 6 - uploadedMedia.value.length,
            sizeType: ['compressed'],
            sourceType: res.tapIndex === 0 ? ['camera'] : ['album']
          })
          r.tempFilePaths.forEach(p => uploadedMedia.value.push({ url: p, type: 'image' }))
        } catch (e) { /* cancelled */ }
      }
    }
  })
}

function previewImg(url) {
  uni.previewImage({ urls: [url], current: url })
}

function previewMedia(item) {
  if (item.type === 'video') {
    uni.showToast({ title: '视频预览', icon: 'none' })
  } else {
    uni.previewImage({ urls: [item.url], current: item.url })
  }
}

async function handleSubmit() {
  if (!canSubmit.value || submitting.value) return
  if (!userStore.isLoggedIn) {
    uni.showToast({ title: '请先登录', icon: 'none' })
    return
  }

  submitting.value = true
  try {
    const db = getDB()
    if (!db) {
      uni.showToast({ title: '数据库未连接', icon: 'none' })
      return
    }

    // 检查是否已申请
    const existRes = await db.collection('teachers')
      .where({ user_id: userStore.openid })
      .limit(1)
      .get()

    const now = db.serverDate()
    const data = {
      user_id: userStore.openid,
      name: form.name,
      phone: form.phone,
      gender: form.gender,
      instruments: form.instruments.join(','),
      teach_years: form.teachYears,
      introduction: form.introduction,
      awards: form.awards,
      audit_status: 'pending',
      listing_status: 'delisted',
      certificates: uploadedCerts.value,
      media: uploadedMedia.value,
      updated_at: now
    }

    if (existRes.data.length > 0) {
      if (existRes.data[0].audit_status === 'approved') {
        uni.showToast({ title: '您已通过审核', icon: 'none' })
        return
      }
      await db.collection('teachers').doc(existRes.data[0]._id).update({ data })
    } else {
      await db.collection('teachers').add({
        data: {
          ...data,
          like_count: 0,
          student_count: 0,
          location: '',
          education: '',
          created_at: now
        }
      })
    }

    // 更新用户角色
    await db.collection('users').where({ openid: userStore.openid }).update({
      data: { role: 'teacher', updated_at: now }
    })

    uni.showToast({ title: '提交成功，等待审核', icon: 'none', duration: 2000 })
    setTimeout(() => { uni.navigateBack({ delta: 1 }) }, 2000)
  } catch (err) {
    console.error('[Join] 提交失败:', err)
    uni.showToast({ title: '提交失败，请重试', icon: 'none' })
  } finally {
    submitting.value = false
  }
}
</script>

<style lang="scss" scoped>
.join-page {
  min-height: 100vh; background: $bg-page;
}

// ===== 头部 =====
.join-header {
  position: relative; overflow: hidden;
  padding: $spacing-10 $spacing-8 $spacing-8;
  background: linear-gradient(135deg, #27272A 0%, $color-black 100%);
}
.jh-decor {
  position: absolute; top: -60rpx; right: -60rpx;
  width: 280rpx; height: 280rpx;
  background: radial-gradient(circle, rgba(212,175,55,0.15) 0%, transparent 70%);
  border-radius: 50%;
}
.jh-title {
  position: relative; z-index: 1;
  display: block; font-size: $font-2xl; font-weight: $font-bold;
  color: $text-white; letter-spacing: 2rpx;
}
.jh-sub {
  position: relative; z-index: 1;
  display: block; font-size: $font-sm; color: rgba(255,255,255,0.6); margin-top: $spacing-2;
}

// ===== 表单 =====
.join-form {
  padding: $spacing-6;
}

.form-group {
  margin-bottom: $spacing-8;
}

.form-label {
  display: block; font-size: $font-md; font-weight: $font-semibold;
  color: $text-primary; margin-bottom: $spacing-3;
}

.required { color: $color-gold; }

.form-hint {
  display: block; font-size: $font-xs; color: $text-muted;
  margin-bottom: $spacing-3;
}

.ph {
  color: $text-placeholder; font-size: $font-sm;
}

// 乐器标签
.instrument-tags {
  display: flex; flex-wrap: wrap; gap: $spacing-3;
}
.inst-tag {
  padding: 16rpx 28rpx; font-size: $font-sm; font-weight: $font-medium;
  border-radius: $radius-full; color: $text-secondary;
  background: $bg-card; border: 1px solid $border-default;
  transition: all 0.25s;
  &.selected {
    background: $color-black; color: $text-white; border-color: $color-black;
  }
}

// 教龄
.years-row {
  display: flex; flex-wrap: wrap; gap: $spacing-3;
}
.year-tag {
  padding: 16rpx 36rpx; font-size: $font-sm; font-weight: $font-medium;
  border-radius: $radius-full; color: $text-secondary;
  background: $bg-card; border: 1px solid $border-default;
  transition: all 0.25s;
  &.selected {
    background: $color-black; color: $text-white; border-color: $color-black;
  }
}

// 性别
.gender-row {
  display: flex; gap: $spacing-6;
}
.gender-tag {
  padding: 16rpx 48rpx; font-size: $font-sm; font-weight: $font-medium;
  border-radius: $radius-full; color: $text-secondary;
  background: $bg-card; border: 1px solid $border-default;
  transition: all 0.25s;
  &.selected {
    background: $color-black; color: $text-white; border-color: $color-black;
  }
}

// 文本域
.textarea-field {
  min-height: 180rpx; padding: $spacing-4 $spacing-6;
}

// 上传
.upload-grid {
  display: flex; flex-wrap: wrap; gap: $spacing-3;
}

.upload-btn {
  width: 160rpx; height: 160rpx; display: flex;
  align-items: center; justify-content: center;
  background: $bg-muted; border-radius: $radius-lg;
  border: 2rpx dashed $border-default;
  &:active { border-color: $border-gold; }
}

.upload-img {
  width: 160rpx; height: 160rpx;
  border-radius: $radius-lg; border: 1px solid $border-default;
}

.media-thumb {
  position: relative; width: 160rpx; height: 160rpx;
  border-radius: $radius-lg; overflow: hidden;
  border: 1px solid $border-default;
}

.video-overlay {
  position: absolute; inset: 0; display: flex; align-items: center;
  justify-content: center; background: rgba(0,0,0,0.3);
}

.play-icon {
  width: 0; height: 0;
  border-left: 24rpx solid white;
  border-top: 14rpx solid transparent;
  border-bottom: 14rpx solid transparent;
}

.upload-hint {
  margin-top: $spacing-3; text-align: right;
}

// 提交按钮
.submit-btn {
  width: 100%; height: 96rpx; margin-top: $spacing-6;
}

.btn-disabled { opacity: 0.5; pointer-events: none; }

.form-footer {
  text-align: center; padding: $spacing-8 0;
}

.safe-bottom { padding-bottom: 160rpx; }
</style>
