import React, { useEffect, useState } from 'react'
import ChatMessage from './ChatMessage'
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../utils/chatSlice';
import { generateRandomName, generateRandomString } from '../utils/helper';

const LiveChat = () => {

    const [liveMessage, setLiveMessage] = useState('');

    const dispatch = useDispatch();

    const chatMessages = useSelector(store => store.chat.messages);

    useEffect(() => {

        const interval = setInterval(() => { 
            // console.log("api polling")
            dispatch(
                addMessage(
                    {
                        name: generateRandomName(),
                        message: generateRandomString(20)
                    }
                )
            );
        }, 1500);

        return () => clearInterval(interval);

    },[]);

    const submitForm = (e) => {
        e.preventDefault();
        dispatch(
            addMessage(
                {
                    name: 'Ishita',
                    message: liveMessage
                }
            )
        );
        setLiveMessage('');
    }

  return (
    <>
        <div className='w-full h-[500px] ml-2 p-2 border border-black bg-gray-50 rounded-lg overflow-y-scroll flex flex-col-reverse'>
            {chatMessages.map((message, index) => (
                <ChatMessage key={index} name={message.name} message={message.message} />
            ))}
        </div>
        <form className='flex items-center p-2 w-full' onSubmit={(e) => submitForm(e)}>
            <input type='text' value={liveMessage} onChange={(e) => setLiveMessage(e.target.value)} placeholder='Type your message here' className='w-3/4 p-2 border border-black rounded-lg' />
            <button className='w-1/4 p-2 ml-2 bg-gray-200 rounded-lg'>Send</button>
        </form>
    </>
  )
}

export default LiveChat
