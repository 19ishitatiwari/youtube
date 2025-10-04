import React from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useDispatch } from 'react-redux';
import { toggleMenu } from '../utils/appSlice';

const Head = () => {

    const dispatch = useDispatch();

    const toggleMenuHandler = () => {
        dispatch(toggleMenu());
    }

  return (
    <div className='grid grid-flow-col p-3 m-1 shadow-md items-center'>
      <div className='flex col-span-1 items-center'>
        <img
            onClick={toggleMenuHandler}
            className='h-8 cursor-pointer'
            alt='menu'
            src='https://icons.veryicon.com/png/o/miscellaneous/linear-icon-45/hamburger-menu-4.png'
        />
        <img
            className='h-16 mx-5'
            alt='youtube-log'
            src='https://logos-world.net/wp-content/uploads/2020/06/YouTube-Logo.png'
        />
      </div>
      <div className='col-span-10 flex items-center justify-start pl-32'>
        <input type='text' className='w-1/2 border border-gray-400 rounded-l-full'/>
        <button className='hover:bg-gray-200 border border-gray-400 px-2 rounded-r-full'>
            <MagnifyingGlassIcon className="h-6 w-4" />
        </button>
      </div>
      <div className='col-span-1 float-end'>
        <img
            className='h-9'
            alt='avatar'
            src='https://pic.onlinewebfonts.com/thumbnails/icons_107378.svg'
        />
      </div>
    </div>
  )
}

export default Head
