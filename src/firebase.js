import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyCMHlJkpMBomHdNw8KakCr8OrDzytfOBQ0",
  authDomain: "invoice-share-app.firebaseapp.com",
  projectId: "invoice-share-app",
  storageBucket: "invoice-share-app.firebasestorage.app",
  messagingSenderId: "852275146351",
  appId: "1:852275146351:web:44befadf8bad1b6ede279a"
}

const app = initializeApp(firebaseConfig)

export const db = getFirestore(app)