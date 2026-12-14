'use client';
import {useEffect,useRef} from 'react'; import gsap from 'gsap';
export default function HeroFX({children}:{children:React.ReactNode}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!ref.current)return;const ctx=gsap.context(()=>{gsap.from('.hero-anim',{y:36,opacity:0,duration:1,stagger:.14,ease:'power3.out'});},ref);return()=>ctx.revert();},[]);
 return <div ref={ref}>{children}</div>;
}
