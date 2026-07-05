<template>
    <div class="set-new-password-block">
        <span class="header">New Password</span>
        <span class="cta">Choose a new password and confirm it</span>
        <input class="password-input-field" v-model="password" type="password" placeholder="Password">
        <input class="validate-password-input-field" v-model="validatePassword" type="password" placeholder="Confirm Password">
        <span class="message">{{message}}</span>
        <button class="set-password" @click="HandleSetNewPassword">Set Password</button>
    </div>
</template>

<script setup>
    import { ref } from 'vue'
    import { RequestFunction } from '../Services/RequestHandler'
    import { useRoute } from 'vue-router'

    const route = useRoute()
    const token = route.query.token
    const password = ref('')
    const validatePassword = ref('')
    let message = ref('')

    async function HandleSetNewPassword(){
        let requestData = ({
            password: password.value,
            validatePassword: validatePassword.value,
            token: token})
        let response = await RequestFunction('/user/setNewPassword', 'POST', requestData)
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
</script>

<style scoped>
    .set-new-password-block{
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

    .set-password{
        margin-top: 1.8rem;
        background-color: rgb(79, 19, 231);
        padding: 0.6rem;
        font-weight: bold;
        color: white;
        width: 86%;
        min-width: 220px;
        height: auto;
        border-radius: 7px;
    }

     .set-password:hover{
        background-color: rgb(99, 39, 251);
    }

    .message{
        font-size: 0.81rem;
        font-weight: bold;
        color: rgb(255, 0, 0);
        margin-top: 0.5rem;
    }
</style>
