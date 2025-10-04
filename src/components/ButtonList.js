// import React, { useRef } from 'react'
// import Button from './Button';
// import { ChevronRightIcon, ChevronLeftIcon } from "@heroicons/react/24/solid";

// const ButtonList = () => {
//   const scrollRef = useRef(null);

//   const buttonNames = ["All","Music","Movies","Trailers","Podcasts","Live","Theatre","Musicals","Crochet","Gadgets","Cricket","Cooking","Gaming","Watched","Recently Uploaded","New to You"];

//   const scrollRight = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({ left: 200, behavior: "smooth" });
//     }
//   };

//   const scrollLeft = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({ left: -200, behavior: "smooth" });
//     }
//   };

//   return (
//     <div className="flex items-center space-x-2">
//        <button onClick={scrollLeft} className="hidden sm:flex p-1 rounded-full bg-white shadow">
//         <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
//       </button>
//       <div
//         ref={scrollRef}
//         className="flex overflow-x-auto no-scrollbar space-x-2 flex-1 mt-2"
//       >
//         {buttonNames.map((item) => (
//           <Button key={item} name={item} />
//         ))}
//       </div>
//        <button onClick={scrollRight} className="p-1 rounded-full bg-white shadow">
//         <ChevronRightIcon className="h-6 w-6 text-gray-600" />
//       </button>
//     </div>
//   )
// }

// export default ButtonList;

import React from 'react'
import Button from './Button'

const ButtonList = () => {
  const buttonNames = [
    "All","Music","Movies","Trailers","Podcasts","Live","Theatre","Musicals",
    "Crochet","Gadgets","Watched",
    "Recently Uploaded","New to You"
  ];

    return (
    <div className="flex space-x-2 py-2">
      {buttonNames.map((item) => (
        <Button key={item} name={item} />
      ))}
    </div>
  )
}

export default ButtonList
