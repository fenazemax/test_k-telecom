<script setup lang="ts">
import { NFlex, NForm } from 'naive-ui'
import { useRecipeForm } from '../model/recipeForm'
import { BaseInput } from '@/shared/input'
import { BaseButton } from '@/shared/button'
import { ref } from 'vue'

const { onSubmit, isFormValid, values, setFieldValue } = useRecipeForm()

const ingredientInput = ref<string>('')

const handleAdd = () => {
  if (ingredientInput.value.trim()) {
    setFieldValue('ingredients', [...values.ingredients, ingredientInput.value.trim()])
    ingredientInput.value = ''
  }
}
</script>

<template>
  <n-form @submit.prevent="onSubmit" size="large">
    <n-flex vertical>
      <base-input name="name" :required="true" label="Название" />

      <div class="flex items-center">
        <base-input
          v-model="ingredientInput"
          label="Ингредиенты"
          placeholder="Введите ингредиент"
        />
        <base-button
          :disable="ingredientInput.length === 0"
          icon="Add"
          @click="handleAdd"
        ></base-button>
      </div>

      <ul class="flex">
        <li v-for="(ing, i) in values.ingredients" :key="i">
          <p class="bg-gray-200 pl-2 pr-2 rounded-md mr-2 p-px text-sm w-fit">{{ ing }}</p>
        </li>
      </ul>

      <base-input name="category" :required="true" label="Категория" />
      <base-input name="comment" label="Комментарий" type="textarea" />
      <base-button attr-type="submit" :disable="!isFormValid" @click="onSubmit"
        >Добавить</base-button
      >
    </n-flex>
  </n-form>
</template>
