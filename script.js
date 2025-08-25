const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');

function addTask() {
    if (inputBox.value=== '') {
        alert('Please enter a task');
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML='\u00d7';
        li.appendChild(span);
    }
    inputBox.value = '';
    saveData();
}

listContainer.addEventListener('click', function(e){
if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
    saveData();
}
else if (e.target.tagName === 'SPAN') {
    e.target.parentElement.remove();
    saveData();
}
},false);

function saveData() {
localStorage.setItem('data', listContainer.innerHTML)
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem('data');
}
showTask();

/*================I'M TRYNA BE A HERO===================================================================================================*/
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCh16EhQTeSoEiR7_7z5gHdeevYmtlhDHs",
  authDomain: "todo-login-fb260.firebaseapp.com",
  projectId: "todo-login-fb260",
  storageBucket: "todo-login-fb260.firebasestorage.app",
  messagingSenderId: "14469625145",
  appId: "1:14469625145:web:56b28f8bf719c1ef6d64e8",
  measurementId: "G-558B81WFYX"
};
//initialise FireBase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

/*================DON'T BE A HERO=======================================================================================================*/