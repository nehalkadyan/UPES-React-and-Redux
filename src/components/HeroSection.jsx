import React from 'react'
import {songs} from "../songs.json"
import SongCard from './SongCard'


const HeroSection = () => {

    console.log(songs)

  return (
    <div className='p-10  bg-[#f6f6f6]'>
      <h1 className='text-2xl font-semibold mb-2'>Hi There</h1>
      <h3 className='text-gray-600 tracking-wider text-sm uppercase py-2'>Trending Now</h3>



      <div className='flex  flex-wrap gap-10'>
       {
        songs.map((song, idx) => (
          <SongCard key = {idx} name = {song.song_name} artist = {song.artist} url={song.song_image_url} type = {"list"} />
        ))
       }
    </div>

    </div>
  )
}

export default HeroSection
