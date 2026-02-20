<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router';
import { registerUser as signup } from '../services/auth';

// import LoginForm from './LoginForm.vue';

const router = useRouter()

const auth = reactive({
  username:'',
  password:'',
  email:'',
})

async function registerUser(){
  try {
    const response = await signup(auth)
    console.log(response)
  } catch (error) {
    console.log(error)
  }

  // router.push("/login")
}
</script>

<template>
 <main class="bimg h-screen flex items-center justify-center bg-gray-800">
    <section class="bg-white rounded-2xl p-5 md:p-10 md:w-1/3">
      <h3 class="font-bold text-xl text-gray-800 mb-5">Register</h3>
        <el-form label-position="top" @submit.prevent="registerUser()">

        <el-form-item label="Username">
          <el-input v-model="auth.username" size="large" placeholder="Username" />
        </el-form-item>

        <el-form-item label="Email">
          <el-input
            v-model="auth.email"
            size="large"
            type="email"
            placeholder="example@example.com"
          />
        </el-form-item>

        <el-form-item label="Password">
          <el-input
            v-model="auth.password"
            size="large"
            type="password"
            placeholder="Password"
            show-password
          />
        </el-form-item>
        
        <el-button class="!bg-gray-800 !text-white" @click="registerUser()">Sign up</el-button>
        <h2 class="pt-8 cursor-pointer">Already have an account? 
          <router-link to="/login" class="text-blue-600">Login</router-link>
        </h2>
        </el-form>
        </section>
        </main>



</template>