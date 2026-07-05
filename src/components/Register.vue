<template>
    <div class="register-block">
        <span class="header">Sign up</span>
        <span class="cta">Create an account and sign up</span>
        <input class="email-input-field" v-model="email" type="email" placeholder="Email" />
        <input class="password-input-field" v-model="password" type="password" placeholder="Password" />
        <input class="validate-password-input-field" v-model="validatePassword" type="password" placeholder="Confirm Password" />
        <span class="message">{{message}}</span>
        <button class="sign-up" @click="SignUp">sign up</button>
        <button class="back-to-login" @click="GoToLogin">Have an account already?</button>
    </div>
</template>

<script setup>
    import { useRouter } from 'vue-router'
    import { ref } from 'vue'
    import { RequestFunction } from '../Services/RequestHandler.js'

    const email = ref('')
    const password = ref('')
    const validatePassword = ref('')
    let message = ref('')
    const router = useRouter()

    async function SignUp(){
        let requestData = ({
            email: email.value,
            password: password.value,
            validatePassword: validatePassword.value})
    
        let response = await RequestFunction('/user/register', 'POST', requestData) 
        if(!response.data.successful){
            if(response.data.status === 500)
            {
                message.value = "Something went wrong on our end. Please try again later."
            }
            message.value = response.data.message
            return 
        }
        if(response.data.successful){
            router.push('/Main-Page')
        }
    }

    function GoToLogin(){
        router.push('/');
    }
</script>

<style scoped>
    .register-block{
        max-width: 450px;
        min-width: 300px;
        width: 30%;
        max-height: 700px;
        min-height: 400px;
        height: 40%;
        background-color: rgb(255, 255, 255);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        padding: 50px;
        display: flex;
        border-radius: 10px;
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

    .validate-password-input-field{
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

    .sign-up{
        margin-top: 1.2rem;
        background-color: rgb(79, 19, 231);
        padding: 0.6rem;
        font-weight: bold;
        color: white;
        width: 86%;
        min-width: 200px;
        height: auto;
        border-radius: 7px;
    }

    .sign-up:hover{
        background-color: rgb(99, 39, 251);
    }

    .back-to-login{
        margin-top: 1.1rem;
        padding: 0;
        border: none;
        background-color: rgba(0, 0, 0, 0);
        font-size: 1rem;
    }

    .back-to-login:hover{
        text-decoration: underline;
        color: #3f51b5;
    }

    .back-to-login:focus{
        border: none;
        box-shadow: none;
        outline: none;
    }

    .back-to-login:active{
        color: #7185dc;
    }

    .message{
        font-size: 0.81rem;
        font-weight: bold;
        color: rgb(255, 0, 0);
        margin-top: 0.5rem;
    }
</style>