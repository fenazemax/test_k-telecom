<script setup lang="ts">
import { BaseInput } from '@/shared/input'
import { NFlex, NForm } from 'naive-ui'
import { BaseButton } from '@/shared/button'
import { useRegisterForm } from '../model/registerForm'

const { onSubmit, handleRedirect, isFormValid } = useRegisterForm()
</script>

<template>
  <n-form @submit.prevent="onSubmit" size="large">
    <n-flex vertical>
      <base-input name="login" :required="true" label="Логин" />
      <base-input name="password" :required="true" label="Пароль" type="password" />
      <base-input name="name" :required="true" label="Имя"></base-input>
      <base-button attr-type="submit" :disable="!isFormValid" @click="onSubmit"
        >Регистрация</base-button
      >
      <base-button type="primary" @click="handleRedirect" quaternary>Войти</base-button>
    </n-flex>
  </n-form>
</template>
