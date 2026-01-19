import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    // Бүх форматтай холбоотой хатуу дүрмүүдийг унтраах
    '@stylistic/quotes': 'off', // Хашилтын алдааг унтраах
    '@stylistic/semi': 'off', // Цэгтэй таслалын алдааг унтраах
    '@stylistic/comma-dangle': 'off', // Төгсгөлийн таслалын алдааг унтраах
    'vue/multi-word-component-names': 'off', // Файлын нэрний алдааг унтраах
    'vue/singleline-html-element-content-newline': 'off', // HTML шинэ мөрний алдаа
    'vue/max-attributes-per-line': 'off', // Нэг мөрөнд олон атрибут бичихийг зөвшөөрөх
    'vue/first-attribute-linebreak': 'off', // Атрибут заавал шинэ мөрөөс эхлэхийг унтраах
    'vue/no-unused-vars': 'off', // Ашиглаагүй хувьсагчийн алдааг унтраах
    '@typescript-eslint/no-unused-vars': 'off', // TypeScript талын анхааруулгыг унтраах
  },
})
