// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'
import eslintConfigPrettier from 'eslint-config-prettier'

export default withNuxt(
  // 讓 Prettier 負責格式化，關閉 ESLint 中會衝突的格式規則
  eslintConfigPrettier,
).append({
  rules: {
    'vue/multi-word-component-names': 'off',
    // shadcn-vue 元件刻意省略 prop 預設值
    'vue/require-default-prop': 'off',
  },
})
