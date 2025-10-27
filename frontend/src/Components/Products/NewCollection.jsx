import axios from 'axios';
import { useEffect, useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Link } from 'react-router-dom';






const NewCollection = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(true);
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(false)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)
  const [scrollRight, setScrollRight] = useState(true)
  const [newArrivals, setNewArrivals] = useState([])

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrival`)
        setNewArrivals(data.newArrivals)
      } catch (error) {
        console.log(error)
      }
    }
    fetchNewArrivals()
  }, [])

  const scroll = (direction) => {
    const scrollAmount = direction === "left" ? -300 : 300
    scrollRef.current.scrollBy({ left: scrollAmount, behaviour: "smooth" })
  }



  const updateScrollButtons = () => {
    const container = scrollRef.current;

    if (container) {
      const leftScroll = container.scrollLeft
      const rightScrollable = container.scrollWidth > leftScroll + container.clientWidth

      setCanScrollLeft(leftScroll > 0)
      setCanScrollRight(rightScrollable)
    }
    // console.log({
    //   scrollLef: container.scrollLeft,
    //   clientWidth: container.clientWidth,
    //   containerScrollWidth: container.scrollWidth,
    //   offsetLeft: scrollRef.current.offsetLeft

    // })
  }

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollButtons)
      updateScrollButtons();
      return () => container.removeEventListener("scroll", updateScrollButtons)
    }
  }, [newArrivals])

  return (
    <section>
      <div className='w-[90%] mx-auto text-center mb-10 relative'>
        <h2 className='text-2xl font-semibold'>Explore New Collection</h2>
        <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae, suscipit.</p>

        <div className='absolute right-0 bottom-[-30px] flex space-x-2'>
          <button
            className={`p-2 rounded border ${canScrollLeft ? " bg-white text-black cursor-pointer" : "bg-gray-00 text-gray-400 cursor-not-allowed"}`}
            disabled={!canScrollLeft}
            onClick={() => scroll("left")}>
            <FiChevronLeft />
          </button>

          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`p-2 rounded border ${canScrollRight ? " bg-white text-black cursor-pointer" : "bg-gray-00 text-gray-400 cursor-not-allowed"}`}>
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className='w-[90%] mx-auto overflow-x-scroll flex space-x-6 relative'
        ref={scrollRef}
      >
        {
          newArrivals.map((product) => (
            <div key={product._id} className='min-w-[90%] sm:min-w-[50%] lg:min-w-[30%] relative'>
              <img src={product.images[0]?.url}
                alt={product.images[0]?.altText || product.name}
                className='w-full h-[450px] object-cover rounded-lg'
                draggable="false"
              />
              <div className='absolute bottom-0 left-0 right-0 opacity-55 backdrop-blur-lg text-white p-4 rounded-b-lg'>
                <Link to={`/product/${product._id}`} className="block">
                  <h4 className='font-medium'>{product.name}</h4>
                  <p className='mt-1'>${product.price} </p>
                </Link>
              </div>
            </div>
          ))}
      </div>
    </section>
  )
}

export default NewCollection



// const newCollection = [
//   {
//     id: 1,
//     name: "Stylish jacket",
//     price: "120",
//     images: [
//       {
//         url: "https://picsum.photos/500/500?random=1",
//         altText: "Stylish Jacket",
//       }
//     ]
//   },

//   {
//     id: 2,
//     name: "Stylish jacket",
//     price: "120",
//     images: [
//       {
//         url: "https://picsum.photos/500/500?random=2",
//         altText: "Stylish Jacket",
//       }
//     ]
//   },

//   {
//     id: 3,
//     name: "Stylish jacket",
//     price: "120",
//     images: [
//       {
//         url: "https://picsum.photos/500/500?random=3",
//         altText: "Stylish Jacket",
//       }
//     ]
//   },
//   {
//     id: 4,
//     name: "Stylish jacket",
//     price: "120",
//     images: [
//       {
//         url: "https://picsum.photos/500/500?random=4",
//         altText: "Stylish Jacket",
//       }
//     ]
//   },

//   {
//     id: 5,
//     name: "Stylish jacket",
//     price: "120",
//     images: [
//       {
//         url: "https://picsum.photos/500/500?random=5",
//         altText: "Stylish Jacket",
//       }
//     ]
//   },
//   {
//     id: 6,
//     name: "Stylish jacket",
//     price: "120",
//     images: [
//       {
//         url: "https://picsum.photos/500/500?random=6",
//         altText: "Stylish Jacket",
//       }
//     ]
//   },

//   {
//     id: 7,
//     name: "Stylish jacket",
//     price: "120",
//     images: [
//       {
//         url: "https://picsum.photos/500/500?random=7",
//         altText: "Stylish Jacket",
//       }
//     ]
//   },
// ]