<template>
  <div class="cover" :style="{ background: gradient, width: size + 'px', height: size + 'px' }">
    <span :style="{ fontSize: size * 0.34 + 'px' }">{{ initial }}</span>
  </div>
</template>

<script>
export default {
  name: 'CoverArt',
  props: {
    song: { type: Object, required: true },
    size: { type: Number, default: 72 }
  },
  computed: {
    hue() {
      let hash = 0
      for (const ch of this.song.name) {
        hash = (hash + ch.charCodeAt(0) * 7) % 360
      }
      return hash
    },
    gradient() {
      const h = this.hue
      return `linear-gradient(135deg, hsl(${h}, 72%, 55%), hsl(${(h + 45) % 360}, 78%, 34%))`
    },
    initial() {
      return this.song.name.slice(0, 1)
    }
  }
}
</script>

<style scoped>
.cover {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  color: rgba(255, 255, 255, 0.92);
  font-weight: 700;
  flex-shrink: 0;
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
}
</style>
