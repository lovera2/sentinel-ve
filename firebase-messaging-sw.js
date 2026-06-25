importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAW_s1X_Kc3ucbpG3spBsbW4MbqcpeIVZY",
  authDomain: "sentinel-9cc6f.firebaseapp.com",
  projectId: "sentinel-9cc6f",
  storageBucket: "sentinel-9cc6f.firebasestorage.app",
  messagingSenderId: "184074561328",
  appId: "1:184074561328:web:b17b1eab6be3e023120af5"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/icons/Icon-192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
