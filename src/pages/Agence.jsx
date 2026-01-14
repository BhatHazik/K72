import { useRef } from "react"
import Hero from "../components/agence/Hero"
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useGSAP } from "@gsap/react";


const Agence = () => {
  gsap.registerPlugin(ScrollTrigger);
  const chThemeRef = useRef();
  const chTheme2Ref = useRef();
  const heroThemeRef = useRef();

  useGSAP(()=>{
    gsap.to([chThemeRef.current, chTheme2Ref.current, heroThemeRef.current], {
      backgroundColor: '#111',
      scrollTrigger:{
        trigger: chThemeRef.current,
        markers:false,
        duration:0.5,
        start: 'top 20%',
        toggleActions: 'play none none reverse'
      }
    })
  });

  return (
    <div className='w-screen pt-[55vh] bg-white'>

      <Hero ref={heroThemeRef}/>


      <div ref={chThemeRef} className='h-[40vh] w-screen'></div>


      <div ref={chTheme2Ref} className=" h-screen">

        

      </div>



    </div>
  )
}

export default Agence
