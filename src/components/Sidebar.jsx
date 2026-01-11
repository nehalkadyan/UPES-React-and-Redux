import { GoPlus } from "react-icons/go";
import { GoHistory } from "react-icons/go";
import { MdLyrics } from "react-icons/md";

import { RiAlbumLine } from "react-icons/ri";
import { MdPodcasts } from "react-icons/md";
import { PiMicrophoneStageDuotone } from "react-icons/pi";

const Sidebar = () => {
  return (
    <div className="bg-[#f6f6f6] flex flex-col gap-6 py-10 items-start pl-10">
      <div className="text-sm text-gray-700">Browse</div>

      <ul className="flex  flex-col gap-2 text-gray-700 font-semibold">
        <li className="hover:text-black transition-all ease-in cursor-pointer">New Releases</li>
        <li className="hover:text-black transition-all ease-in cursor-pointer">Top Charts</li>
        <li className="hover:text-black transition-all ease-in cursor-pointer">Top Playlists</li>
        <li className="hover:text-black transition-all ease-in cursor-pointer">Podcasts</li>
        <li className="hover:text-black transition-all ease-in cursor-pointer">Top Artists</li>
        <li className="hover:text-black transition-all ease-in cursor-pointer">Radio</li>
      </ul>

      <div className="text-sm text-gray-700">My Library</div>

      <ul className="flex flex-col gap-2 font-semibold">
        <li className="flex items-center gap-2">
          <div>
            <GoHistory />
          </div>

          <div> History</div>
        </li>

        <li className="flex items-center gap-2">
          <div>
            <MdLyrics />
          </div>
          <div> Liked Songs</div>
        </li>
        <li className="flex items-center gap-2">
          <div>
            <RiAlbumLine />
          </div>

          <div>Albums</div>
        </li>
        <li className="flex items-center gap-2">
          <div>
            <MdPodcasts />
          </div>

          <div>Podcasts</div>
        </li>
        <li className="flex items-center gap-2">
          <div>
            <PiMicrophoneStageDuotone />
          </div>

          <div> Artists</div>
        </li>
      </ul>

      <div className="flex cursor-pointer text-sm items-center gap-2 p-3 px-4 text-green-600 rounded-3xl bg-white border border-green-300">
        <div>
          
          <GoPlus className="text-lg" />
        </div>

        <div>New Playlist</div>
      </div>
    </div>
  );
};

export default Sidebar;
