

function openFeatures(){
     var allElems = document.querySelectorAll('.elem')
 var fullElemPage = document.querySelectorAll('.fullElem')
  var fullElemPageBackBtn = document.querySelectorAll('.fullElem .back')

 allElems.forEach(function(elem){
   elem.addEventListener('click',function(){
    fullElemPage[elem.id].style.display = 'block'
   }) 
 })

fullElemPageBackBtn.forEach(function(back){
    back.addEventListener('click',function(){
        fullElemPage[back.id].style.display = 'none'
    })
 })
}

openFeatures()

function initTheme(){
    var themeToggle = document.querySelector('.theme')
    var themeIcon = document.querySelector('.theme i')
    var savedTheme = localStorage.getItem('dashboardTheme') || 'dark'

    function applyTheme(theme){
        if(theme === 'light'){
            document.body.classList.add('light-theme')
            themeIcon.className = 'ri-moon-line'
        } else {
            document.body.classList.remove('light-theme')
            themeIcon.className = 'ri-sun-line'
        }
        localStorage.setItem('dashboardTheme', theme)
    }

    themeToggle.addEventListener('click', function(){
        var current = document.body.classList.contains('light-theme') ? 'light' : 'dark'
        applyTheme(current === 'dark' ? 'light' : 'dark')
    })

    applyTheme(savedTheme)
}

initTheme()
        
function todoList(){
            var currentTask = []
try {
    currentTask = JSON.parse(localStorage.getItem('currentTask')) || []
} catch (e) {
    console.log("गलत data था, reset कर दिया")
    localStorage.removeItem('currentTask')
    currentTask = []
}
     
    function renderTask(){
    

        let allTask = document.querySelector('.allTask')

  let sum = ''

  currentTask.forEach(function (elem,idx){
        sum = sum +`
         <div class="task">
                <h5>${elem.task} <span class ="${elem.imp}">imp</span></h5>
                <button id=${idx}> Mark as Completed </button>   
            </div> `
  })

  allTask.innerHTML = sum 
  
   localStorage.setItem('currentTask',JSON.stringify(currentTask))

  document.querySelectorAll('.task button').forEach(function(btn){
            btn.addEventListener('click',function(){
                currentTask.splice(btn.id,1)
                renderTask()
            })
        })
    }
    renderTask()

 let form = document.querySelector('.addTask form')
 let taskInput = document.querySelector('.addTask form #task-input')
 let taskDetailsInput = document.querySelector('.addTask form textarea')
  let taskCheckbox= document.querySelector('.addTask form #check')
 
    form.addEventListener('submit', function(e){
        e.preventDefault()
            currentTask.push({    
                task : taskInput.value, 
                details: taskDetailsInput.value,
                imp: taskCheckbox.checked
            })
            renderTask()
            taskCheckbox.checked = false
            taskInput.value = ''
            taskDetailsInput.value = ''
         })
}
todoList()

function dailyPlanner(){
    var dayPlanner = document.querySelector('.day-planner')


var dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}


var hours = Array.from({length: 18},(_,idx)=>  `${6+idx}:00 - ${7+idx}:00`)



var wholeDaySum  = ''
hours.forEach(function(elem,idx){

var savedData = dayPlanData[idx] || ''

wholeDaySum = wholeDaySum + ` <div class="day-planner-time">
                    <p>${elem}</p>
                    <input id="${idx}" type="text" placeholder = "..."  value=${savedData}>
                </div> `
        
})

dayPlanner.innerHTML = wholeDaySum  

var dayPlannerInput = document.querySelectorAll('.day-planner input')
 
dayPlannerInput.forEach(function(elem){
    elem.addEventListener('input',function(){
            console.log('hello');
            
        dayPlanData[elem.id] = elem.value

        localStorage.setItem('dayPlanData', JSON.stringify(dayPlanData))
    })
})
}
dailyPlanner()


function motivationalQuote(){ 
    var motivationQuoteContent = document.querySelector('.motivation-2 h1')
 var motivationAuthor = document.querySelector('.motivation-3 h2')

 async function fetchQuate(){
     let response  = await fetch('https://dummyjson.com/quotes/random')
  let data = await response.json()

    motivationQuoteContent.innerHTML  = data.content 
     motivationAuthor.innerHTML =data.author

}

fetchQuate()

}
motivationalQuote()


