<template>
    <SideMenu />
    <!--WorkStation-->
    <div class="work-station-block">
        <div v-if="showError" class="darkshade-background">
            <div class="error-message-block">
                <div style="margin-top: 1rem; padding: 0;"><svg xmlns="http://www.w3.org/2000/svg" height="70px" viewBox="0 -960 960 960" width="70px" fill="black"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg></div>
                <span class="error-message">{{responseBody}}</span>
                <button @click="ShowError" class="error-button">OK</button>
            </div>
        </div>
        <!--TO DO-->
        <div class="scrum-block">
            <div class="container">
                <span class="header">TO DO</span>
                <button class="add" @click="ShowTaskMenu"><svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="black"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg></button>
            </div>  
            <div class="scrum-card-block">
                <div v-if="taskMenuVisible" class="scrum-card-input">
                <span class="span">Task:</span>
                <input class="scrum-header-input" v-model="task" type="text" placeholder="Task">
                <div style="display: flex; flex-direction: row; gap: 0.3rem; align-items: center;">
                    <span class="span">Sub Tasks:</span>
                    <button class="add-subtask" @click="AddSubtask"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg></button>
                    <button class="add-subtask" @click="RemoveSubtask"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M200-440v-80h560v80H200Z"/></svg></button>
                </div>
                
                <div v-for="(subtask, index) in subTaskList" :key="index" style="display: flex; justify-content: flex-start; width: 100%;">
                    <input style="width: 16rem;" class="scrum-header-input" v-model="subTaskList[index]" type="text" placeholder="Sub Task">
                </div>
                <span class="span">Time estimation:</span>
                <input class="time-estimation-input" v-model="timeEstimation" type="time">
                <span class="span">Due date:</span>
                <input class="due-date-input" v-model="dueDate" type="date">
                <span class="span-category">Add categories:</span>
                <div class="category-input-block" :style="{ backgroundColor: firstCategoryColor }">
                    <input class="category-input" v-model="firstCategory" type="text" placeholder="category">
                    <button class="color-palet-button" @click="ShowColorPicker(1)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                </div>
                <div class="category-input-block" :style="{ backgroundColor: secondCategoryColor }">
                    <input class="category-input" v-model="secondCategory" type="text" placeholder="category">
                    <button class="color-palet-button" @click="ShowColorPicker(2)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                </div>
                <ColorPicker v-model:pureColor="color" :is-widget="true" @update:pureColor="ColorChanged" v-if="isVisible"/>
                <button class="save-task-button" @click="CreateTask">Add Task</button>
            </div>  
                <div class="scrum-card" v-for="task in toDoList" :key="task.id">
                    <div style="display: flex; flex-direction: column;" v-if="task.showCard">
                        <div class="scrum-container-header">
                            <span class="scrum-header">{{task.task}}</span>
                            <span class="due-date">{{task.dueDate}}</span>
                        </div>
                        <div class="card-content-container">
                            <div class="category" :style="{backgroundColor: task.firstCategoryColor}">{{task.firstCategory}}</div>
                            <div class="category" :style="{backgroundColor: task.secondCategoryColor}">{{task.secondCategory}}</div>
                            <button class="delete-task" @click="DeleteTask(task.id)"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="white"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>
                            <button class="extend-card" @click="ExtendCard(task)"><svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="black"><path d="M480-360 280-560h400L480-360Z"/></svg></button>
                        </div>
                        <div v-if="task.extendCard" class="line">
                        </div>
                        <div v-if="task.extendCard" class="card-extented-content-container">
                            <div class="timespent-container">
                                <span class="timespent-header">TimeSpent:</span>
                                <span class="timespent">--:--</span>
                            </div>
                            <div class="time-estimation-container">
                                <span class="time-estimation-header">Time Estimation:</span>
                                <span class="time-estimation">{{task.timeEstimation}}</span>
                            </div>
                        </div>
                        <ul v-if="task.extendCard">
                            <li class="subtask-item" v-for="subTask in task.subTasks" :key="subTask">
                                <div style="display: flex; flex-direction: row; justify-content: flex-start;">
                                    <span style=" display: flex; margin-left: 1rem; text-align: start; color: black; font-size: 0.8rem; font-weight: bold; width: 14rem;">{{subTask}}</span> 
                                </div>
                            </li>
                        </ul>
                        <div v-if="task.extendCard" class="line">
                        </div>
                        <div v-if="task.extendCard" class="extended-content-ux">
                            <button class="edit-button" @click="EditTask(task)"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="white"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg></button>
                            <button class="finish-button" @click="UpdateTask(task.id, 'IN PROGRESS', null)">Start Task</button>
                        </div>
                    </div>
                    <div v-else>
                        <div class="edit-scrum-card-input">
                            <span class="span">Task:</span>
                            <input class="scrum-header-input" v-model="task.task" type="text" placeholder="Task">
                            <div style="display: flex; flex-direction: row; gap: 0.3rem; align-items: center;">
                                <span class="span">Sub Tasks:</span>
                                <button class="add-subtask" @click="EditAddSubtask(task)"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg></button>
                                <button class="add-subtask" @click="EditRemoveSubtask(task)"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M200-440v-80h560v80H200Z"/></svg></button>
                            </div>
                            <div v-for="(subtask, index) in task.subTasks" :key="index" style="display: flex; justify-content: flex-start; width: 100%;">
                                <input style="width: 16rem;" class="scrum-header-input" v-model="task.subTasks[index]" type="text" placeholder="Sub Task">
                            </div>
                             <span class="span">Time estimation:</span>
                            <input class="time-estimation-input" v-model="task.timeEstimationRaw" type="time">
                            <span class="span">Due date:</span>
                            <input class="due-date-input" v-model="task.dueDateRaw" type="date">
                            <span class="span-category">Add categories:</span>
                            <div class="category-input-block" :style="{ backgroundColor: task.firstCategoryColor }">
                                <input class="category-input" v-model="task.firstCategory" type="text" placeholder="category">
                                <button class="color-palet-button" @click="EditShowColorPicker(1)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                            </div>
                            <div class="category-input-block" :style="{ backgroundColor: task.secondCategoryColor }">
                                <input class="category-input" v-model="task.secondCategory" type="text" placeholder="category">
                                <button class="color-palet-button" @click="EditShowColorPicker(2)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                            </div>
                            <ColorPicker v-model:pureColor="color" :is-widget="true" @update:pureColor="EditColorChanged(task)" v-if="isVisible"/>
                            <button class="save-task-button" @click="UpdateTask(null, null, task)">Save Changes</button>
                        </div>
                    </div>
                </div>
            </div> 
        </div>

        <!--IN PROGRESS-->
        <div class="scrum-block">
            <div class="container">
                <span class="header">IN PROGRESS</span>
            </div>
            <div class="scrum-card-block">
                <div class="scrum-card" v-for="task in inProgressList" :key="task.id">
                    <div style="display: flex; flex-direction: column;" v-if="task.showCard">
                        <div class="scrum-container-header">
                            <span class="scrum-header">{{task.task}}</span>
                            <span class="due-date">{{task.dueDate}}</span>
                        </div>  
                        <div class="card-content-container">                      
                            <div class="category" :style="{ backgroundColor: task.firstCategoryColor }">{{ task.firstCategory }}</div>
                            <div class="category" :style="{ backgroundColor: task.secondCategoryColor }">{{ task.secondCategory }}</div>
                            <button class="timer" v-if="!task.timerActive" @click="StartTimer(task, true)"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="white"><path d="M360-840v-80h240v80H360ZM480-80q-74 0-139.5-28.5T226-186q-49-49-77.5-114.5T120-440q0-74 28.5-139.5T226-694q49-49 114.5-77.5T480-800q62 0 119 20t107 58l56-56 56 56-56 56q38 50 58 107t20 119q0 74-28.5 139.5T734-186q-49 49-114.5 77.5T480-80Zm0-80q116 0 198-82t82-198q0-116-82-198t-198-82q-116 0-198 82t-82 198q0 116 82 198t198 82Zm0-280Zm-80 160 240-160-240-160v320Z"/></svg></button>
                            <button class="timer" v-else @click="StartTimer(task, false)"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="white"><path d="M360-840v-80h240v80H360ZM480-80q-74 0-139.5-28.5T226-186q-49-49-77.5-114.5T120-440q0-74 28.5-139.5T226-694q49-49 114.5-77.5T480-800q62 0 119 20t107 58l56-56 56 56-56 56q38 50 58 107t20 119q0 74-28.5 139.5T734-186q-49 49-114.5 77.5T480-80Zm0-80q116 0 198-82t82-198q0-116-82-198t-198-82q-116 0-198 82t-82 198q0 116 82 198t198 82Zm0-280ZM360-280h80v-320h-80v320Zm160 0h80v-320h-80v320Z"/></svg></button>
                            <button class="extend-card" @click="ExtendCard(task)"><svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="black"><path d="M480-360 280-560h400L480-360Z"/></svg></button>
                        </div>
                        <div v-if="task.extendCard" class="line">
                        </div>
                        <div v-if="task.extendCard" class="card-extented-content-container">
                            <div class="timespent-container">
                                <span class="timespent-header">TimeSpent:</span>
                                <span class="timespent">{{task.timeSpent}}</span>
                            </div>
                            <div class="time-estimation-container">
                                <span class="time-estimation-header">Time Estimation:</span>
                                <span class="time-estimation">{{task.timeEstimation}}</span>
                            </div>
                        </div>
                        <ul v-if="task.extendCard">
                            <li class="subtask-item" v-for="subTask in task.subTasks" :key="subTask">
                                <div style="display: flex; flex-direction: row; justify-content: flex-start;">
                                    <span style=" display: flex; margin-left: 1rem; text-align: start; color: black; font-size: 0.8rem; font-weight: bold; width: 14rem;">{{subTask}}</span> 
                                </div>
                            </li>
                        </ul>
                        <div v-if="task.extendCard" class="line">
                        </div>
                        <div v-if="task.extendCard" class="extended-content-ux">
                            <button class="back-to-todo" @click="UpdateTask(task.id, 'TO DO', null)">Revisit Later?</button>
                            <button class="edit-button" @click="EditTask(task)"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="white"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg></button>
                            <button class="finish-button" @click="UpdateTask(task.id, 'DONE', null)">Task Finished?</button>
                        </div>
                    </div>
                    <div v-else>
                        <div class="edit-scrum-card-input">
                            <span class="span">Task:</span>
                            <input class="scrum-header-input" v-model="task.task" type="text" placeholder="Task">
                            <div style="display: flex; flex-direction: row; gap: 0.3rem; align-items: center;">
                                <span class="span">Sub Tasks:</span>
                                <button class="add-subtask" @click="EditAddSubtask(task)"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg></button>
                                <button class="add-subtask" @click="EditRemoveSubtask(task)"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M200-440v-80h560v80H200Z"/></svg></button>
                            </div>
                            <div v-for="(subtask, index) in task.subTasks" :key="index" style="display: flex; justify-content: flex-start; width: 100%;">
                                <input style="width: 16rem;" class="scrum-header-input" v-model="task.subTasks[index]" type="text" placeholder="Sub Task">
                            </div>
                             <span class="span">Time estimation:</span>
                            <input class="time-estimation-input" v-model="task.timeEstimationRaw" type="time">
                            <span class="span">Due date:</span>
                            <input class="due-date-input" v-model="task.dueDateRaw" type="date">
                            <span class="span-category">Add categories:</span>
                            <div class="category-input-block" :style="{ backgroundColor: task.firstCategoryColor }">
                                <input class="category-input" v-model="task.firstCategory" type="text" placeholder="category">
                                <button class="color-palet-button" @click="EditShowColorPicker(1)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                            </div>
                            <div class="category-input-block" :style="{ backgroundColor: task.secondCategoryColor }">
                                <input class="category-input" v-model="task.secondCategory" type="text" placeholder="category">
                                <button class="color-palet-button" @click="EditShowColorPicker(2)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                            </div>
                            <ColorPicker v-model:pureColor="color" :is-widget="true" @update:pureColor="EditColorChanged(task)" v-if="isVisible"/>
                            <button class="save-task-button" @click="UpdateTask(null, null, task)">Save Changes</button>
                        </div>
                    </div>
                </div>
            </div>     
        </div>

        <!--DONE-->
        <div class="scrum-block">
            <div class="container">
                <span class="header">DONE</span>
            </div>
             <div class="scrum-card-block">
                <div class="scrum-card" v-for="task in doneList" :key="task.id">
                    <div style="display: flex; flex-direction: column;" v-if="task.showCard">
                        <div class="scrum-container-header">
                            <span class="scrum-header">{{task.task}}</span>
                            <span class="due-date">{{task.dueDate}}</span>
                        </div>
                        <div class="card-content-container">
                            <div class="category" :style="{ backgroundColor: task.firstCategoryColor }">{{ task.firstCategory }}</div>
                            <div class="category" :style="{ backgroundColor: task.secondCategoryColor }">{{ task.secondCategory }}</div>
                            <button class="delete-task" @click="DeleteTask(task.id)"><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="white"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></button>
                            <button class="extend-card" @click="ExtendCard(task)"><svg xmlns="http://www.w3.org/2000/svg" height="30px" viewBox="0 -960 960 960" width="30px" fill="black"><path d="M480-360 280-560h400L480-360Z"/></svg></button>
                        </div>
                        <div v-if="task.extendCard" class="line">
                        </div>
                        <div v-if="task.extendCard" class="card-extented-content-container">
                            <div class="timespent-container">
                                <span class="timespent-header">TimeSpent:</span>
                                <span class="timespent">{{task.timeSpent}}</span>
                            </div>
                            <div class="time-estimation-container">
                                <span class="time-estimation-header">Time Estimation:</span>
                                <span class="time-estimation">{{task.timeEstimation}}</span>
                            </div>
                        </div>
                        <ul v-if="task.extendCard">
                            <li class="subtask-item" v-for="subTask in task.subTasks" :key="subTask">
                                <div style="display: flex; flex-direction: row; justify-content: flex-start;">
                                    <span style=" display: flex; margin-left: 1rem; text-align: start; color: black; font-size: 0.8rem; font-weight: bold; width: 14rem;">{{subTask}}</span> 
                                </div>
                            </li>
                        </ul>
                        <div v-if="task.extendCard" class="line">
                        </div>
                        <div v-if="task.extendCard" class="extended-content-ux">
                            <button class="back-to-todo" @click="UpdateTask(task.id, 'IN PROGRESS', null)">Not Yet Done?</button>
                            <button class="edit-button" @click="EditTask(task)"><svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="white"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z"/></svg></button>
                        </div>
                    </div>
                    <div v-else>
                        <div class="edit-scrum-card-input">
                            <span class="span">Task:</span>
                            <input class="scrum-header-input" v-model="task.task" type="text" placeholder="Task">
                            <div style="display: flex; flex-direction: row; gap: 0.3rem; align-items: center;">
                                <span class="span">Sub Tasks:</span>
                                <button class="add-subtask" @click="EditAddSubtask(task)"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z"/></svg></button>
                                <button class="add-subtask" @click="EditRemoveSubtask(task)"><svg xmlns="http://www.w3.org/2000/svg" style="display: flex; justify-content: center; align-items: center;" height="16px" viewBox="0 -960 960 960" width="16px" fill="#3f3f3f"><path d="M200-440v-80h560v80H200Z"/></svg></button>
                            </div>
                            <div v-for="(subtask, index) in task.subTasks" :key="index" style="display: flex; justify-content: flex-start; width: 100%;">
                                <input style="width: 16rem;" class="scrum-header-input" v-model="task.subTasks[index]" type="text" placeholder="Sub Task">
                            </div>
                             <span class="span">Time estimation:</span>
                            <input class="time-estimation-input" v-model="task.timeEstimationRaw" type="time">
                            <span class="span">Due date:</span>
                            <input class="due-date-input" v-model="task.dueDateRaw" type="date">
                            <span class="span-category">Add categories:</span>
                            <div class="category-input-block" :style="{ backgroundColor: task.firstCategoryColor }">
                                <input class="category-input" v-model="task.firstCategory" type="text" placeholder="category">
                                <button class="color-palet-button" @click="EditShowColorPicker(1)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                            </div>
                            <div class="category-input-block" :style="{ backgroundColor: task.secondCategoryColor }">
                                <input class="category-input" v-model="task.secondCategory" type="text" placeholder="category">
                                <button class="color-palet-button" @click="EditShowColorPicker(2)"><svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="white"><path d="M346-140 100-386q-10-10-15-22t-5-25q0-13 5-25t15-22l230-229-106-106 62-65 400 400q10 10 14.5 22t4.5 25q0 13-4.5 25T686-386L440-140q-10 10-22 15t-25 5q-13 0-25-5t-22-15Zm47-506L179-432h428L393-646Zm399 526q-36 0-61-25.5T706-208q0-27 13.5-51t30.5-47l42-54 44 54q16 23 30 47t14 51q0 37-26 62.5T792-120Z"/></svg></button>
                            </div>
                            <ColorPicker v-model:pureColor="color" :is-widget="true" @update:pureColor="EditColorChanged(task)" v-if="isVisible"/>
                            <button class="save-task-button" @click="UpdateTask(null, null, task)">Save Changes</button>
                        </div>
                    </div>
                </div> 
            </div>
        </div>
    </div>
