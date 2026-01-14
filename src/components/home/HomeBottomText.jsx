import React from 'react'
import { Link } from 'react-router-dom'
import { useDelayedNavigate } from '../../contexts/NavigationContext';

const HomeBottomText = () => {
  const delayedNavigate = useDelayedNavigate();

  return (
    <div className='font-[fontM5] flex gap-5 text-white self-center pb-5'>
      <button onClick={() => delayedNavigate('/projets')} className='text-[6.5vw] hover:text-[#d3fd50] cursor-pointer hover:border-[#d3fd50] uppercase border-3 border-white rounded-full px-7 leading-[4.5vw] pt-5'>
        Projets
      </button>
      <button onClick={() => delayedNavigate('/agence')} className='text-[6.5vw] hover:text-[#d3fd50] cursor-pointer hover:border-[#d3fd50] uppercase border-3 border-white rounded-full px-7 leading-[4.5vw] pt-5'>
        Agence
      </button>
    </div>
  )
}

export default HomeBottomText;