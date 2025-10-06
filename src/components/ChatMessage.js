import React from 'react'

const ChatMessage = ({name, message}) => {
  return (
    <div className='flex items-center shadow-sm p-2'>
        <img
            className='h-7'
            alt='avatar'
            src='https://pic.onlinewebfonts.com/thumbnails/icons_107378.svg'
        />
        <span className='font-bold px-2'>{name} </span>
        <span>{message}</span>
    </div>
  )
}

export default ChatMessage