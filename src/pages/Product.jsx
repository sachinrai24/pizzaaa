import React from 'react'
import { MainLayout } from '../layouts/MainLayout'
import ProductDetail from '../layouts/ProductDetail'

const Product = () => {
  return (
    <>
        <MainLayout content={<ProductDetail/>}/>
    </>
  )
}

export default Product