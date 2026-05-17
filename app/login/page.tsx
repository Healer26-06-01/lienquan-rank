'use client'

import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/src/lib/firebase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const login = async () => {
    await signInWithEmailAndPassword(auth, email, password)
    alert('Đăng nhập thành công')
  }

  return (
    <div className='p-10'>
      <input onChange={(e) => setEmail(e.target.value)} />

      <input
        type='password'
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>Đăng nhập</button>
    </div>
  )
}