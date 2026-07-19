import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"

const firebaseConfig = {
        apiKey: "AIzaSyD579JRb8-YFwipJmbn-6DyVflDm4IL6Uc",
        authDomain: "nextalk-ddb50.firebaseapp.com",
        projectId: "nextalk-ddb50",
        storageBucket: "nextalk-ddb50.firebasestorage.app",
        messagingSenderId: "378565995640",
        appId: "1:378565995640:web:5af6f7208192441f25d18d",
        measurementId: "G-E0NM3HWKCF"
}

const app = initializeApp(firebaseConfig)

const auth = getAuth(app)

export { auth }