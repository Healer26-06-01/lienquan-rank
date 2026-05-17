import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className='flex items-center justify-between p-5 bg-black text-white'>
      <Link href='/' className='text-2xl font-bold'>
        RankArena
      </Link>

      <div className='flex gap-5'>
        <Link href='/upload'>Upload</Link>
        <Link href='/result'>Kết quả</Link>
        <Link href='/admin'>Admin</Link>
        <Link href='/login'>Login</Link>
      </div>
    </nav>
  )
}