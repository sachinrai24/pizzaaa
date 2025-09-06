import React from 'react'
import { MainLayout } from '../layouts/MainLayout'
import FoodOffersPage from '../layouts/OffersPage'

const Offers = () => {
  return (
    <>
      <MainLayout content={<FoodOffersPage/>} sidebar={true} header={true} headertitle={'Special Offers'} headerheading={'Discover delicious deals just for you'}/>

    </>
  )
}

export default Offers