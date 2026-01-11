import { CiSearch } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { FaRegCircleUser } from "react-icons/fa6";
import { NavLink } from "react-router-dom";


const Navbar = () => {
  return (
    <div className='flex justify-between h-[70px] bg-[#f6f6f6] items-center p-2'>
       <div>
         <ul className='flex gap-5 items-center'>
            <li className='text-xl font-semibold flex items-center'>
            <img className='w-10' src = "https://play-lh.googleusercontent.com/gUR8xEKvCngapSZGkZUgoNETAYuhhkCr0Npza-lPSjbRCM55zdS0SK_KxBj1tg2RoQ" alt = "logo"/>
            <div> JioSaavn</div>
            </li>
            <li className='text-sm font-semibold'>Music</li>
            <li className='text-sm font-semibold'>Podcasts</li>
            <NavLink to="/play-list"><li className='text-sm font-semibold cursor-pointer'>Playlists</li></NavLink>
         </ul>
       </div>

       {/* Search Bar */}
       <div className='w-2/5 flex items-center gap-2 justify-center  p-3 outline-none text-black  rounded-3xl text-sm text-center border border-gray-200  bg-white'>
            <div><CiSearch className="text-lg " /></div>

            <input className="outline-none" type="text" placeholder="Search" />
       </div>

       <div className='flex gap-8'>
          <div className="flex items-center gap-2">

            <div>
                <h1 className="text-sm font-semibold">Music Languages</h1>
                <h4 className="text-gray-400 text-xs">Hindi</h4>
            </div>

            <div>
                <IoIosArrowDown />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FaRegCircleUser className="text-3xl text-gray-300"/>
                            <IoIosArrowDown />

          </div>
       </div>
    </div>
  )
}

export default Navbar
