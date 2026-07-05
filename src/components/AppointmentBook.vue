<template>
    <SideMenu />
    <div class="agenda">
        <FullCalendar ref="calendarRef" :options="calendarOptions" />
    </div>
    <div v-if="showAddAppointment" class="add-appointment-menu">
        <p class="event-title-input-span">Event Title:</p>
        <input class="input" type="text" placeholder="Title" v-model="title">
        <p class="event-start-input-span">Start Time:</p>
        <input class="input" type="datetime-local" v-model="time">
        <p class="event-end-input-span">Time Duration:</p>
        <input class="input" type="time" v-model="duration">
        <button @click="createAppointment" class="add-event-button">Add Event</button>
    </div>
    <div v-if="showEventMenu" class="event-menu">
        <p>{{eventTitle}}</p>
        <div class="container">
            <button class="event-edit-button" @click="EditAppointment">Edit</button>
            <button class="event-delete-button" @click="DeleteAppointment">Delete</button>
        </div>
    </div>
    <div v-if="showEventEditMenu" class="edit-appointment-container"> 
        <div v-if="showEventEditMenu" class="edit-appointment-menu">
        <p class="event-title-input-span">Event Title:</p>
        <input class="input" type="text" placeholder="Title" v-model="editTitle">
        <p class="event-start-input-span">Start Time:</p>
        <input class="input" type="datetime-local" v-model="editStart">
        <p class="event-end-input-span">Time Duration:</p>
        <input class="input" type="time" v-model="editDuration">
        <button @click="updateAppointment" class="add-event-button">Update Event</button>
        <button @click="closeEditMenu" class="close-button">
<svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="white"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg></button>
    </div>
    </div>
</template>

