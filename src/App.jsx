import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import VideoPlayer from './VIdeoPlayer'
import videojs from 'video.js'

function App() {

  const playerRef = useRef(null)
  const videoLink = 'http://localhost:8000/uploads/courses/03c04ecb-375b-487b-b54f-ce4a5212b411/index.m3u8';
  const videoPlayerOptions = {
    controls: true,
    responsive: true,
    fluid: true,
    sources: [
      {
        src: videoLink,
        type: "application/x-mpegURL"
      }
    ]
  }


  const handlePlayerReady = (player) => {
    playerRef.current = player

    player.on('waiting', ()=>{
      videojs.log("player is waiting")

    })

    player.on('dispose', ()=>{
      videojs.log("player is dispose")
    })

  }
  return (
    <>
      <div>
        <h1>Video Player</h1>
      </div>
      <VideoPlayer options={videoPlayerOptions} onReady={handlePlayerReady}/>
    </>
  )
}

export default App
