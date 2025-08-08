<script setup lang="ts">
import { BaseInput } from '@/shared/input'
import { BaseButton } from '@/shared/button'
import { NForm, NFlex } from 'naive-ui'
import { useLoginForm } from '../model/loginForm'

const { onSubmit, handleRegister, isFormValid } = useLoginForm()
</script>

<template>
  <n-form @submit.prevent="onSubmit" size="large">
    <n-flex vertical>
      <base-input name="login" :required="true" label="Логин" />
      <base-input name="password" :required="true" label="Пароль" type="password" />
      <base-button type="primary" attr-type="submit" :disabled="!isFormValid" @click="onSubmit"
        >Войти</base-button
      >
      <base-button attr-type="button" @click="handleRegister">Регистрация</base-button>
    </n-flex>
  </n-form>
</template>
