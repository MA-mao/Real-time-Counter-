import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqn6j0mVB2Ro2x172AX5GnivqYQDc7DB8",
  authDomain: "counter-app-98bad.firebaseapp.com",
  projectId: "counter-app-98bad",
  storageBucket: "counter-app-98bad.appspot.com",
  messagingSenderId: "607257221987",
  appId: "1:607257221987:web:e82ddb4b4b95527ecf1156",
  measurementId: "G-8LGFMY061K"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const counterRef = ref(db, "counter");

function updateCounter(value)
{set(counterRef, value); 
} 

document.getElementById("increment").addEventListener("click", function () {
let count = Number(document.getElementById('counter').innerText); updateCounter(count + 1);
});
   
document.getElementById("decrement").addEventListener("click", function () {
let count = Number(document.getElementById('counter').innerText); updateCounter(count - 1);
});
     
onValue(counterRef, function (snapshot) {
document.getElementById("counter").innerText = snapshot.val();
  counter.classList.add("animate");
  setTimeout(() => counter.classList.remove("animate"), 200);
});
