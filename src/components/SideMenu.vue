<template>
    <div v-if="isOpen" class="sidemenu-block">
        <span class="header">LifeSupportSystem<button class="sidemenuheader-button" @click="CloseSideMenu"><svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="black"><path d="M440-280v-400L240-480l200 200Zm80 160h80v-720h-80v720Z"/></svg></button></span>
        <div class="line"></div>
        <button class="sidemenu-button"  :class="{ active: isActive('/WorkStation') }" @click="GoToHandler('/WorkStation')"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="black"><path d="M480-540ZM80-160v-80h400v80H80Zm120-120q-33 0-56.5-23.5T120-360v-360q0-33 23.5-56.5T200-800h560q33 0 56.5 23.5T840-720H200v360h280v80H200Zm600 40v-320H640v320h160Zm-180 80q-25 0-42.5-17.5T560-220v-360q0-25 17.5-42.5T620-640h200q25 0 42.5 17.5T880-580v360q0 25-17.5 42.5T820-160H620Zm100-300q13 0 21.5-9t8.5-21q0-13-8.5-21.5T720-520q-12 0-21 8.5t-9 21.5q0 12 9 21t21 9Zm0 60Z"/></svg>WorkStation</button>
        <button class="sidemenu-button"  :class="{ active: isActive('/FitnessAndHealth') }" @click="GoToHandler('/FitnessAndHealth')"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="black"><path d="M300-840q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 5-.5 10t-.5 10h-80q1-5 1-10v-10q0-60-40-100t-100-40q-47 0-87 26.5T518-666h-76q-15-41-55-67.5T300-760q-60 0-100 40t-40 100v10q0 5 1 10H81q0-5-.5-10t-.5-10q0-94 63-157t157-63Zm-88 480h112q32 31 70 67t86 79q48-43 86-79t70-67h113q-38 42-90 91T538-158l-58 52-58-52q-69-62-120.5-111T212-360Zm230 40q13 0 22.5-7.5T478-347l54-163 35 52q5 8 14 13t19 5h320v-80H623l-69-102q-6-9-15.5-13.5T518-640q-13 0-22.5 7.5T482-613l-54 162-34-51q-5-8-14-13t-19-5H40v80h297l69 102q6 9 15.5 13.5T442-320Zm38-167Z"/></svg>Fitness And Health</button>
        <button class="sidemenu-button"  :class="{ active: isActive('/Notifications') }" @click="GoToHandler('/Notifications')"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="black"><path d="M480-80q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80Zm0-420ZM160-200v-80h80v-280q0-83 50-147.5T420-792v-28q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v13q-11 22-16 45t-4 47q-10-2-19.5-3.5T480-720q-66 0-113 47t-47 113v280h320v-257q18 8 38.5 12.5T720-520v240h80v80H160Zm560-400q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35Z"/></svg>Notifications</button>
        <button class="sidemenu-button"  :class="{ active: isActive('/AppointmentBook') }" @click="GoToHandler('/AppointmentBook')"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="black"><path d="M580-240q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Zm0-480h560v-80H200v80Zm0 0v-80 80Z"/></svg>Appointment book</button>
        <button class="sidemenu-button"  :class="{ active: isActive('/PersonalAnalytics') }" @click="GoToHandler('/PersonalAnalytics')"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="black"><path d="M320-414v-306h120v306l-60-56-60 56Zm200 60v-526h120v406L520-354ZM120-216v-344h120v224L120-216Zm0 98 258-258 142 122 224-224h-64v-80h200v200h-80v-64L524-146 382-268 232-118H120Z"/></svg>Personal Analytics</button>
        <div class="line"></div>
        <button class="sidemenu-button-logout" @click="GoToHandler('/')"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="black"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z"/></svg>Logout</button>
    </div>

    <div v-if="!isOpen" class="closed-sidemenu-block">
        <button class="closed-sidemenu-button" @click="CloseSideMenu"><svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="black"><path d="M360-120v-720h80v720h-80Zm160-160v-400l200 200-200 200Z"/></svg></button>
    </div>
</template>

<script setup>
    import { useRouter, useRoute } from 'vue-router'
    import { ref } from 'vue'

    const route = useRoute()
    const router = useRouter()
    const isOpen = ref(true)

    function CloseSideMenu(){
        isOpen.value = !isOpen.value
    }
    
    function GoToHandler(route)
    {
        if(route == '/')
        {
            localStorage.removeItem('token')
        }
        router.push(route)
    }

    function isActive(path) 
    {
        return route.path === path
    }
</script>

<style scoped>
    .header{
        display: flex;
        height: auto;
        width: 80%;
        min-width: 200px;
        margin-top: 1rem;
        font-size: 1.4rem;
        font-weight: bold;
        color: #4f13e7;
        margin-bottom: 1rem;
        align-items: center;
        gap: 2.6rem;
    }

    .sidemenuheader-button{
        background-color: rgba(0, 0, 0, 0);
        border: none; 
        padding: 0px;
        margin: 0px;
    }

    .sidemenuheader-button:focus{
        outline: none;
        border: none;
    }

    .closed-sidemenu-block{
        background-color: white;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        position: fixed;
        left: 0px;
        top: 0px;
        height: 11vh;
        width: 2vw;
        border-bottom-right-radius: 10px;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        z-index: 4;
    }

    .closed-sidemenu-button{
        margin: 0px;
        padding: 0px;
        background-color: rgba(0, 0, 0, 0);
        border: none;
        outline: none;
    }

    .closed-sidemenu-button:hover{
        border: none;
        outline: none;
    }

    .closed-sidemenu-button:focus{
        outline: none;
        border: none;
    }

    .line{
        background-color: rgba(0, 0, 0, 0.445);
        width: 90%;
        min-width: 200px;
        height: 1px;
        margin-top: 0.3rem;
    }

    .sidemenu-block{
        display: flex;
        flex-direction: column;
        height: 100%;
        max-width: 300px;
        min-width: 150px;
        width: 30%;
        border-top-right-radius: 10px;
        border-bottom-right-radius: 10px;
        background-color: rgb(255, 255, 255);
        position: fixed;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        left: 0px;
        z-index: 5;
        align-items: center;
    }

    .sidemenu-button{
        margin-top: 0.4rem;
        background-color: rgb(255, 255, 255);
        width: 90%;
        font-weight: bold;
        font-size: 1rem;
        min-width: 200px;
        padding: 1rem;
        text-align: left;
        height: auto;
        border: none;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .sidemenu-button:hover{
        background-color: rgb(240, 240, 240);
        border: none;
    }

    .sidemenu-button:focus{
        border: none;
        outline:none;
    }

    .sidemenu-button-logout{
        margin-top: 0.4rem;
        background-color: rgb(255, 255, 255);
        width: 90%;
        font-weight: bold;
        min-width: 200px;
        padding: 1rem;
        text-align: left;
        height: auto;
        border: none;
        display: flex;
        align-items: center;
        gap: 0.4rem;
    }

    .sidemenu-button-logout:hover{
        background-color: rgb(240, 240, 240);
        border: none;
    }

    .active{
        background-color: #4f13e7;
        font-weight: bold;
        color: white;
        box-shadow: 0 4px 4px rgba(0, 0, 0, 0.217);
    }

    .active svg{
        fill: white;
    }

    .active:hover{
        background-color: #4f13e7;
        font-weight: bold;
        color: white;
    }
    .sidemenu-button-logout:focus{
        border: none;
        outline:none;
    }
</style>