</template>

<script setup>
    //Imports
    import SideMenu from './SideMenu.vue'
    import { ref, onMounted } from 'vue'
    import { ColorPicker } from 'vue3-colorpicker'
    import 'vue3-colorpicker/style.css'
    import { RequestFunction } from '../Services/RequestHandler.js'

    //Category variables
    let color = ref('#FF0000')
    let firstCategory = ref('')
    let firstCategoryColor = ref('#3f3f3f')
    let secondCategory = ref('')
    let secondCategoryColor = ref('#3f3f3f')

    //Add Task Menu Variables
    let isVisible = ref(false)
    let taskMenuVisible = ref(false)
    let subTaskList = ref([])
    let number = ref(0)
    let task = ref('')
    let timeEstimation = ref('')
    let dueDate = ref('')

    //WorkStation Variables
    let TaskList = ref([])
    let toDoList = ref([])
    let inProgressList = ref([])
    let doneList = ref([])
    let responseBody = ref('')
    let showError = ref(false)

    onMounted(() => {
        GetTasks()
    })

    //CRUD Methods
    async function CreateTask(){
        let requestData = ({
            task: task.value,
            timeEstimation: timeEstimation.value,
            dueDate: dueDate.value,
            firstCategory: firstCategory.value,
            firstCategoryColor: firstCategoryColor.value,
            secondCategory: secondCategory.value,
            secondCategoryColor: secondCategoryColor.value,
            SubTasks: subTaskList.value,
            scrumStep: 'TO DO'
        })
        for (const value of Object.values(requestData)){
            if(value === null || value === ''){
                responseBody.value = 'Please fill in all given fields'
                showError.value = !showError.value
                return}}

        let response = await RequestFunction('/task', 'POST', requestData)
        if(response.data.status === false){
            responseBody.value = response.data.message
            showError.value = !showError.value
            return
        }
        await GetTasks()
        task.value = ''
        timeEstimation.value = ''
        dueDate.value = ''
        firstCategory.value = ''
        firstCategoryColor.value = ''
        secondCategory.value = ''
        secondCategoryColor.value = ''
        subTaskList.value = []
        taskMenuVisible.value = !taskMenuVisible.value
    }

