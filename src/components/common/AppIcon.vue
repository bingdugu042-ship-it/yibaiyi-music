<template>
  <view class="app-icon" :class="[`icon-${size}`, `icon-${color}`]" :style="cssVars">
    <!-- search -->
    <view v-if="name === 'search'" class="ic-wrap">
      <view class="ic-search-circle"></view>
      <view class="ic-search-line"></view>
    </view>
    <!-- bell -->
    <view v-else-if="name === 'bell'" class="ic-wrap">
      <view class="ic-bell-body"></view>
      <view class="ic-bell-clap"></view>
    </view>
    <!-- chevron-right -->
    <view v-else-if="name === 'chevron-right'" class="ic-wrap">
      <view class="ic-chevron"></view>
    </view>
    <!-- heart -->
    <view v-else-if="name === 'heart'" class="ic-wrap">
      <view class="ic-heart"></view>
    </view>
    <!-- user -->
    <view v-else-if="name === 'user'" class="ic-wrap">
      <view class="ic-user-head"></view>
      <view class="ic-user-body"></view>
    </view>
    <!-- calendar -->
    <view v-else-if="name === 'calendar'" class="ic-wrap">
      <view class="ic-cal-top"></view>
      <view class="ic-cal-body"></view>
    </view>
    <!-- music -->
    <view v-else-if="name === 'music'" class="ic-wrap">
      <view class="ic-music"></view>
    </view>
    <!-- map-pin -->
    <view v-else-if="name === 'map-pin'" class="ic-wrap">
      <view class="ic-pin-dot"></view>
      <view class="ic-pin-tail"></view>
    </view>
    <!-- clock -->
    <view v-else-if="name === 'clock'" class="ic-wrap">
      <view class="ic-clock-face">
        <view class="ic-clock-h"></view>
        <view class="ic-clock-m"></view>
      </view>
    </view>
    <!-- star -->
    <view v-else-if="name === 'star'" class="ic-wrap">
      <view class="ic-star"></view>
    </view>
    <!-- check -->
    <view v-else-if="name === 'check'" class="ic-wrap">
      <view class="ic-check"></view>
    </view>
    <!-- plus -->
    <view v-else-if="name === 'plus'" class="ic-wrap">
      <view class="ic-plus-h"></view>
      <view class="ic-plus-v"></view>
    </view>
    <!-- message -->
    <view v-else-if="name === 'message'" class="ic-wrap">
      <view class="ic-msg"></view>
    </view>
    <!-- settings -->
    <view v-else-if="name === 'settings'" class="ic-wrap">
      <view class="ic-gear"></view>
    </view>
    <!-- fallback -->
    <view v-else class="ic-wrap">
      <view class="ic-dot"></view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, default: 'search' },
  size: { type: String, default: 'md' },
  color: { type: String, default: 'primary' }
})

const colorMap = {
  primary: '#18181B',
  muted: '#71717A',
  white: '#FFFFFF',
  gold: '#D4AF37'
}

const cssVars = computed(() => ({
  '--ic-color': colorMap[props.color] || colorMap.primary
}))
</script>

<style lang="scss" scoped>
.app-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.icon-sm { width: 32rpx; height: 32rpx; }
  &.icon-md { width: 40rpx; height: 40rpx; }
  &.icon-lg { width: 48rpx; height: 48rpx; }
}

.ic-wrap {
  position: relative;
  width: 100%;
  height: 100%;
}

// Shared mixin via variables
$c: var(--ic-color);

// ======== SEARCH ========
.ic-search-circle {
  position: absolute; width: 60%; height: 60%;
  border: 3rpx solid $c; border-radius: 50%;
  top: 5%; left: 5%;
}
.ic-search-line {
  position: absolute; width: 32%; height: 3rpx;
  bottom: 18%; right: 5%;
  transform: rotate(45deg); border-radius: 3rpx;
  background: $c;
}

// ======== BELL ========
.ic-bell-body {
  position: absolute; width: 58%; height: 52%;
  border: 3rpx solid $c; border-radius: 50% 50% 0 0;
  top: 8%; left: 21%;
}
.ic-bell-clap {
  position: absolute; width: 28%; height: 3rpx; bottom: 22%; left: 36%;
  background: $c;
  &::after {
    content: ''; position: absolute; width: 10rpx; height: 10rpx;
    border: 3rpx solid $c; border-radius: 50%;
    top: 10rpx; left: 50%; margin-left: -5rpx;
  }
}

// ======== CHEVRON ========
.ic-chevron {
  position: absolute; width: 40%; height: 40%;
  border-right: 3rpx solid $c; border-top: 3rpx solid $c;
  top: 30%; left: 25%; transform: rotate(45deg);
}

