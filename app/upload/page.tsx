'use client'

import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { storage, db, auth } from '@/src/lib/firebase'
import { v4 } from 'uuid'
import { addDoc, collection } from 'firebase/firestore'

export default function Upload() {
  const uploadVideo = async (e: any) => {
    const file = e.target.files[0]

    if (!file) return

    const videoRef = ref(storage, `videos/${v4()}`)

    await uploadBytes(videoRef, file)

    const url = await getDownloadURL(videoRef)

    await addDoc(collection(db, 'videos'), {
      videoUrl: url,
      userEmail: auth.currentUser?.email,
      rank: '',
      createdAt: new Date()
    })

    alert('Upload thành công')
  }

  return (
    <div className='p-10'>
      <h1 className='text-3xl font-bold mb-5'>
        Upload Gameplay
      </h1>

      <input
        type='file'
        accept='video/*'
        onChange={uploadVideo}
      />
    </div>
  )
}