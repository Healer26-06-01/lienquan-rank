'use client'

import { useEffect, useState } from 'react'
import {
  collection,
  getDocs,
  updateDoc,
  doc
} from 'firebase/firestore'

import { db } from '@/src/lib/firebase'

export default function AdminPage() {

    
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

  const updateRank = async (id: string, rank: string) => {
    const videoRef = doc(db, 'videos', id)

    await updateDoc(videoRef, {
      rank
    })

    alert('Đã cập nhật rank')

    getVideos()
  }
   return (
    <div className='p-10'>
      <h1 className='text-3xl font-bold mb-5'>Admin Panel</h1>

      <div className='grid gap-10'>
        {videos.map((video) => (
          <div
            key={video.id}
            className='border p-5 rounded-xl'
          >
            <video
              src={video.videoUrl}
              controls
              className='w-full max-w-xl rounded-xl'
            />

            <p className='mt-3'>
              User: {video.userEmail}
            </p>

            <p>
              Rank hiện tại: {video.rank || 'Chưa đoán'}
            </p>

            <div className='flex gap-2 mt-4 flex-wrap'>
              {[
                'Đồng',
                'Bạc',
                'Vàng',
                'Bạch Kim',
                'Kim Cương',
                'Tinh Anh',
                'Cao Thủ',
                'Chiến Tướng'
              ].map((rank) => (
                <button
                  key={rank}
                  onClick={() => updateRank(video.id, rank)}
                  className='bg-black text-white px-4 py-2 rounded-lg'
                >
                  {rank}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}