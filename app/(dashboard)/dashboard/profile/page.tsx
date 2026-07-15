import TopNav from '../components/TopNav'

async function Profile() {
  const response = await fetch(`https://dummyjson.com/c/d955-c694-4f8c-b54b`, {
    method: "GET",
  });
  const data = await response.json()

  console.log(data)


  return (
    <div>
      <TopNav title='Profile' />

      <div className='p-4'>
        <h1 className='text-2xl font-bold'>Profile</h1>
        <p className='text-sm text-gray-500'>Name: {data.name}</p>
        <p className='text-sm text-gray-500'>Address: {data.address}</p>
        <p className='text-sm text-gray-500'>Gender: {data.gender}</p>
        <p className='text-sm text-gray-500'>Age: {data.age}</p>
        <p className='text-sm text-gray-500'>Is Rich: {data.isRich ? "Yes" : "No"}</p>
      </div>
    </div>
  )
}

export default Profile