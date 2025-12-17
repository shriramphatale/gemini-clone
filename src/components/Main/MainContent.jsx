import { Code, Compass, Images, Lightbulb, MessageSquare, Mic, SendHorizontal } from 'lucide-react'
import React, { useContext } from 'react'
import { Context } from '../../context/context'
import { marked } from 'marked';

const MainContent = () => {

    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context)

    return (
        // main
        <div className='flex-1 min-h-screen pb-[15vh] relative'>

            {/* nav */}
            <div className='flex items-center justify-between p-5 text-xl text-[#585858]'>
                <p>Gemini</p>
                <div className='w-10 h-10 object-cover rounded-full'>
                    <img src="/src/assets/images/alex-suprun-1JGHAAdbL_Y-unsplash.jpg" className='rounded-full' alt="" />
                </div>
            </div>

            {/* main container */}
            {/* FIX 1: Changed fixed huge padding to max-width + mx-auto. 
               This prevents the layout from breaking when the Sidebar opens/closes. */}
            <div className='max-w-[900px] mx-auto px-5'>

                {!showResult
                    ? <>
                        <div className='my-12 text-[56px] text-[#c4c7c5] font-medium leading-tight'>
                            <p><span className='bg-gradient-to-r from-[#368af6] to-[#ff5546] bg-clip-text text-transparent'>Hello, Dev.</span></p>
                            <p>How can I help you today?</p>
                        </div>

                        {/* cards */}
                        <div className='grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-[15px]'>
                            <div className='h-[200px] p-4 bg-[#f0f4f9] rounded-[10px] relative cursor-pointer hover:bg-[#dfe4ea]'>
                                <p className='text-[#585858] text-[17px]'>Suggest beautiful places to see on an upcoming road trip</p>
                                <Compass size={35} className='p-1.5 absolute bg-white rounded-full bottom-2.5 right-2.5' />
                            </div>

                            <div className='h-[200px] p-4 bg-[#f0f4f9] rounded-[10px] relative cursor-pointer hover:bg-[#dfe4ea]'>
                                <p className='text-[#585858] text-[17px]'>Briefly summarize this concept: urban planning</p>
                                <Lightbulb size={35} className='p-1.5 absolute bg-white rounded-full bottom-2.5 right-2.5' />
                            </div>

                            <div className='h-[200px] p-4 bg-[#f0f4f9] rounded-[10px] relative cursor-pointer hover:bg-[#dfe4ea]'>
                                <p className='text-[#585858] text-[17px]'>Brainstorm team bonding activities for our work retreat</p>
                                <MessageSquare size={35} className='p-1.5 absolute bg-white rounded-full bottom-2.5 right-2.5' />
                            </div>

                            <div className='h-[200px] p-4 bg-[#f0f4f9] rounded-[10px] relative cursor-pointer hover:bg-[#dfe4ea]'>
                                <p className='text-[#585858] text-[17px]'>Improve the readability of the following code</p>
                                <Code size={35} className='p-1.5 absolute bg-white rounded-full bottom-2.5 right-2.5' />
                            </div>
                        </div>
                    </>
                    // result
                    : <div className='py-0 px-[5%] max-h-[70vh] overflow-y-scroll no-scrollbar'>
                        {/* result title */}
                        <div className='flex items-center gap-5 flex-row-reverse my-[40px]'>
                            <img src="/src/assets/images/alex-suprun-1JGHAAdbL_Y-unsplash.jpg" className='w-10 h-10 object-cover rounded-full' alt="" />
                            <p>{recentPrompt}</p>
                        </div>
                        {/* result data */}
                        <div className='flex items-start gap-5'>
                            <div className=''>
                                <img src="/src/assets/images/Google-gemini-icon.svg" className='w-7 h-7 object-cover rounded-full' alt="" />
                            </div>

                            {loading
                                ?<div className='w-full flex flex-col gap-2.5'>
                                    <hr className='h-5 w-full rounded border-none bg-[#f6f7f8] bg-[linear-gradient(to_right,#9ed7ff,#ffffff,#9ed7ff)] bg-[length:800px_100%] animate-[shimmer_2s_infinite_linear]' />
                                    <hr className='h-5 w-full rounded border-none bg-[#f6f7f8] bg-[linear-gradient(to_right,#9ed7ff,#ffffff,#9ed7ff)] bg-[length:800px_100%] animate-[shimmer_2s_infinite_linear]'/>
                                    <hr className='h-5 w-full rounded border-none bg-[#f6f7f8] bg-[linear-gradient(to_right,#9ed7ff,#ffffff,#9ed7ff)] bg-[length:800px_100%] animate-[shimmer_2s_infinite_linear]' />
                                </div>  
                                :
                                <p className='flex-1 min-w-0 text-[17px] font-light leading-[1.8] break-words prose prose-p:my-2 prose-pre:bg-gray-100 prose-pre:p-4 prose-pre:rounded-lg' 
                                dangerouslySetInnerHTML={{ __html: resultData }}></p>
                            }

                            
                        </div>
                    </div>
                }

                {/* greet */}


                {/* main bottom */}
                {/* FIX 2: Added centering logic (left-1/2 -translate-x-1/2) so the search bar stays centered 
                   relative to the container, not the screen edge. */}
                <div className='absolute bottom-0 w-full max-w-[900px] px-5 pb-5 left-1/2 -translate-x-1/2'>

                    {/* search box */}
                    <div className='flex items-center justify-between gap-5 bg-[#f0f4f9] py-2.5 px-5 rounded-[50px]'>
                        {/* FIX 3: Added flex-1 and outline-none to input so it fills space and looks clean */}
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            className='flex-1 bg-transparent border-none outline-none p-2 text-[18px]'
                            type="text"
                            placeholder='Enter a prompt here'
                        />
                        <div className='flex gap-3.5 items-center'>
                            <Images size={20} className='cursor-pointer' />
                            <Mic size={20} className='cursor-pointer' />
                            {/* Send icon usually only shows when typing, but keeping layout consistent */}
                            <SendHorizontal size={20} className='cursor-pointer' onClick={() => onSent()} />
                        </div>
                    </div>
                    <p className='text-[13px] text-center mt-4 font-[300]'>
                        Gemini can make mistakes, so double-check it
                    </p>
                </div>
            </div>
        </div>
    )
}

export default MainContent