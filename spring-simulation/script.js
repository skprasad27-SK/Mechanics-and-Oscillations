// ===============================
// SPRING MASS SIMULATOR
// ===============================

// Canvas

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Sliders

const massSlider = document.getElementById("mass");
const springSlider = document.getElementById("spring");
const dampingSlider = document.getElementById("damping");
const ampSlider = document.getElementById("amp");

// Display Values

const massValue = document.getElementById("massValue");
const springValue = document.getElementById("springValue");
const dampingValue = document.getElementById("dampingValue");
const ampValue = document.getElementById("ampValue");

// Result Cards

const periodText = document.getElementById("period");
const frequencyText = document.getElementById("frequency");
const countText = document.getElementById("count");
const keText = document.getElementById("ke");
const peText = document.getElementById("pe");

// Buttons

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

// Variables

let mass = 2;
let k = 40;
let damping = 0;
let amplitude = 80;

let running = false;

let time = 0;

let oscillations = 0;

let previousVelocity = 0;//
 ===============================
// UPDATE SLIDERS
// ===============================

massSlider.oninput = function () {

mass = Number(this.value);

massValue.innerHTML = mass + " kg";

updatePhysics();

};

springSlider.oninput = function () {

k = Number(this.value);

springValue.innerHTML = k + " N/m";

updatePhysics();

};

dampingSlider.oninput = function () {

damping = Number(this.value);

dampingValue.innerHTML = damping;

};

ampSlider.oninput = function () {

amplitude = Number(this.value);

ampValue.innerHTML = amplitude + " cm";

};

// ===============================
// PHYSICS
// ===============================

function updatePhysics(){

let T = 2*Math.PI*Math.sqrt(mass/k);

let f = 1/T;

periodText.innerHTML = T.toFixed(2)+" s";

frequencyText.innerHTML = f.toFixed(2)+" Hz";

}

updatePhysics();// 
===============================
// DRAW SPRING
// ===============================

function drawSpring(y){

ctx.clearRect(0,0,canvas.width,canvas.height);

// ceiling

ctx.fillStyle="#333";

ctx.fillRect(120,30,260,10);

// spring

ctx.beginPath();

ctx.moveTo(250,40);

for(let i=0;i<18;i++){

let x=(i%2==0)?220:280;

let yy=40+i*(y-40)/18;

ctx.lineTo(x,yy);

}

ctx.lineTo(250,y);

ctx.strokeStyle="#0066cc";

ctx.lineWidth=4;

ctx.stroke();

// Mass

ctx.fillStyle="#ff4444";

ctx.fillRect(210,y,80,70);

ctx.strokeRect(210,y,80,70);

}// ======================================
// ANIMATION
// ======================================

function animate() {

    if (!running) return;

    time += 0.02;

    let omega = Math.sqrt(k / mass);

    let displacement =
        amplitude *
        Math.exp(-damping * time / 10) *
        Math.cos(omega * time);

    let velocity =
        -amplitude *
        omega *
        Math.exp(-damping * time / 10) *
        Math.sin(omega * time);

    let y = 120 + displacement;

    drawSpring(y);

    // Energies

    let KE = 0.5 * mass * velocity * velocity / 10000;

    let PE = 0.5 * k * displacement * displacement / 10000;

    keText.innerHTML = KE.toFixed(2) + " J";

    peText.innerHTML = PE.toFixed(2) + " J";

    // Oscillation Counter

    if (previousVelocity < 0 && velocity >= 0) {

        oscillations++;

        countText.innerHTML = oscillations;

    }

    previousVelocity = velocity;

    requestAnimationFrame(animate);

}// ======================================
// BUTTONS
// ======================================

startBtn.onclick = function () {

    if (!running) {

        running = true;

        animate();

    }

};

pauseBtn.onclick = function () {

    running = false;

};

resetBtn.onclick = function () {

    running = false;

    time = 0;

    oscillations = 0;

    previousVelocity = 0;

    countText.innerHTML = "0";

    keText.innerHTML = "0 J";

    peText.innerHTML = "0 J";

    drawSpring(120 + amplitude);

};// ======================================
// INITIAL DRAW
// ======================================

drawSpring(120 + amplitude);