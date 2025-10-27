
import { Link } from 'react-router-dom'


const productsList = [
  {
    _id: 1,
    name: "Product 1",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=1", }],
  },
  {
    _id: 2,
    name: "Product 2",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=2", }],
  },
  {
    _id: 3,
    name: "Product 3",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=3", }],
  },
  {
    _id: 4,
    name: "Product 4",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=4", }],
  },
  {
    _id: 5,
    name: "Product 4",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=5", }],
  },
  {
    _id: 6,
    name: "Product 4",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=6", }],
  },
  {
    _id: 7,
    name: "Product 4",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=7", }],
  },
  {
    _id: 8,
    name: "Product 4",
    price: 100,
    images: [{ url: "https://picsum.photos/500/500?random=8", }],
  },
]

const TopWomen = () => {
  return (
    <div className='mt-20'>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        {productsList.map((product, index) => (
          <Link to={`product/${product._id}`} key={index} className="block">
            <div className='bg-white p-4 rounded-lg'>
              <div className='w-full h-96 mb-4'>
                <img src={product.images[0].url} alt={product.url} className='w-full h-full object-cover' />
              </div>
              <h3 className='font-medium text-gray-600'>{product.name}</h3>
              <span className='font-semibold'>{product.price}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default TopWomen