async function GetTasks() {
    let response = await RequestFunction('/task', 'GET', null)
    if(response.data.status == false)
    {
        responseBody.value = response.data.message
        showError.value = !showError.value
        return
    }
    if (response.data && response.data.tasks) {
        toDoList.value = []
        inProgressList.value = []
        doneList.value = []

        TaskList.value = response.data.tasks.map(task => {
            return {
                ...task,
                dueDateRaw: formatRawDate(task.dueDate), // keep raw date for sorting
                dueDate: formatDate(task.dueDate), // formatted for display
                timeEstimationRaw: task.timeEstimation,
                timeEstimation: formatTime(task.timeEstimation),
                subTasks: [
                    task.subTaskOne,
                    task.subTaskTwo,
                    task.subTaskThree,
                    task.subTaskFour,
                    task.subTaskFive
                ].filter(sub => sub),
                timeSpent: task.timeSpent ? formatTime(task.timeSpent) : '--:--',
                showCard: true
            }
        })

        // Distribute tasks by scrumStep
        TaskList.value.forEach(task => {
            switch (task.scrumStep) {
                case 'TO DO':
                    toDoList.value.push(task)
                    break
                case 'IN PROGRESS':
                    inProgressList.value.push(task)
                    break
                case 'DONE':
                    doneList.value.push(task)
                    break
            }
        })

        // Sort each list by dueDateRaw (ascending)
        const sortByDate = (a, b) => new Date(a.dueDateRaw) - new Date(b.dueDateRaw)
        const sortByDateDescending = (a, b) => new Date(b.dueDateRaw) - new Date(a.dueDateRaw)
        toDoList.value.sort(sortByDate)
        inProgressList.value.sort(sortByDate)
        doneList.value.sort(sortByDateDescending)
    }
}
    async function UpdateTask(id, scrumStep, task)
    {
        let requestData = {};
        if(task === null)
        {
            requestData = {
                id: id,
                extendCard: null,
                timerActive: null,
                task: null,
                timeEstimation: null,
                dueDate: null,
                firstCategory: null,
                firstCategoryColor: null,
                secondCategory: null,
                secondCategoryColor: null,
                subTasks: [null],
                timeSpan: null,
                scrumStep: scrumStep
            }
        }
        else 
        {
            requestData = {
                id: task.id,
                extendCard: null,
                timerActive: null,
                task: task.task,
                timeEstimation: task.timeEstimation,
                dueDate: task.dueDate,
                firstCategory: task.firstCategory,
                firstCategoryColor: task.firstCategoryColor,
                secondCategory: task.secondCategory,
                secondCategoryColor: task.secondCategoryColor,
                subTasks: task.subTasks,
                timeSpan: null,
                scrumStep: null
            }

            let nullCheck = {
                id: task.id,
                task: task.task,
                timeEstimation: task.timeEstimation,
                dueDate: task.dueDate,
                firstCategory: task.firstCategory,
                firstCategoryColor: task.firstCategoryColor,
                secondCategory: task.secondCategory,
                secondCategoryColor: task.secondCategoryColor,
                subTasks: task.subTasks,
            }
            for (const value of Object.values(nullCheck)){
            if(value === null || value === ''){
                responseBody.value = 'Please fill in all given fields'
                showError.value = !showError.value
                return}}
        }
        let response = await RequestFunction('/task', 'PUT', requestData)
        if(response.data.status === false)
        {
            responseBody.value = response.data.message
            showError.value = !showError.value
            return
        }
        await GetTasks()
    }

    async function DeleteTask(id)
    {
        let requestData = ({ id: id })
        let response = await RequestFunction('/task', 'DELETE', requestData)
        if(response.data.status === false)
        {
            responseBody.value = response.data.message
            showError.value = !showError.value
            return
        }
        await GetTasks()
    }

    function ShowError()
    {
        showError.value = !showError.value
    }

    function formatRawDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
    }

    function AddSubtask(){
    if(subTaskList.value.length < 5){
        subTaskList.value.push('')}
    }

    function RemoveSubtask() {
    if (subTaskList.value.length > 0) {
        subTaskList.value.pop()}
    }

    function EditAddSubtask(task){
        if (task.subTasks.length < 5) {
            task.subTasks.push('')}
    }

    function EditRemoveSubtask(task){
        if (task.subTasks.length > 0) {
            task.subTasks.pop()}
    }
    
    function ShowColorPicker(orderNumber){
        isVisible.value = !isVisible.value
        number.value = orderNumber
    }

    function EditShowColorPicker(orderNumber){
        isVisible.value = !isVisible.value
        number.value = orderNumber
    }

    async function StartTimer(task, timerActive){
        let requestData = ({})
        if (timerActive)
        {
        requestData = {
            id: task.id,
            extendCard: null,
            timerActive: true,
            task: null,
            timeEstimation: null,
            dueDate: null,
            firstCategory: null,
            firstCategoryColor: null,
            secondCategory: null,
            secondCategoryColor: null,
            subTasks: [null],
            timeSpan: null,
            scrumStep: null
            }
        }
        else
        {
        requestData = {
            id: task.id,
            extendCard: null,
            timerActive: false,
            task: null,
            timeEstimation: null,
            dueDate: null,
            firstCategory: null,
            firstCategoryColor: null,
            secondCategory: null,
            secondCategoryColor: null,
            subTasks: [null],
            timeSpan: null,
            scrumStep: null
        }
        }
        
        let response = await RequestFunction('/task', 'PUT', requestData)
        if(response.data.status === false)
        {
            responseBody.value = response.data.message
            showError.value = !showError.value
            return
        }
        await GetTasks()
    }

    function ShowTaskMenu()
    {
        taskMenuVisible.value = !taskMenuVisible.value
    }

    async function ExtendCard(task){
        task.extendCard = !task.extendCard
        let requestData = ({
            id: task.id,
            extendCard: task.extendCard,
            timerActive: null,
            task: null,
            timeEstimation: null,
            dueDate: null,
            firstCategory: null,
            firstCategoryColor: null,
            secondCategory: null,
            secondCategoryColor: null,
            subTasks: [null],
            timeSpan: null,
            scrumStep: null
        })
        let response = await RequestFunction('/task', 'PUT', requestData)
        if(response.data.status === false)
        {
            responseBody.value = response.data.message
            showError.value = !showError.value
            return
        }
        await GetTasks()
    }

    function EditTask(task){
        task.showCard = !task.showCard
    }

    function ColorChanged(){
        if(number.value === 1)
        {
            firstCategoryColor.value = color.value
        } else if(number.value === 2){
            secondCategoryColor.value = color.value
        }
    }

    function EditColorChanged(task)
    {
        if(number.value === 1)
        {
            task.firstCategoryColor = color.value
        } else if(number.value === 2){
            task.secondCategoryColor = color.value
        }
    }

    function formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        return `${parseInt(hours)}:${minutes}`;
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    }
</script>

