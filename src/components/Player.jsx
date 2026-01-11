import React from 'react'
import { CiRepeat } from "react-icons/ci";
import { MdSkipPrevious } from "react-icons/md";
import { MdSkipNext } from "react-icons/md";
import { FaPlay } from "react-icons/fa";
import { FaRandom } from "react-icons/fa";
import { IoIosHeartEmpty } from "react-icons/io";
import { BsThreeDots } from "react-icons/bs";
import { IoVolumeMedium } from "react-icons/io5";
import { MdOutlineOpenInFull } from "react-icons/md";


const Player = () => {
  return (
    <div className='flex items-center h-20 justify-between px-4'>

    {/* player left part */}
    <div className='flex items-center gap-3'>

        <div>
          <img className="w-14 rounded" src="https://upload.wikimedia.org/wikipedia/en/thumb/e/e6/The_Weeknd_-_Blinding_Lights.png/250px-The_Weeknd_-_Blinding_Lights.png" alt="queue_img" />
        </div>

        <h1 className='text-[#007c67] font-semibold'>Tap to Play</h1>
        
    </div>

    {/* player controls */}

    <div className='flex items-center gap-6 '>
       <div>
         <CiRepeat className='text-4xl cursor-pointer'/>
       </div>

       <div>
        <MdSkipPrevious className='text-4xl cursor-pointer'/>
       </div>

       <div>
         <FaPlay className='text-xl cursor-pointer'/>
       </div>

       <div>
         <MdSkipNext className='text-4xl cursor-pointer' />
       </div>

       <div>
         <FaRandom className='text-3xl cursor-pointer'/>
       </div>
    </div>

    {/* player right part */}

    <div className='flex items-center gap-6'>
        <div className='text-sm text-gray-600'>
            0:00 / 31:50
        </div>

        <div>
           <IoIosHeartEmpty className='text-2xl'/>
        </div>

        <div>
           <BsThreeDots className='text-2xl'/>
        </div>

        <div>
            <IoVolumeMedium className='text-2xl'/>
        </div>

        <div>
            <MdOutlineOpenInFull className='text-2xl'/>
        </div>
    </div>

    </div>
  )
}

export default Player
