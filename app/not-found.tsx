import Link from 'next/link'

function Notfound() {
  return (
    <div className='flex flex-col items-center justify-center h-screen'>
        <h1 className='text-4xl font-bold'>Not found</h1>
        <p className='text-2xl'>The page you are looking for does not exist.</p>
        <Link href="/" className='text-blue-500'>Go back to the home page</Link>
    </div>
  )
}

export default Notfound