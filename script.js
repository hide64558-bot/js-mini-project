var passwordField = document.getElementById('password');
var eyeIcon = document.getElementById('toggleEye');

eyeIcon.onclick = function() {
  if (passwordField.type === 'password') {
    passwordField.type = 'text';  
  } else {
    passwordField.type = 'password'; 
  }
};

  //     ******************** counter *************************


  var count = 0;

var counterBox = document.getElementById('counterBox');
var incrementBtn = document.getElementById('incrementBtn');
var decrementBtn = document.getElementById('decrementBtn');
var resetBtn = document.getElementById('resetBtn');

incrementBtn.onclick = function() {
  count++;
  counterBox.textContent = count;
}

decrementBtn.onclick = function() {
  count--;
  counterBox.textContent = count;
}

resetBtn.onclick = function() {
  count = 0;
  counterBox.textContent = count;
}

// ******************** EVEN ODD*********************


var numberInput = document.getElementById('numberInput');
var answerBox = document.getElementById('answerBox');

numberInput.oninput = function() {
  var num = Number(numberInput.value);

  if(numberInput.value === "" || num === 0) {
    answerBox.textContent = "Type any number";
    answerBox.style.color = "#dc3545"; 
  } else if(num % 2 === 0) {
    answerBox.textContent = "Even";
    answerBox.style.color = "#28a745"; 
  } else {
    answerBox.textContent = "Odd";
    answerBox.style.color = "#007bff";
  }
};

  // ******************** EVEN ODD END*********************

      // ******************** pump *************************
var button = document.getElementsByClassName('click-button')[0];
var scaleUp = true;

// Heartbeat animation every 400ms
setInterval(function() {
  if(scaleUp) {
    button.style.transform = "scale(1.2)";
    scaleUp = false;
  } else {
    button.style.transform = "scale(1)";
    scaleUp = true;
  }
}, 400);

button.onclick = function() {
  window.location.href = "image.html"; // new page
};

