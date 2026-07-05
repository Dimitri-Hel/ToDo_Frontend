<template>
    <div class="login-block">
        <span class="header">Welcome</span>
        <span class="cta">Sign in and continue</span>
        <input class="email-input-field" v-model="email" type="email" placeholder="Email" />
        <input class="password-input-field" v-model="password" type="password" placeholder="Password" />
        <span class="message">{{message}}</span>
        <button class="forget-password" @click="GoToResetPassword">Forget password?</button>
        <button class="sign-in" @click="HandleLogin">Sign in</button>
        <button class="sign-up" @click="GoToSignUp">No account yet? Sign up here</button>
    </div>
</template>

<script setup>
    import { ref } from 'vue'
    import { useRouter } from 'vue-router'
    import { RequestFunction } from '../Services/RequestHandler.js'
    
    const email = ref('')
    const password = ref('')
    const router = useRouter()
    let message = ref('')
     async function HandleLogin(){
        let requestData = ({
            email: email.value,
            password: password.value,})

        let response = await RequestFunction('/user/login', 'POST', requestData)
        if(!response.data.status){
            if(response.data.status === 500)
            {
                message.value = "Something went wrong on our end. Please try again later."
            }
            message.value = response.data.message
            return 
        }
        if(response.data.status){
            const token = response.data.token
            const refreshToken = response.data.refreshToken
            localStorage.setItem('token', token)
            localStorage.setItem('refreshToken', refreshToken)
            router.push('/WorkStation')
        }
    }

    function GoToSignUp(){
        router.push('/Register')
    }

    function GoToResetPassword(){
        router.push('/ResetPassword')
    }
</script>

<style scoped>
    .login-block{
        max-width: 450px;
        min-width: 300px;
        width: 30%;
        max-height: 900px;
        min-height: 400px;
        height: 40%;
        background-color: rgb(255, 255, 255);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        padding: 50px;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        align-items: flex-start;
    }

    .header{
        font-size: 2.2rem;
        font-weight: bold;
        color: rgb(79, 19, 231);
    }

    .cta{
        font-size: 1.3rem;
        font-weight: bold;
    }

    .email-input-field{
        height: auto;
        padding: 0.6rem;
        width: 80%;
        min-width: 200px;
        font-size: 0.8rem;
        border: 1px solid black;
        background-color: rgb(255, 255, 255);
        margin-top: 1rem;
        border-radius: 3px;
    }

    .password-input-field{
        height: auto;
        padding: 0.6rem;
        width: 80%;
        min-width: 200px;
        font-size: 0.8rem;
        border: 1px solid black;
        background-color: rgb(255, 255, 255);
        margin-top: 0.7rem;
        border-radius: 3px;
    }

    .forget-password{
        margin-top: 1.1rem;
        padding: 0;
        border: none;
        background-color: rgba(0, 0, 0, 0);
        font-size: 1rem;
    }

    .forget-password:hover{
        text-decoration: underline;
        color: #3f51b5;
    }

    .forget-password:focus{
        border: none;
        box-shadow: none;
        outline: none;
    }

     .forget-password:active{
        color: #7185dc;
    }

    .sign-in{
        margin-top: 1.5rem;
        background-color: rgb(79, 19, 231);
        padding: 0.6rem;
        font-weight: bold;
        color: white;
        width: 86%;
        min-width: 220px;
        height: auto;
        border-radius: 7px;
    }

    .sign-in:hover{
        background-color: rgb(99, 39, 251);
    }

    .sign-up{
        margin-top: 1.1rem;
        padding: 0;
        border: none;
        background-color: rgba(0, 0, 0, 0);
        font-size: 1rem;
    }

    .sign-up:hover{
        text-decoration: underline;
        color: #3f51b5;
    }

    .sign-up:focus{
        border: none;
        box-shadow: none;
        outline: none;
    }

    .sign-up:active{
        color: #7185dc;
    }

    .message{
        font-size: 0.81rem;
        font-weight: bold;
        color: red;
        margin-top: 0.5rem;
    }

    .message:empty{
        margin: 0;
        padding: 0;
        display: none;
    }
</style>
