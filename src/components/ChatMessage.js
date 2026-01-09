import React from 'react'
import { USER_ICON } from '../utils/constants'

const ChatMessage = ({ name, message }) => {
  return (
    <div>
        <div className='flex items-center shadow-sm p-2'>
            <img className='h-8 w-8' alt='user-icon' src={USER_ICON} />
            <span className='font-bold px-2'>{name}</span>
            <span>{message}</span>
        </div>
    </div>
  )
}

export default ChatMessage