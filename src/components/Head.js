import React, { useEffect, useState } from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { useDispatch, useSelector } from 'react-redux';
import { toggleMenu } from '../utils/appSlice';
import { YOUTUBE_SEARCH_API } from '../utils/constants';
import { cacheResults } from '../utils/searchSlice';

const Head = () => {

    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const searchCache = useSelector(store => store.search);
    const dispatch = useDispatch();

    useEffect(() => {

      const timer = setTimeout(() => {
        if(searchCache[searchQuery]) {
          setSuggestions(searchCache[searchQuery]);
        } else{
          getSearchResults()
        }
      }, 200);

      return () => clearTimeout(timer);
    }, [searchQuery]);

    const getSearchResults = async () => {
      const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
      const json = await data.json();

      setSuggestions(json[1]);

      dispatch(cacheResults({
        [searchQuery]: json[1]
      }));
    }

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
      <div className="col-span-10 pl-32">
        <div className="flex items-center justify-start">
          <div className="relative w-1/2">
            <input
              type="text"
              value={searchQuery}
              className="w-full border border-gray-400 rounded-l-full py-1 px-4"
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setShowSuggestions(false)}
            />
            {showSuggestions &&
              <div className="absolute top-full left-0 w-full bg-white shadow-2xl rounded-xl mt-1 z-50 border border-gray-100">
                <ul>
                  {suggestions.map((item) => (
                    <li
                      key={item}
                      className="px-4 py-2 hover:bg-gray-100 flex cursor-pointer"
                      onMouseDown={() => {
                        setSearchQuery(item);
                      }}
                    >
                      <MagnifyingGlassIcon className="h-6 w-4 mr-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            }
          </div>
          {/* Search Button (excluded from dropdown width) */}
          <button className="hover:bg-gray-200 border border-gray-400 px-3 py-1 rounded-r-full">
            <MagnifyingGlassIcon className="h-6 w-4" />
          </button>
        </div>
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