function pomodoroTimer(){

  let timer = document.querySelector('.pomo-timer h1')
  var startBtn = document.querySelector('.pomo-timer .start-timer')
  var pauseBtn = document.querySelector('.pomo-timer .pause-timer')
  var resetBtn = document.querySelector('.pomo-timer .reset-timer')
  
var isWorkSession = true



let totalSeconds = 25*60
let timerInterval = null





function updateTimer(){
    let minutes =Math.floor( totalSeconds/60)
    let seconds = totalSeconds%60
    timer.innerHTML = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}


function startTimer(){
    clearInterval(timerInterval)

    if(isWorkSession){
       
       
   
          timerInterval = setInterval(function(){
    if(totalSeconds> 0){
            totalSeconds--       
                  updateTimer()
    }else{
        isWorkSession = false
        clearInterval(timerInterval)
        alert('Time is up!')
        timer.innerHTML = 'Break Time! Take a 5 minute break   05:00'
        timer.style.color = 'var(--red)'
        totalSeconds = 5*60
        
    }
   
    },1000)
    }else{


      timerInterval = setInterval(function(){
    if(totalSeconds> 0){
            totalSeconds--       
             updateTimer()       
    }else{
        isWorkSession = true
        clearInterval(timerInterval)
        alert('Time is up!')
        timer.innerHTML = 'Work Time! Focus for 25 minutes🧑‍💻🧑‍💻    25:00'
        timer.style.color = 'var(--green)'
             totalSeconds = 25*60
       
    
    }
         
},1000)

    }
}

function pauseTimer(){
    clearInterval(timerInterval)
}

function resetTimer(){
    clearInterval(timerInterval)
    totalSeconds = 25*60
    updateTimer()
}
startBtn.addEventListener('click',startTimer)
pauseBtn.addEventListener('click',pauseTimer)
resetBtn.addEventListener('click',resetTimer)

}
pomodoroTimer()



function weatherFunctionality(){
    var apikey = '87cf32deedd9442793a70453250305'

var city = 'Bhopal'


   var header1Time = document.querySelector('.header1 h1')
    var header1Date = document.querySelector('.header1 h2')
       var header2Temp = document.querySelector('.header2 h2')
         var header2Condition = document.querySelector('.header2 h4')
          var Humidity = document.querySelector('.header2 .humidity')
            var Wind = document.querySelector('.header2 .wind')
              var Precipitation = document.querySelector('.header2 .precipitation')
              var weatherIcon = document.querySelector('.weather-icon')
              var cityNameDisplay = document.querySelector('.city-name')
              var changeCityBtn = document.getElementById('change-city-btn')


var data = null


 async function weatherAPICall(){
    try {
        var response =  await fetch(`https://api.weatherapi.com/v1/current.json?key=${apikey}&q=${encodeURIComponent(city)}`)
        data = await response.json()
        if (data.error) {
            throw new Error(data.error.message)
        }

        header2Temp.innerHTML = `${data.current.temp_c}°C`
        header2Condition.innerHTML = `${data.current.condition.text}`
        Humidity.innerHTML = `Humidity: ${data.current.humidity}%`
        Wind.innerHTML = `Wind: ${data.current.wind_kph} kph`
        Precipitation.innerHTML = `Heat Index: ${data.current.heatindex_c} °C`
        cityNameDisplay.innerHTML = `${data.location.name} (${data.location.region || 'Unknown'})`
        if (weatherIcon && data.current.condition.icon) {
            weatherIcon.src = data.current.condition.icon.startsWith('//') ? `https:${data.current.condition.icon}` : data.current.condition.icon
            weatherIcon.alt = `Weather: ${data.current.condition.text}`
        }
    } catch (error) {
        console.error('Weather API error:', error)
        header2Condition.innerHTML = 'Unable to load weather'
    }
}
weatherAPICall()

function changeCity(){
    var newCity = prompt('Enter a city name for weather lookup:', city)
    if (!newCity) return
    city = newCity.trim()
    if (city.length === 0) return
    weatherAPICall()
}

changeCityBtn.addEventListener('click', changeCity)

var date = null
function timeDate(){
    const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthsNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
     var date = new Date()
     var dayOfWeek =totalDaysOfWeek[date.getDay()]
      var hours = date.getHours()
      var minutes = date.getMinutes()
         var seconds = date.getSeconds()
         var tarik = date.getDate()
           var month = monthsNames[date.getMonth()]
             var year = date.getFullYear()


        header1Date.innerHTML = `${tarik} ${month} ${year}`

        if(hours>12){
               header1Time.innerHTML = `${dayOfWeek} ${String(hours-12).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}PM`
        }else{
               header1Time.innerHTML = `${dayOfWeek} ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}AM`
        }
    
}
setInterval (function(){
    timeDate()
},1000)

  

 
}
weatherFunctionality()