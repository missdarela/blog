import {ref,reactive} from "vue";

export const useUserStore = defineStore('counter', () => {
    const user = ref({})
    const auth = ref({
        refresh:'',
        token:'',
    })

    function setUser (params){
        user.value = params
    }

    function setAuth (params){
        auth.value = params
    }

  
    return { user, auth }
  })