<script setup>
    import SideMenu from './SideMenu.vue'
    import FullCalendar from '@fullcalendar/vue3'
    import dayGridPlugin from '@fullcalendar/daygrid'
    import timeGridPlugin from '@fullcalendar/timegrid'
    import { RequestFunction } from '../Services/RequestHandler.js'
    import { ref, onMounted } from 'vue'

    let eventTitle = ref('')
    let secondaryKey = ref('')
    let editTitle = ref('')
    let editStart = ref('')
    let editDuration = ref('')
    let showAddAppointment = ref(false)
    let showEventMenu = ref(false)
    let showEventEditMenu = ref(false)
    let appointments = ref([])
    let title = ref('')
    let time = ref('')
    let duration = ref('')
    const calendarRef = ref(null)
    let calendarOptions = ref({
        plugins: [dayGridPlugin, timeGridPlugin],
        initialView: 'dayGridMonth',
        allDaySlot: false,
        events: appointments,
        height: 'auto',
        locale: 'nl',
        slotLabelFormat: {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
        },
        eventTimeFormat: {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
        },

        eventClick(info){
            eventTitle = info.event.title
            secondaryKey.value = info.event.extendedProps.secondaryKey
            editTitle.value = info.event.title
            editStart.value = toDatetimeLocalString(info.event.start)
            console.log(info.event.extendedProps.duration)
            editDuration.value = info.event.extendedProps.duration
            console.log(editDuration.value)
            showEventMenu.value = !showEventMenu.value
        },
        
        customButtons: {
            addEvent: {
                text: 'Add Event',
                click() {
                    showAddAppointment.value = !showAddAppointment.value
                }
            },
            toggleDayGrid: {
                text: 'Toggle View', 
                click() {
                    const calendarApi = calendarRef.value.getApi()
                    switch (calendarApi.view.type) {
                        case 'dayGridMonth':
                        calendarApi.changeView('timeGridWeek')
                        break
                        case 'timeGridWeek':
                        calendarApi.changeView('dayGridMonth')
                        break
                    }
                }
            }
        },
        headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'toggleDayGrid,addEvent' // this must match the key in customButtons
        }
    })

     onMounted(() => {
        getAppointments()
    })

    async function createAppointment(){
        showAddAppointment.value = !showAddAppointment.value
        let data = ({
            title: title.value,
            start: time.value,
            duration: duration.value,
        })
        await RequestFunction('/appointment', 'POST', data)
        getAppointments()
        title.value = ''
        time.value = ''
        duration.value = ''
    }

    async function getAppointments()
    {
        let response = await RequestFunction('/appointment', 'GET', null)
        appointments.value = response.data.appointmentList.map(appt => ({
  title: appt.title,
  start: appt.start,
  end: appt.end,
  extendedProps: {
    duration: appt.duration,
    secondaryKey: appt.secondaryKey
  }
}))
    }

    async function DeleteAppointment()
    {
        showEventMenu.value = !showEventMenu.value
        let data = ({
            secondaryKey: secondaryKey.value
        })
        await RequestFunction('/appointment', 'DELETE', data)
        getAppointments()
    }

    function EditAppointment()
    {
        showEventEditMenu.value = !showEventEditMenu.value
    }

    function toggleDayGrid()
    {
        const calendarApi = calendarRef.value.getApi()
        switch (calendarApi.view.type)
        {
            case 'dayGridMonth':
                calendarApi.changeView('timeGridWeek')
                break
            case 'timeGridWeek':
                calendarApi.changeView('dayGridMonth')
                break
        }    
    }

    function toDatetimeLocalString(date) {
    if (!date) return '';
    const pad = n => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
</script>

<style scoped>
    .agenda{
        height: 100%;
        padding: 0rem;
        border: 1px solid grey;
        border-radius: 15px;
        overflow: auto;
        scrollbar-width: none;
        margin: 1.5rem;
    }

    .event-menu{
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        padding: 1rem;
        height: auto;
        width: 20vw;
        background-color: white;
        border: 1px solid rgba(0, 0, 0, 0.304);
        border-radius: 15px;
        z-index: 3;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.336);
        color: black;
        font-weight: bold;
        font-size: 16px;
    }

    .container{
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        width: 100%;
        height: auto;
        margin-top: 1.5rem;
    }

    .event-edit-button{
        padding-left: 12px;
        padding-right: 12px;
        background-color: rgb(255, 153, 0);
        width: 80px;
        height: 40px;
        color: white;
        font-weight: bold;
        font-size: 14px;
    }

    .event-edit-button:hover{
        background-color: rgb(252, 169, 44);
        outline: none;
        border: none;
    }

    .close-button{
        position: absolute;
        top: 0.5rem;
        right: 0.5rem;
        background-color: red;
        width: 2rem;
        height: 2rem;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 17px;
    }
    .event-edit-button:focus{
        outline: none;
        border: none;
    }

    .event-delete-button{
        padding-left: 12px;
        padding-right: 12px;
        background-color: rgb(255, 0, 0);
        width: 80px;
        height: 40px;
        color: white;
        font-weight: bold;
        font-size: 14px;
    }

    .event-delete-button:hover{
        background-color: rgb(255, 62, 62);
        outline: none;
        border: none;
    }

    .event-delete-button:focus{
        outline: none;
        border: none;
    }

    ::v-deep .fc-timegrid-col {
        border: 1px solid #000000 !important;
        background-color: white;
    }

    .edit-appointment-container{
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 3;
        height: auto;
        width: 30vw;
    }

    .edit-appointment-menu{
        position: relative;
        border-radius: 15px;
        background-color: rgb(255, 255, 255);
        border: 1px solid rgb(198, 198, 198);
        display: flex;
        height: 100%;
        width: 100%;
        flex-direction: column;
        justify-content: flex-start;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.336);
    }

    .add-appointment-menu{
        height: auto;
        width: 30vw;
        background-color: rgb(255, 255, 255);
        position: absolute;
        border: 1px solid rgb(198, 198, 198);
        top: 50%;
        border-radius: 15px;
        left: 50%;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        transform: translate(-50%, -50%);
        z-index: 3;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.336);
    }

    .event-title-input-span{
        font-weight: bold;
        font-size: 0.9rem;
        text-align: start;
        color: black;
        margin-left: 1.5rem;
        margin-top: 1rem !important;
        margin-bottom: 0px !important;
    }

    .event-start-input-span{
        font-weight: bold;
        font-size: 0.9rem;
        text-align: start;
        color: black;
        margin-left: 1.5rem;
        margin-top: 0px !important;
        margin-bottom: 0px !important;
    }

    .event-end-input-span{
        font-weight: bold;
        font-size: 0.9rem;
        text-align: start;
        color: black;
        margin-left: 1.5rem;
        margin-top: 0px !important;
        margin-bottom: 0px !important;
    }

    .input{
        height: 1.5rem;
        width: auto;
        max-width: 16rem;
        margin-left: 1.5rem;
        margin-top: 0px !important;
        margin-bottom: 1rem !important;
    }

    .add-event-button{
        background-color: rgb(79, 19, 231);
        padding: 0.6rem;
        font-size: 0.8rem;
        font-weight: bold;
        color: white;
        height: auto;
        min-width: 180px;
        margin-left: 1.5rem;
        width: 20%;
        margin-top: 0.4rem;
        border-radius: 7px !important;
        border: none !important;
        outline: none !important;
        margin-right: 1rem;
        margin-bottom: 1rem;
    }


    ::v-deep .fc-timegrid-slot {
         border-top: 1.5px solid #00000014 !important; /* make lines thicker/darker */
    }

    ::v-deep .fc-timegrid-slot-label {
        border-right: 1px solid black;
        color: rgb(0, 0, 0);
        font-weight: bold;
        font-size: 0.7rem;
    }

    ::v-deep .fc-toggleDayGrid-button {
        background-color: rgb(79, 19, 231);
        padding: 0.6rem;
        font-size: 0.8rem;
        font-weight: bold;
        color: white;
        height: auto;
        border-radius: 7px !important;
        border: none !important;
        outline: none !important;
        margin-right: 1rem;
    }

    ::v-deep .fc-addEvent-button {
        background-color: rgb(79, 19, 231);
        padding: 0.6rem;
        font-size: 0.8rem;
        font-weight: bold;
        color: white;
        height: auto;
        border-radius: 7px !important;
        border: none !important;
        outline: none !important;
    }

    ::v-deep .fc-addEvent-button:hover{
        border: none !important;
        outline: none !important;
        background-color: rgb(99, 39, 251);
        box-shadow: none;
    }

    ::v-deep .fc-addEvent-button:focus{
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
    }

    ::v-deep .fc-addEvent-button:active{
        border: none !important;
        outline: none !important;
        box-shadow: none;
    }


    ::v-deep .fc-toggleDayGrid-button:hover{
        border: none !important;
        outline: none !important;
        background-color: rgb(99, 39, 251);
        box-shadow: none;
    }

    ::v-deep .fc-daygrid-day-number{
        color: black;
    }

    ::v-deep .fc-toggleDayGrid-button:focus{
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
    }

    ::v-deep .fc-toggleDayGrid-button:active{
        border: none !important;
        outline: none !important;
        box-shadow: none;
    }

    ::v-deep .fc-timegrid-axis{
        background-color: white !important;
        border-right: 1px solid black;
        border-bottom: 1px solid black;
    }

    ::v-deep .fc-day-today {
        background-color: rgba(0, 0, 0, 0.167) !important; /* your desired color */
    }

    ::v-deep .fc-daygrid-day {
        background-color: #ffffff !important; /* light blue */
        border: 1px solid black;
        height: 7rem;
    }

    ::v-deep .fc-col-header-cell {
        background-color: #ffffff !important;
        color: #000000 !important;
        width: auto !important;
        font-weight: bold;
        font-size: 0.7rem;
        text-align: center;
        padding: 0.4rem;
        border: 1px solid black;
    }
    
    ::v-deep .fc-col-header-cell a {
        color: #000000 !important;
        text-decoration: none !important; /* optional: remove underline */
        font-weight: bold;
    }

    ::v-deep .fc-header-toolbar{
        display: flex;
        align-items: center;
        justify-content: space-around;
        background-color: white;
        position: sticky;
        z-index: 1;
        padding: 0.5rem;
        margin-bottom: 0px !important;
        box-shadow: 0 4px 4px rgba(0, 0, 0, 0.121);
    }

    ::v-deep .fc-today-button {
        background-color: rgb(79, 19, 231) !important;
        padding: 0.6rem;
        font-size: 0.8rem;
        font-weight: bold;
        color: white;
        height: auto;
        border-radius: 7px !important;
        border: none !important;
        outline: none !important;
        margin-right: 3rem;
    }

    ::v-deep .fc-today-button:hover{
        border: none !important;
        outline: none !important;
        background-color: rgb(99, 39, 251) !important;
        box-shadow: none;
    }

    ::v-deep .fc-today-button:focus{
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
    }

    ::v-deep .fc-prev-button,
    ::v-deep .fc-next-button {
    background-color: #4f13e7 !important;
    color: white !important;
    border: none !important;
    padding: 0.5rem 0.8rem;
    border-radius: 4px;
    cursor: pointer;
    margin: 0 0.25rem;
    display: flex;
    align-items: center
    }

    /* Hover effect */
    ::v-deep .fc-prev-button:hover,
    ::v-deep .fc-next-button:hover {
        background-color: rgb(99, 39, 251) !important;
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
    }

    ::v-deep .fc-prev-button:focus,
    ::v-deep .fc-next-button:focus {
        border: none !important;
        outline: none !important;
        box-shadow: none !important;
    }

    /* Optional: Make the arrow icons bigger (SVG) */
    ::v-deep .fc-prev-button .fc-icon,
    ::v-deep .fc-next-button .fc-icon {
    font-size: 1.4rem;
    }
    ::v-deep .fc-toolbar-title {
        font-size: 1.3rem;
        font-weight: bold;
        color: #000000 !important;
        margin-left: 1rem;
    }

    ::v-deep .fc-scroller{
        overflow: auto !important;
    }
</style>