'use client'

import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@/src/lib/firebase'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const register = async () => {
    await createUserWithEmailAndPassword(auth, email, password)
    alert('Đăng ký thành công')
  }

  return (
    <div className='p-10'>
      <input
        placeholder='Email'
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type='password'
        placeholder='Password'
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={register}>Đăng ký</button>
    </div>
  )
}