import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useContext, useRef, useEffect } from "react";
import { useLocation, useBlocker } from "react-router-dom";
import NavigationContext from "../contexts/NavigationContext";

const Loading = () => {
  const LDParentRef = useRef();
  const context = useContext(NavigationContext);
  const isBlockingRef = useRef(false);

  const blocker = useBlocker(({ historyAction, currentLocation, nextLocation }) => {
    if (historyAction === "POP" && !context?.isNavigating && !isBlockingRef.current) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (blocker.state === "blocked") {
      isBlockingRef.current = true;
      context?.setIsNavigating(true);
      context?.setPendingBlocker(blocker);
    }
  }, [blocker.state, context]);

  useGSAP(() => {
    if (!context?.isNavigating) return;

    const tl = gsap.timeline({
      onComplete: () => {
        context?.resetNavigation();
        isBlockingRef.current = false;
      }
    });
    
    const tl2 = gsap.timeline({ repeat: -1 });

    tl.to(LDParentRef.current, {
      display: 'flex',
      duration: 0.1,
      opacity: 1
    });

    tl2.from('.smLD', {
      y: '90%',
      duration: 0.2,
      stagger: -0.1,
    });
    tl2.to('.smLD', {
      y: '90%',
      duration: 0.2,
      stagger: -0.1
    });

    tl.from('.stick', {
      y: '-100%',
      stagger: -0.08,
      duration: 0.2
    });

    tl.to('.stick', {
      backgroundColor: 'black',
      duration: 0.6,
      onComplete: () => {
        if (context?.pendingNavigation) {
          context.completePendingNavigation();
        } else if (context?.pendingBlocker) {
          context.pendingBlocker.proceed();
          context?.setPendingBlocker(null);
        }
        tl2.kill();
      }
    });

    tl.to('.smParentLD', {
      opacity: 0,
    });

    tl.to('.stick', {
      y: '100%',
      stagger: -0.08,
      duration: 0.2
    });

    tl.to(LDParentRef.current, {
      display: 'none',
      opacity: 0
    });

    return () => {
      tl.kill();
      tl2.kill();
    };
  }, { 
    dependencies: [context?.isNavigating], 
    scope: LDParentRef,
    revertOnUpdate: true 
  });

  return (
    <div ref={LDParentRef} className="h-screen opacity-0 w-screen hidden fixed z-10">
      <div className="stick w-1/6 bg-black"></div>
      <div className="stick w-1/4 bg-black"></div>
      <div className="stick w-1/5 bg-black"></div>
      <div className="stick w-1/5 bg-black"></div>
      <div className="stick w-1/5 bg-black">
        <div className="smParentLD absolute h-10 w-16 bottom-4 right-4 z-20 grid grid-cols-10 overflow-hidden">
          <div className="smLD col-span-2 bg-white"></div>
          <div className="smLD col-span-3 bg-white"></div>
          <div className="smLD col-span-2 bg-white"></div>
          <div className="smLD col-span-3 bg-white"></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;