<script setup>
  import {reactive,ref} from "vue";
  import { useRouter } from 'vue-router';
  import { loginUser } from "../services/auth";

  const router = useRouter()

  const login = reactive({
    email:'',
    password:''
  });

  async function loginAuth(){
    try {
      const response = await loginUser(login);
      console.log(response)
      
    } catch (error) {
      console.log(error)
    }
    // router.push('/dashboard')

  }

</script>

<template>
    <main class="bimg h-screen flex items-center justify-center bg-gray-800">
       <section class="bg-white rounded-2xl p-5 md:p-10 md:w-1/3">
         <h3 class="font-bold text-xl text-gray-800 mb-5">Sign In</h3>
           <el-form label-position="top" @submit.prevent="loginAuth()">
   
           <el-form-item label="Email">
             <el-input
               v-model="login.email"
               size="large"
               type="email"
               placeholder="example@example.com"
             />
           </el-form-item>
   
           <el-form-item label="Password">
             <el-input
               v-model="login.password"
               size="large"
               type="password"
               placeholder="Password"
               show-password
             />
           </el-form-item>
           
           <el-button class="!bg-gray-800 !text-white" @click="loginAuth()">Login</el-button>
           <h2 class="pt-8 cursor-pointer">No account? 
             <router-link to="/signup" class="text-blue-600">Sign Up</router-link>
           </h2>
           </el-form>
           </section>
           </main>
   
   
   
   </template>