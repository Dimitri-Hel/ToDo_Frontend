<template>
    <div class="reset-password-block">
        <span class="header">Reset Password</span>
        <span class="cta">Enter your email address below and we'll email you a reset link.</span>
        <input class="email-input-field" v-model="email" type="email" placeholder="Email" />
        <span class="message">{{message}}</span>
        <button class="reset-password" @click="HandleResetPassword">Reset Password</button>
        <button class="back-to-sign-in" @click="GoToLogin">Back to sign in</button>
    </div>
</template>

<script setup>
    import { useRouter } from 'vue-router'
    import { ref } from 'vue'
    import { RequestFunction } from '../Services/RequestHandler'

    const router = useRouter()
    const email = ref('')
    let message = ref('')

    async function HandleResetPassword(){
        let requestData = ({
            email: email.value})
        let response = await RequestFunction('/user/resetPassword', 'POST', requestData)
        if(!response.data.successful){
            if(response.data.status === 500)
            {
                message.value = "Something went wrong on our end. Please try again later."
            }
            message.value = response.data.message
            return 
        }
        message.value = response.data.message
    }

    function GoToLogin(){
        router.push('/')
    }
</script>

<style scoped>
    .reset-password-block{
        max-width: 450px;
        min-width: 300px;
        width: 30%;
        max-height: 300px;
        min-height: 200px;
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
        font-size: 1rem;
        text-align: left;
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

     .reset-password{
        margin-top: 0.9rem;
        background-color: rgb(79, 19, 231);
        padding: 0.6rem;
        font-weight: bold;
        color: white;
        width: 86%;
        min-width: 220px;
        height: auto;
        border-radius: 7px;
    }

    .reset-password:hover{
        background-color: rgb(99, 39, 251);
    }

     .back-to-sign-in{
        margin-top: 1.1rem;
        padding: 0;
        border: none;
        background-color: rgba(0, 0, 0, 0);
        font-size: 1rem;
    }

    .back-to-sign-in:hover{
        text-decoration: underline;
        color: #3f51b5;
    }

    .back-to-sign-in:focus{
        border: none;
        box-shadow: none;
        outline: none;
    }

    .back-to-sign-in:active{
        color: #7185dc;
    }

    .message{
        font-size: 0.81rem;
        font-weight: bold;
        color: rgb(255, 0, 0);
        margin-top: 0.5rem;
    }
</style>