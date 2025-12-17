import { CircleQuestionMark, History, Menu, MessageSquareText, Plus, Settings } from 'lucide-react'
import { useContext, useState } from 'react'
import { Context } from '../../context/context'

const Sidebar = () => {

    const [isOpen, setIsOpen] = useState(false)
    const { onSent, prevPrompt, setRecentPrompt,newChat } = useContext(Context)

    const loadPrompt = async (prompt) => {
        setRecentPrompt(prompt)
        await onSent(prompt)
    }

    return (
        <div className={`max-[600px]:hidden min-h-screen inline-flex flex-col justify-between bg-[#f0f4f9] py-6 px-3.5 transition-all duration-500 ease-in-out ${isOpen ? 'w-64' : 'w-20'}`}>

            {/* Top Section */}
            <div>
                {/* Menu Icon */}
                <Menu onClick={() => setIsOpen(prev => !prev)} size={28} className='cursor-pointer ml-2.5 block' />

                {/* New Chat Button */}
                <div onClick={() => {
                    setIsOpen(prev => !prev)
                    newChat()
                    }} 
                    className='mt-12 flex items-center gap-2.5 py-2.5 px-3.5 bg-[#e6eaf1] rounded-4xl text-md text-gray-500 cursor-pointer hover:bg-gray-300 transition-colors'>
                    <Plus size={28} className='shrink-0' />
                    {isOpen ? <p className='whitespace-nowrap animate-[fadeIn_1s]'>New Chat</p> : null}
                </div>

                {/* Recent Chats */}
                {isOpen ?
                    <div className='flex flex-col animate-[fadeIn_1.5s]'>
                        <p className='mt-7 mb-5 ml-2.5'>Recent</p>
                        {prevPrompt.map((item, index) => {
                            return(
                                <div key={index} onClick={()=>loadPrompt(item)} className = 'flex items-center gap-2.5 p-2.5 pr-10 rounded-4xl text-[#282828] cursor-pointer hover:bg-[#e2e6eb]' >
                                    <MessageSquareText size={28} className='shrink-0' />
                                    <p className='whitespace-nowrap'>{item.slice(0,18   )}...</p>
                                </div>                                    
                                )
                            })}
            </div> : null}
        </div>

            {/* Bottom Section */ }
    <div className='flex flex-col gap-1'>
        <div className='flex items-center gap-2.5 p-2.5 rounded-4xl text-gray-700 cursor-pointer hover:bg-[#e2e6eb]'>
            <CircleQuestionMark size={28} className='shrink-0' />
            {isOpen ? <p className='whitespace-nowrap animate-[fadeIn_0.5s]'>Help</p> : null}
        </div>

        <div className='flex items-center gap-2.5 p-2.5 rounded-4xl text-gray-700 cursor-pointer hover:bg-[#e2e6eb]'>
            <History size={28} className='shrink-0' />
            {isOpen ? <p className='whitespace-nowrap animate-[fadeIn_0.5s]'>Activity</p> : null}
        </div>

        <div className='flex items-center gap-2.5 p-2.5 rounded-4xl text-gray-700 cursor-pointer hover:bg-[#e2e6eb]'>
            <Settings size={28} className='shrink-0' />
            {isOpen ? <p className='whitespace-nowrap animate-[fadeIn_0.5s]'>Settings</p> : null}
        </div>
    </div>
        </div >
    )
}

export default Sidebar