import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
 apiKey: "AIzaSyD8nzn3atwx9A2H13kkC3xsjvxy-TlqVmE",
  authDomain: "lienquan-rank.firebaseapp.com",
  projectId: "lienquan-rank",
  storageBucket: "lienquan-rank.firebasestorage.app",
  messagingSenderId: "475437499903",
  appId: "1:475437499903:web:07ffc871f861579456d3ca",
  measurementId: "G-3DFNNRSVXF"
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)