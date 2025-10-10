import React, { useMemo, useState } from 'react'
import { findNthPrime } from '../utils/helper';

const Demo = () => {

    const [inputValue, setInputValue] = useState('');
    const [isDarkTheme, setIsDarkTheme] = useState(false);

    const prime = useMemo(() => {
        return findNthPrime(inputValue);
    }, [inputValue]);

  return (
    <div className={'w-full border border-black m-2 p-2' + (isDarkTheme ? ' bg-black text-white' : '')}>
        <div>
            <button className='bg-yellow-200 m-2 p-2' onClick={() => setIsDarkTheme(!isDarkTheme)}>Toggle Theme</button>
        </div>
        <div>
            <input type='number' className='text-black border border-black m-2 p-2' placeholder='Search' value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        </div>
        <div>
            <h1 className='font-bold text-lg m-2 p-2'>nth Prime : {prime} </h1>
        </div>
    </div>
  )
}

export default Demo
