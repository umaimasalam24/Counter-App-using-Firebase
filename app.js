  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  import { getDatabase , ref , set , onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

  const firebaseConfig = {
    apiKey: "AIzaSyCsZ6mjf3qPWqhyiZNfZH-5OA0AcLbSy-8",
    authDomain: "real-time-database-9a7e1.firebaseapp.com",
    databaseURL: "https://real-time-database-9a7e1-default-rtdb.firebaseio.com",
    projectId: "real-time-database-9a7e1",
    storageBucket: "real-time-database-9a7e1.firebasestorage.app",
    messagingSenderId: "1026502043481",
    appId: "1:1026502043481:web:dcd9eb7f980f4e531c8e48",
    measurementId: "G-0SPQ3ZBVV9"
  };
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const db = getDatabase(app);
  const counterRef = ref(db , 'counterApp')

  function updateCounter(value){
    set(counterRef , value)
  }
  document.getElementById('incremenet').addEventListener('click' , ()=>{
let count = Number(document.getElementById('counter').innerText)
updateCounter(count + 1)
})
  document.getElementById('decrement').addEventListener('click' , ()=>{
    let count = Number(document.getElementById('counter').innerText)
updateCounter(count - 1)
})
onValue(counterRef , function(snapshot){
    document.getElementById('counter').innerText = snapshot.val()
})