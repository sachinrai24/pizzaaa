import React from 'react'
import NotificationPage from '../layouts/NotificationPage'
import { MainLayout } from '../layouts/MainLayout'

const Notification = () => {
  return (
   <>
      <MainLayout content={<NotificationPage/>} sidebar={true} header={true} headertitle={'Notification'} headerheading={' '}/>
   </>
  )
}

export default Notification