// ======== HEART ========
.ic-heart {
  position: relative; width: 100%; height: 80%; top: 10%;
  &::before, &::after {
    content: ''; position: absolute; width: 55%; height: 90%;
    border-radius: 50% 50% 0 0; background: $c; top: 0;
  }
  &::before { left: 0; transform: rotate(-45deg); transform-origin: 0 100%; }
  &::after  { right: 0; transform: rotate(45deg); transform-origin: 100% 100%; }
}

// ======== USER ========
.ic-user-head {
  position: absolute; width: 44%; height: 44%;
  border: 3rpx solid $c; border-radius: 50%;
  top: 6%; left: 28%;
}
.ic-user-body {
  position: absolute; width: 80%; height: 40%;
  border: 3rpx solid $c; border-radius: 50% 50% 0 0;
  bottom: 4%; left: 10%;
}

// ======== CALENDAR ========
.ic-cal-top {
  position: absolute; width: 80%; height: 16%; background: $c;
  border-radius: 4rpx 4rpx 0 0; top: 8%; left: 10%;
}
.ic-cal-body {
  position: absolute; width: 80%; height: 65%;
  border: 3rpx solid $c; border-radius: 0 0 6rpx 6rpx;
  top: 24%; left: 10%;
}

// ======== MUSIC ========
.ic-music {
  position: absolute; width: 30%; height: 30%;
  border: 3rpx solid $c; border-radius: 50%;
  top: 55%; left: 15%;
  &::before {
    content: ''; position: absolute; width: 3rpx; height: 120%;
    background: $c; top: -120%; left: 90%;
  }
}

// ======== MAP PIN ========
.ic-pin-dot {
  position: absolute; width: 55%; height: 55%;
  border: 3rpx solid $c; border-radius: 50%;
  top: 5%; left: 22.5%;
}
.ic-pin-tail {
  position: absolute; width: 3rpx; height: 38%;
  background: $c; bottom: 0; left: 50%;
  &::after {
    content: ''; position: absolute; bottom: -6rpx; left: -6rpx;
    width: 15rpx; height: 15rpx; background: $c;
    border-radius: 50%; opacity: 0.25;
  }
}

// ======== CLOCK ========
.ic-clock-face {
  position: absolute; width: 76%; height: 76%;
  border: 3rpx solid $c; border-radius: 50%;
  top: 12%; left: 12%;
}
.ic-clock-h {
  position: absolute; width: 25%; height: 3rpx;
  background: $c; top: 48%; left: 50%;
  transform-origin: left center; transform: rotate(-60deg);
  border-radius: 2rpx;
}
.ic-clock-m {
  position: absolute; width: 35%; height: 2rpx;
  background: $c; top: 49%; left: 50%;
  transform-origin: left center; transform: rotate(20deg);
  border-radius: 1rpx; opacity: 0.6;
}

// ======== STAR ========
.ic-star {
  position: absolute; top: 8%; right: 8%; bottom: 8%; left: 8%; background: $c;
  clip-path: polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%);
}

// ======== CHECK ========
.ic-check {
  position: absolute; width: 50%; height: 25%;
  border-left: 4rpx solid $c; border-bottom: 4rpx solid $c;
  top: 32%; left: 25%; transform: rotate(-45deg);
}

// ======== PLUS ========
.ic-plus-h {
  position: absolute; width: 60%; height: 4rpx;
  background: $c; top: 50%; left: 20%; border-radius: 4rpx;
  margin-top: -2rpx;
}
.ic-plus-v {
  position: absolute; width: 4rpx; height: 60%;
  background: $c; left: 50%; top: 20%; border-radius: 4rpx;
  margin-left: -2rpx;
}

// ======== MESSAGE ========
.ic-msg {
  position: absolute; width: 82%; height: 66%;
  border: 3rpx solid $c; border-radius: 10rpx;
  top: 10%; left: 9%;
  &::after {
    content: ''; position: absolute; width: 22rpx; height: 22rpx;
    border-right: 3rpx solid $c; border-bottom: 3rpx solid $c;
    bottom: -15rpx; left: 14rpx; transform: rotate(45deg);
  }
}

// ======== GEAR ========
.ic-gear {
  position: absolute; width: 28%; height: 28%;
  border: 3rpx solid $c; border-radius: 50%;
  top: 36%; left: 36%;
  box-shadow:
    -18rpx 0 0 -5rpx $c,
    18rpx 0 0 -5rpx $c,
    0 -18rpx 0 -5rpx $c,
    0 18rpx 0 -5rpx $c;
}

// ======== DOT ========
.ic-dot {
  position: absolute; width: 36%; height: 36%;
  border-radius: 50%; background: $c;
  top: 32%; left: 32%;
}
</style>
