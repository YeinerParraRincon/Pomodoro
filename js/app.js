const pomodoro = document.getElementById("pomodoroBtn");
const shortPomodoro = document.getElementById("shortBtn");
const longPomodoro = document.getElementById("longBtn");
let divBackgrund = document.getElementById("colorDiv");
let bodyBackground = document.getElementById("body");
let subtitulo = document.getElementById("descansoSubTitulo");


let tiempoDisplay = document.getElementById("timer");
const start = document.getElementById("startBtn");
const pausar = document.getElementById("pauseBtn");
const resetear = document.getElementById("resetBtn");


let tiempo = 25 * 60;
let isRuning = false;
let isIntervalo = false;
let descanso = false;
let vista = "pomodoro";


function formaTime(seconds){
    const m = Math.floor(seconds / 60);
    const s = seconds  % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function actualizarDispaly(){
    tiempoDisplay.textContent = formaTime(tiempo);
}

function empezarTiempo(){
    if(isRuning) return;
    isRuning = true;

    isIntervalo = setInterval(() => {
        if(tiempo <= 0){
            clearInterval(isIntervalo);
            isRuning = false;

            if(!descanso){
                subtitulo.classList.remove("hidden");
                tiempo = 5 * 60;
                descanso = true;
            }else if(descanso){
                if(vista == "pomodoro"){
                    tiempo = 25 * 60;
                }else if(vista == "short"){
                    tiempo = 5 * 60;
                }else if(vista == "long"){
                    tiempo = 15 * 60;
                }
                subtitulo.classList.add("hidden");
                descanso = false;
            }
            actualizarDispaly();
        }

        tiempo--;
        actualizarDispaly();
    },1000);
}


function pausarTiempo(){
    clearInterval(isIntervalo);
    isRuning = false;
}

function resetearTiempo(){
    clearInterval(isIntervalo);
    isRuning = false;
    if(vista == "short"){
        tiempo = 5 * 60;
    }else if(vista == "long"){
        tiempo = 15 * 60;
    }else if(vista  == "pomodoro"){
        tiempo = 25 * 60;
    }
    actualizarDispaly();
}

shortPomodoro.onclick = function(){
    clearInterval(isIntervalo);
    isRuning = false;
    tiempo = 5 * 60;
    vista = "short";
    divBackgrund.className = "min-h-screen flex flex-col items-center justify-center bg-blue-600 text-white p-6";
    bodyBackground.className = "bg-blue-600 text-white flex items-center justify-center min-h-screen";
    actualizarDispaly();
};


longPomodoro.onclick = function(){
    clearInterval(isIntervalo);
    isRuning = false;
    tiempo = 15 * 60;
    vista = "long";
    divBackgrund.className = "min-h-screen flex flex-col items-center justify-center bg-red-600 text-white p-6";
    bodyBackground.className = "bg-red-600 text-white flex items-center justify-center min-h-screen";
    actualizarDispaly();
};

pomodoro.onclick = function(){
    clearInterval(isIntervalo);
    isRuning = false;
    tiempo = 25 * 60;
    vista = "pomodoro";
    divBackgrund.className = "min-h-screen flex flex-col items-center justify-center bg-yellow-600 text-white p-6";
    bodyBackground.className = "bg-yellow-600 text-white flex items-center justify-center min-h-screen";
    actualizarDispaly();
};


start.onclick = empezarTiempo;
pausar.onclick = pausarTiempo;
resetear.onclick = resetearTiempo;

actualizarDispaly();