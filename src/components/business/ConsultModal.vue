<template>
  <view>
    <view class="modal-overlay" @click="$emit('close')"></view>
    <view class="modal-bottom animate-slideUp">
      <!-- 头部 -->
      <view class="cm-header">
        <text class="cm-title">咨询 {{ teacher.name }} 老师</text>
        <text class="cm-subtitle">填写信息后，我们将在24小时内与您联系</text>
      </view>

      <!-- 表单 -->
      <view class="cm-form">
        <view class="cm-field">
          <text class="cm-label">您的姓名</text>
          <input
            class="input-field"
            v-model="form.name"
            placeholder="请输入您的姓名"
            placeholder-class="placeholder"
          />
        </view>

        <view class="cm-field">
          <text class="cm-label">手机号码</text>
          <input
            class="input-field"
            v-model="form.phone"
            type="number"
            maxlength="11"
            placeholder="请输入手机号码"
            placeholder-class="placeholder"
          />
        </view>

        <view class="cm-field">
          <text class="cm-label">想学乐器</text>
          <input
            class="input-field"
            v-model="form.instrument"
            :placeholder="teacher.instruments || '请输入想学的乐器'"
            placeholder-class="placeholder"
          />
        </view>

        <view class="cm-field">
          <text class="cm-label">备注（选填）</text>
          <textarea
            class="input-field cm-textarea"
            v-model="form.note"
            placeholder="如：学生年龄、基础情况、期望时间等"
            placeholder-class="placeholder"
            maxlength="200"
          ></textarea>
        </view>
      </view>

      <!-- 按钮 -->
      <view class="cm-actions">
        <view class="btn-outline cm-cancel" @click="$emit('close')">
          取消
        </view>
        <button
          class="btn-cta cm-submit"
          :class="{ 'cm-disabled': !canSubmit || submitting }"
          :disabled="!canSubmit || submitting"
          @click="doSubmit"
        >
          {{ submitting ? '提交中...' : '提交咨询' }}
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const props = defineProps({
  teacher: { type: Object, required: true }
})
const emit = defineEmits(['close', 'submit'])

const submitting = ref(false)
const form = reactive({
  name: '',
  phone: '',
  instrument: '',
  note: ''
})

const canSubmit = computed(() => {
  return form.name.trim() && form.phone.trim() && /^1[3-9]\d{9}$/.test(form.phone)
})

function doSubmit() {
  if (!canSubmit.value || submitting.value) return
  submitting.value = true
  emit('submit', { ...form })
  // 父组件控制关闭
  setTimeout(() => { submitting.value = false }, 2000)
}
</script>

<style lang="scss" scoped>
.cm-header {
  text-align: center; margin-bottom: $spacing-8;
}
.cm-title {
  display: block; font-size: $font-xl; font-weight: $font-bold; color: $text-primary;
}
.cm-subtitle {
  display: block; font-size: $font-xs; color: $text-muted; margin-top: $spacing-2;
}

.cm-form {
  display: flex; flex-direction: column; gap: $spacing-6;
}
.cm-field { display: flex; flex-direction: column; gap: $spacing-2; }
.cm-label {
  font-size: $font-sm; font-weight: $font-medium; color: $text-primary;
}

.cm-textarea {
  min-height: 160rpx; padding: $spacing-4 $spacing-6;
}

.placeholder {
  color: $text-placeholder; font-size: $font-sm;
}

.cm-actions {
  display: flex; gap: $spacing-4; margin-top: $spacing-10;
}
.cm-cancel {
  flex: 1; height: 88rpx; font-size: $font-md;
}
.cm-submit {
  flex: 2; height: 88rpx; font-size: $font-md; border-radius: $radius-full;
  &.cm-disabled { opacity: 0.5; pointer-events: none; }
}
</style>
