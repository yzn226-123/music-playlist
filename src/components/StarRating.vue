<template>
  <div class="stars" :class="{ readonly: readonly }">
    <button
      v-for="n in 5"
      :key="n"
      type="button"
      class="star"
      :class="{ on: n <= rating }"
      :title="readonly ? `${rating} 星` : `打 ${n} 星`"
      @click="onClick(n)"
    >
      ★
    </button>
  </div>
</template>

<script>
export default {
  name: 'StarRating',
  props: {
    rating: { type: Number, default: 0 },
    readonly: { type: Boolean, default: false }
  },
  methods: {
    onClick(n) {
      if (this.readonly) return
      this.$emit('change', n)
    }
  }
}
</script>

<style scoped>
.stars {
  display: inline-flex;
  gap: 2px;
}
.star {
  border: none;
  background: transparent;
  padding: 0;
  font-size: 16px;
  line-height: 1;
  color: #3a4252;
  cursor: pointer;
  transition: color 0.15s, transform 0.15s;
}
.star:hover {
  transform: scale(1.15);
}
.star.on {
  color: #ffc857;
}
.readonly .star {
  cursor: default;
}
.readonly .star:hover {
  transform: none;
}
</style>
