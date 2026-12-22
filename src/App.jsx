
import {useState,useEffect} from 'react'
function App() {
  
  const [products,setProducts] = useState([])
  const getPost = async ()=>{
    const data = await fetch("https://fakestoreapi.com/products")
    const res = await data.json()
    setProducts(res)
  }

  useEffect(()=>{
    getPost()
  },[])
  

  return (
     <div className="min-h-screen bg-gray-100 p-6">
     
      <div className="max-w-6xl mx-auto">

        {/* Header with cart count */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800"> All Products</h1>

          
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition flex flex-col overflow-hidden"
            >
              {/* Image */}
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="w-full h-48 object-contain bg-gray-50 p-4"
              />

              {/* Body */}
              <div className="p-4 flex flex-col flex-1 space-y-2">
                {/* Category */}
                <span className="self-start bg-indigo-100 text-indigo-700 text-xs font-medium px-3 py-1 rounded-full">
                  {p.category}
                </span>

                {/* Title */}
                <h2 className="text-sm font-semibold text-gray-800 line-clamp-2">
                  {p.title}
                </h2>

                {/* Description */}
                <p className="text-xs text-gray-500 line-clamp-3 flex-1">
                  {p.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <span className="text-yellow-500">★</span>
                  <span className="font-medium">{p.rating?.rate}</span>
                  <span className="text-gray-400">({p.rating?.count})</span>
                </div>

                {/* Footer: price + Add to Cart */}
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-2">
                  <span className="text-lg font-bold text-green-600">
                    ${p.price.toFixed(2)}
                  </span>

                  <button
                    onClick={() => addToCart(p)}
                    className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white text-xs font-medium px-3 py-2 rounded-lg transition"
                  >
                    {/* Cart icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4"
                         fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round"
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Add
                  </button>
                </div>

              
              </div>
            </div>
          ))}
        </div>
         </div>
         </div>
  )
}

export default App
