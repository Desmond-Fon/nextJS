import TopNav from '../components/TopNav'
import axios from 'axios'

async function Profile() {
  const response = await axios.get(`https://dummyjson.com/c/d955-c694-4f8c-b54b`, );
  const data = await response.data

  const productResponse = await axios.get(`https://dummyjson.com/products`);

  const products = productResponse.data

  console.log(products)


  return (
    <div>
      <TopNav title='Profile' />

      <div className='p-4'>
        <div>
          <p>Total products : {products?.products?.length}</p>
        </div>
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