<style scoped>
    .darkshade-background{
        position: absolute;
        left: 0;
        top: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: rgba(0, 0, 0, 0.537);
        z-index: 100000;
    }

    .error-message-block{
        background-color: white;
        height: 40%;
        min-width: 350px;
        width: 35%;
        min-width: 250px;
        border-radius: 10px;
        box-shadow: 0 6px 6px rgba(0, 0, 0, 0.47);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
    }

    .error-button{
        background-color: rgb(79, 19, 231);
        color: white;
        padding-left: 1rem;
        padding-right: 1rem;
        border-radius: 3px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.208);
    }

    .error-button:hover{
        background-color: rgb(99, 39, 251);
    }

    .error-button:focus{
        outline: none;
        border: none;
    }

    .error-message{
        color: black;
        font-size: 1rem;
        font-weight: bold;
        display: flex;
        margin-left: 1.5rem;
        margin-right: 1.5rem;
        margin-top: 0.5rem;
        margin-bottom: 1.5rem;
        text-align: center;
    }

    .delete-task{
        background-color: #3f3f3f;
        outline: none;
        border: none;
        height: 2rem;
        width: 2rem;
        padding: 0.1rem;
        border-radius: 2px;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .delete-task:hover{
        background-color: #5f5f5f;
    }

    .delete-task:focus{
        border: none;
        outline: none;
    }

    .save-task-button{
        height: 2rem;
        width: auto;
        max-width: 8rem;
        background-color: #119300;
        color: white;
        font-weight: bold;
        font-size: 0.8rem;
        outline: none;
        border: none;
        padding: 1rem;
        display: flex;
        border-radius: 2px;
        justify-content: center;
        align-items: center;
        margin-left: 1rem;
        margin-top: 0.8rem;
        margin-bottom: 0.8rem;
    }

    .save-task-button:hover{
        background-color: #14b000;
    }

    .save-task-button:focus{
        outline: none;
        border: none;
    }

    .back-to-workstation{
        position: absolute;
        top: 0.5rem;
        left: 0.5rem;
        margin: 0;
        padding: 0;
        background-color: rgba(0, 0, 0, 0);
        border: none;
        outline: none;
        height: 1.5rem;
        width: 1.5rem;
    }

    .back-to-workstation:focus{
        border: none;
        outline: none;
    }

    .edit-scrum-card-input{
        background-color: white;
        padding-top: 0.5rem;
        width: 100%;
        height: auto;
        box-shadow:  0 4px 4px rgba(0, 0, 0, 0.128);
        border-radius: 4px;
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .scrum-card-input{
        background-color: white;
        padding-top: 0.5rem;
        margin-bottom: 1rem; 
        width: 100%;
        height: auto;
        box-shadow:  0 4px 4px rgba(0, 0, 0, 0.128);
        border-radius: 4px;
        display: flex;
        flex-direction: column;
        position: relative;
    }

    .span{
        font-weight: bold;
        font-size: 0.8rem;
        text-align: start;
        margin-left: 1rem;
        margin-bottom: 0.3rem;
    }

    .span-category{
        font-weight: bold;
        font-size: 0.8rem;
        text-align: start;
        margin-left: 1rem;
        margin-bottom: 0.3rem;
    }

    .scrum-header-input{
        height: 1.5rem;
        width: auto;
        max-width: 16rem;
        margin-left: 1rem;
        margin-bottom: 0.8rem;
    }

    .time-estimation-input{
        height: 1.5rem;
        width: auto;
        max-width: 16rem;
        margin-left: 1rem;
        margin-bottom: 0.8rem;
    }


    .due-date-input{
        height: 1.5rem;
        width: auto;
        max-width: 16rem;
        margin-left: 1rem;
        margin-bottom: 0.8rem;
    }

    .category-input-block{
        justify-content: space-evenly;
        align-items: center;
        background-color: #3f3f3f;  
        border-radius: 2px;
        height: 2rem;
        width: auto;
        margin-left: 1rem;
        margin-bottom: 0.3rem;
        margin-top: 0.2rem;
        max-width: 14rem;
        display: flex;
        flex-direction: row;
    }

    .category-input{
        width: 50%;
        font-size: 0.7rem;
        border: none;
        background-color: rgba(0, 0, 0, 0);
        color: white;
        font-weight: bold;
        text-align: center;
        align-items: center;
    }

    .category-input::placeholder{
        color: white;
        font-weight: bold;
        font-size: 0.7rem;
    }

    .category-input:focus{
        border: none;
        outline: none;
    }

    .color-palet-button{
        border: none;
        outline: none;
        padding: 0px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: rgba(0, 0, 0, 0);
    }

    .color-palet-button:focus{
        border: none;
        outline: none;
    }

    .work-station-block{
        position: absolute;
        left: 0px;
        right: 0px;
        bottom: 0px;
        top: 0px;
        z-index: 1;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 2%;
    }

    .scrum-block{
        width: 30%;
        max-width: 400px;
        height: 100%;
        margin-top: 1rem;
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    .header{
        display: flex;
        height: auto;
        width: 100%;
        min-width: 200px;
        margin-top: 1rem;
        font-size: 1.2rem;
        font-weight: bold;
        color: #000000;
        justify-content: flex-start;
        margin-bottom: 0.5rem;
    }

    .scrum-card-block{
        height: 800px;
        overflow-y: auto;
        scrollbar-width: none;
        width: 100%;
        margin-left: 1rem;
        margin-top: 1rem;
    }

    .scrum-card{
        background-color: white;
        width: 100%;
        height: auto;
        box-shadow:  0 4px 4px rgba(0, 0, 0, 0.128);
        border-radius: 4px;
        display: flex;
        margin-bottom: 1rem;
        flex-direction: column;
        position: relative;
    }

    .scrum-container-header{
        width: 100%;
        height: auto;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: flex-start;
        gap: 2rem;
    }
    .due-date{
        white-space: nowrap;
        font-weight: bold;
        color: black;
        font-size: 0.8rem;
        text-align: start;
        margin-top: 0.5rem;
        margin-right: 1rem;
    }
    .scrum-header{
        font-weight: bold;
        color: black;
        font-size: 0.8rem;
        width: auto;
        max-width: 18rem;
        height: 5rem;
        text-align: start;
        margin-left: 1rem;
        margin-top: 0.5rem;
        overflow-x: hidden;
        scrollbar-width: none;
    }

    .card-content-container{
        display: flex;
        flex-direction: row;
        height: 100%;
        width: 100%;
        align-items: flex-start;
        justify-content: space-around;
        margin-bottom: 0.8rem;
    }

    .category{
        height: 2rem;
        width: auto;
        max-width: 6rem;
        background: #4f13e7;
        color: white;
        font-weight: bold;
        font-size: 0.7rem;
        display: flex;
        padding-left: 0.8rem;
        padding-right: 0.8rem;
        justify-content: center;
        align-items: center;
        border-radius: 2px;
    }

    .timer{
        background-color: #3f3f3f;
        height: 2rem;
        width: 2rem;
        padding: 0.1rem;
        border-radius: 2px;
        display: flex;
        justify-content: center;
        align-items: center;
        border: none;
        outline: none;
    }

    .timer:hover{
        background-color: #5f5f5f;
    }

    .timer:focus{
        border: none;
        outline: none;
    }

    .extend-card{
        background-color: rgba(0, 0, 0, 0);
        outline: none;
        border: none;
        display: flex;
        align-items: flex-end;
        margin: 0;
        padding: 0;
    }

    .extend-card:focus{
        outline: none;
        border: none;
    }

    .container{
        height: 10vh;
        width: 100%;
        display: flex;
        flex-direction: row;
        align-items: flex-end;
        margin-left: 1rem;
    }
    .add{
        display: flex;
        justify-content: flex-end;
        border: none;
        background-color: rgba(0, 0, 0, 0);
        padding: 0px;
        margin-bottom: 0.5rem;
    }

    .add:focus{
        outline: none;
        border: none;
    }

    .line{
        background-color: rgba(0, 0, 0, 0.445);
        width: 90%;
        min-width: 200px;
        height: 1px;
        margin-bottom: 1rem;
        display: flex;
        align-self: center;
    }

    .card-extented-content-container{
        height: auto;
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-around;
        align-items: flex-start;
    }

    .time-estimation-container{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .time-estimation-header{
        font-weight: bold;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        color: black;
        font-size: 0.8rem;
    }

    .time-estimation{
        font-weight: bold;
        display: flex;
        align-items: flex-start;
        text-align: center;
        justify-content: center;
        color: black;
        font-size: 0.8rem;
    }

    .timespent-container{
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    }

    .timespent-header{
        font-weight: bold;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        color: black;
        font-size: 0.8rem;
    }
    
    .timespent{
        font-weight: bold;
        display: flex;
        align-items: flex-start;
        justify-content: center;
        color: black;
        text-align: center;
        font-size: 0.8rem;
    }

    .subtask-item{
        margin-bottom: 0.4rem;
    }

    .extended-content-ux{
        margin-bottom: 0.8rem;
        justify-content: space-around;
        display: flex;
    }

    .edit-button{
        background-color: #3f3f3f;
        outline: none;
        border: none;
        height: 2rem;
        width: 2rem;
        padding: 0.1rem;
        border-radius: 2px;
        display: flex;
        justify-content: center;
        align-items: center;
    }

    .edit-button:hover{
        background-color: #5f5f5f;
    }

    .edit-button:focus{
        outline: none;
        border: none;
    }

    .finish-button{
        background-color:  #119300;
        border-radius: 2px;
        color: white;
        font-weight: bold;
        outline: none;
        border: none;
        height: 2rem;
        width: auto;
        padding-left: 0.8rem;
        padding-right: 0.8rem;
        white-space: nowrap;
        font-size: 0.7rem;
    }

    .finish-button:hover{
        background-color: #13a500;
    }

    .finish-button:focus{
        outline: none;
        border: none;
    }

    .back-to-todo{
        background-color:  #ca0505;
        border-radius: 2px;
        color: white;
        font-weight: bold;
        outline: none;
        border: none;
        height: 2rem;
        width: auto;
        padding-left: 0.8rem;
        padding-right: 0.8rem;
        white-space: nowrap;
        font-size: 0.7rem;
    }

    .back-to-todo:hover{
        background-color:  #db0303;
    }

    .back-to-todo:focus{
        outline: none;
        border: none;
    }

    .add-subtask{
        background-color: rgba(0, 0, 0, 0);
        outline: none;
        border: none;
        margin-bottom: 0.1rem;
        padding: 0;
    }
    .add-subtask:hover{
         outline: none;
        border: none;
    }
    .add-subtask:focus{
        outline: none;
        border: none;
    }
</style>