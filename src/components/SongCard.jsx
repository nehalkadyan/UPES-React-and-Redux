import { addToPlaylist, removeFromPlayLists } from "../redux/slices/playlistSlice";
import { useDispatch } from "react-redux";

const SongCard = ({ name, artist, url, type }) => {

  // dispatch

  const dispatch = useDispatch();
  

  return (
    <div className="w-35">
      <img
        className="w-35 rounded transition duration-300 hover:brightness-45"
        src={url}
        alt={name}
      />

      <div className="flex flex-col items-center text-sm">
        <h1 className="font-semibold">{name}</h1>
        <h1 className="text-xs text-gray-500">{artist}</h1>
        {
          type === "list" ? <button className="cursor-pointer" onClick={() => dispatch(addToPlaylist({name, artist, url}))}>Bookmark</button>
          :         <button className="cursor-pointer" onClick={() => dispatch(removeFromPlayLists({name}))}>Remove</button>


        }

      </div>

    </div>
  );
};

export default SongCard;
