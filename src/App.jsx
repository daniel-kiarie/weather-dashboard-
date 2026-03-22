import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import rain from '/1.jpg'
import wind from '/2.jpg'
import storm from '/3.jpg'
import coast from '/4.jpg'
import clouds from '/5.jpg'
import drops from '/6.jpg'


// icons
import rainy from '/rain_s_cloudy.png'
import windy from '/sleet_hail.svg'
import cloud from '/cloudy.png'
import thunder from '/thunderstorms.png'
import drizzles from '/drizzle.png'
import sleet from '/sleet_hail.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='bg-sky-200'>
        <div >
          <h1 className='flex items-center align-center justify-center font-extrabold text-center text-[40px] mb-8'>Weather Dashboard</h1>
        </div>

        <div className=' m-2 p-4 items-center justify-center text-center 
        grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto'>
          {/* forecast 1 */}
          <div className=' flex flex-col gap-2 bg-blue-300 m-4 rounded-4xl border-0 hover:shadow-lg 
          hover:bg-transparent overflow-hidden'>
            <img className=' w-full h-48 object-cover rounded-3xl' src={rain} alt="Rain weather" />
            <span >Nairobi</span>
            <p>10 Degrees</p> 

            <div className='flex items-center  rounded-2xl object-cover justify-center align-center'>
              <img className=' h-10 w-15 ' src={rainy} alt="Rain" />
            </div>

          </div>

          {/* foecast 2 */}
          <div className='flex flex-col gap-4 bg-blue-300 m-4 rounded-3xl border-0 hover:shadow-lg 
          hover:bg-transparent'>
            <img className='w-full h-48 object-cover rounded-3xl' src={wind} alt="Windy Weather" />
            <span >Nakuru</span>
            <p>15 Celcius</p>

            <div className='flex items-center  rounded-2xl object-cover justify-center align-center'>
              <img className=' h-10 w-15 ' src={windy} alt="Windy Weather" />
            </div>

          </div>

          {/* forecast 3 */}
          <div className='flex flex-col gap-4 bg-blue-300 m-4 rounded-3xl border-0 hover:shadow-lg 
          hover:bg-transparent'>
            <img className=' w-full h-48 object-cover rounded-3xl' src={coast} alt="Coast front" />
            <span >Dagoretti</span>
            <p>35 Celcius</p>

            <div className='flex items-center  rounded-2xl object-cover justify-center align-center'>
              <img className=' h-10 w-15 ' src={cloud} alt="Windy Weather" />
            </div>

          </div>

          {/* forecast 4*/}
          <div className='flex flex-col gap-4 bg-blue-300 m-4 rounded-3xl border-0 hover:shadow-lg 
          hover:bg-transparent'>
            <img className='w-full h-48 object-cover rounded-3xl' src={clouds} alt="Heavy Cloud" />
            <span >Mwiki</span>
            <p>0 K</p>

            <div className='flex items-center  rounded-2xl object-cover justify-center align-center'>
              <img className=' h-10 w-15 ' src={thunder} alt="Thunder Clouds" />
            </div>

          </div>

          {/* forecast 5 */}
          <div className='flex flex-col gap-4 bg-blue-300 m-4 rounded-3xl border-0 hover:shadow-lg 
          hover:bg-transparent'>
            <img className='w-full h-48 object-cover rounded-3xl' src={drops} alt="Rain drops" />
            <span >Mombasa</span>
            <p>-18 Degrees</p>

            <div className='flex items-center  rounded-2xl object-cover justify-center align-center'>
              <img className=' h-10 w-15 ' src={drizzles} alt="Thunder Clouds" />
            </div>
          </div>

          {/* forecast 6 */}
          <div className='flex flex-col gap-4 bg-blue-300 m-4 rounded-3xl border-0 hover:shadow-lg 
          hover:bg-transparent'>
            <img className='w-full h-48 object-cover rounded-3xl' src={storm} alt="Tornado" />
            <span >Kisumu</span>
            <p>0 K</p>

            <div className='flex items-center  rounded-2xl object-cover justify-center align-center'>
              <img className=' h-10 w-15 ' src={sleet} alt="Storm Clouds" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
