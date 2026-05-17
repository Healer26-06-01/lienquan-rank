'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '@/src/lib/firebase'

export default function ResultPage() {
  const [videos, setVideos] = useState<any[]>([])

  const getVideos = async () => {
    const querySnapshot = await getDocs(collection(db, 'videos'))

    const data: any[] = []

    querySnapshot.forEach((docSnap) => {
      data.push({
        id: docSnap.id,
        ...docSnap.data()
      })
    })

    setVideos(data)
  }

  useEffect(() => {
    getVideos()
  }, [])

  return (
    <div className='p-10'>
      <h1 className='text-3xl font-bold mb-10'>
        Kết Quả Dự Đoán Rank
      </h1>

      <div className='grid gap-10'>
        {videos.map((video) => (
          <div
            key={video.id}
            className='border p-5 rounded-2xl'
          >
            <video
              src={video.videoUrl}
              controls
              className='w-full max-w-xl rounded-xl'
            />

            <p className='mt-3'>
              Người chơi: {video.userEmail}
            </p>

            <p className='text-xl font-bold mt-2'>
              Rank dự đoán: {video.rank || 'Đang chờ'}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}