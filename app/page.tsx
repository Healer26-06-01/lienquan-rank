import Link from 'next/link'

export default function Home() {
  return (
    <main className='min-h-screen bg-black text-white'>
      <div className='max-w-6xl mx-auto p-10'>
        <div className='text-center mt-20'>
          <h1 className='text-6xl font-bold'>
            Đoán Rank Liên Quân
          </h1>

          <p className='mt-6 text-xl text-gray-300'>
            Upload gameplay để hệ thống và admin
            dự đoán rank của bạn.
          </p>

          <div className='flex gap-5 justify-center mt-10'>
            <Link
              href='/register'
              className='bg-white text-black px-6 py-3 rounded-xl'
            >
              Đăng ký
            </Link>

            <Link
              href='/login'
              className='border border-white px-6 py-3 rounded-xl'
            >
              Đăng nhập
            </Link>
          </div>
        </div>

        <div className='grid md:grid-cols-3 gap-6 mt-32'>
          <div className='bg-zinc-900 p-6 rounded-2xl'>
            <h2 className='text-2xl font-bold'>
              Upload Gameplay
            </h2>

            <p className='mt-3 text-gray-400'>
              Người chơi upload video trận đấu.
            </p>
          </div>

          <div className='bg-zinc-900 p-6 rounded-2xl'>
            <h2 className='text-2xl font-bold'>
              Dự đoán Rank
            </h2>

            <p className='mt-3 text-gray-400'>
              Admin hoặc AI sẽ phân tích gameplay.
            </p>
          </div>

          <div className='bg-zinc-900 p-6 rounded-2xl'>
            <h2 className='text-2xl font-bold'>
              Xem Kết Quả
            </h2>

            <p className='mt-3 text-gray-400'>
              Hiển thị rank được dự đoán.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}