import gsap from 'gsap';
import { useRef, forwardRef } from 'react'
import heroImg1 from '../../assets/agence_hero1.jpg'
import heroImg2 from '../../assets/agence_hero2.jpg'
import heroImg3 from '../../assets/agence_hero3.jpg'
import heroImg4 from '../../assets/agence_hero4.jpg'
import heroImg5 from '../../assets/agence_hero5.jpg'
import heroImg6 from '../../assets/agence_hero6.jpg'
import heroImg7 from '../../assets/agence_hero7.jpg'
import heroImg8 from '../../assets/agence_hero8.jpg'

import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';


const Hero = forwardRef((props, ref) => {


  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef();
  const imageRef = useRef();
  
  



  useGSAP(()=>{
    gsap.from(imageDivRef.current,{
      scrollTrigger:{
        trigger: imageDivRef.current,
        markers:false,
        start: 'top 20%',
        end: 'top -130%',
        scrub: 2,
        pin:true,
        onUpdate:(self)=>{
          if(self.progress <= 0.125){
          imageRef.current.setAttribute('src', heroImg1);
        } else if(self.progress <= 0.25){
          imageRef.current.setAttribute('src', heroImg2);
        } else if(self.progress <= 0.375){
          imageRef.current.setAttribute('src', heroImg3);
        } else if(self.progress <= 0.5){
          imageRef.current.setAttribute('src', heroImg4);
        } else if(self.progress <= 0.625){
          imageRef.current.setAttribute('src', heroImg5);
        } else if(self.progress <= 0.75){
          imageRef.current.setAttribute('src', heroImg6);
        } else if(self.progress <= 0.875){
          imageRef.current.setAttribute('src', heroImg7);
        } else {
          imageRef.current.setAttribute('src', heroImg8);
        }
        }
      }
    })
  });



  return (
    <div ref={ref} className='hero-agence '>
    
            <div ref={imageDivRef} className='absolute w-60 h-80 top-[20%] left-[30%] rounded-3xl overflow-hidden'>
              <img  ref={imageRef} src={heroImg1} alt="" className='w-full h-full bg-cover object-cover ' />
            </div>
    
            <div className='font-[fontM5] text-[#111] relative text-[20vw] flex flex-col items-center px-2'>
              <p className='leading-[17vw] uppercase text-white mix-blend-difference'>Soixan7e</p>
              <p className='leading-[17vw] uppercase text-white mix-blend-difference'>Douze</p>
    
              <div className='text-[3.5vw] leading-[3.5vw] indent-[20vw] w-[60%] self-end'>
                <p className='text-white mix-blend-difference'>
                  Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.
                </p>
              </div>
    
            </div>
    
          </div>
  )
})

export default Hero
