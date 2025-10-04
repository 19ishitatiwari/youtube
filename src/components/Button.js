import React from 'react'

const Button = ({name}) => {
  return (
    <button className="flex-shrink-0 whitespace-nowrap p-2 px-4 m-2 bg-gray-200 rounded-lg font-semibold">{name}</button>
  )
}

export default Button
