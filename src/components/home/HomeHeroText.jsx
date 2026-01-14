import React from 'react'
import Video from './Video'

const HomeHeroText = () => {
    return (
        <>
            <div className='font-[fontM3] pt-2 flex flex-col items-center text-white'>

                <div className='text-[9.5vw] uppercase leading-[9vw]'>L'étincelle</div>

                <div className='text-[9.5vw] uppercase leading-[9vw] flex items-center justify-center gap-2'>
                    qui
                    <div className='h-[7vw] mb-5 w-[17vw] rounded-full overflow-hidden'>
                        <Video />
                    </div>
                    génère
                </div>

                <div className='text-[9.5vw] uppercase leading-[8vw]'>la créativité</div>

            </div>
        </>
    )
}

export default HomeHeroText
