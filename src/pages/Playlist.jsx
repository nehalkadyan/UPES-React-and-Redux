import React from 'react'
import { useSelector } from 'react-redux'
import SongCard from '../components/SongCard';

const Playlist = () => {

   const {playlists} = useSelector((state) => state.playlist);

   console.log("playlists", playlists)
  return (
    <div className='py-20'>
      <h1>My Play Lists:</h1>

      {
        playlists.map((item, idx) => (
            <SongCard name = {item.name} artist={item.artist} url = {item.url} type = "playlist"/>
        ))
      }
    </div>
  )
}

export default Playlist
