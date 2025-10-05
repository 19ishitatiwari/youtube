import React from 'react'

const Comment = ({data}) => {

    const { author, text, replies } = data;
  return (
    <div className='flex bg-gray-100 p-2 my-2 rounded-lg'>
        <img
            className='h-9'
            alt='avatar'
            src='https://pic.onlinewebfonts.com/thumbnails/icons_107378.svg'
        />
        <div className="px-3">
            <p className='font-bold'>{author}</p>
            <p>{text}</p>
        </div>
    </div>
  )
}

export default Comment
