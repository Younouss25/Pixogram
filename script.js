const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

auth.onAuthStateChanged(user => {
  if (user) {
    document.getElementById("auth").style.display = "none";
    document.getElementById("chat").style.display = "block";
    db.collection("messages").orderBy("timestamp")
      .onSnapshot(snapshot => {
        const messages = document.getElementById("messages");
        messages.innerHTML = "";
        snapshot.forEach(doc => {
          const data = doc.data();
          messages.innerHTML += `<div><b>${data.user}:</b> ${data.text}</div>`;
        });
      });
  } else {
    document.getElementById("auth").style.display = "block";
    document.getElementById("chat").style.display = "none";
  }
});

function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.createUserWithEmailAndPassword(email, password).catch(alert);
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  auth.signInWithEmailAndPassword(email, password).catch(alert);
}

function logout() {
  auth.signOut();
}

function sendMessage() {
  const message = document.getElementById("message").value;
  if (!message.trim()) return;
  db.collection("messages").add({
    text: message,
    user: auth.currentUser.email,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  });
  document.getElementById("message").value = "";
}