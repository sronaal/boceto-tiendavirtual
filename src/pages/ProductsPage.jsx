import React, { useState } from 'react'
import Header from '../components/Header'
import Product from '../components/Product'

const ProductsPage = () => {


  const [productos, setProductos] = useState([])

  return (
    <div>
      <Header />
      <div className='w-[70%]  px-28 py-8 mt-8 mx-auto flex flex-wrap gap-4'>
        <Product nombre_producto="Producto 1" precio="$10.00" />

      </div>

    </div>
  )
}

export default ProductsPage
