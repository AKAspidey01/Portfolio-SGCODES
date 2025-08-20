import React , {useState , useRef , useEffect} from 'react';
import ChatBox from './ChatBox';
import DifferenceImage from './DifferenceImage';
import CardToggler from './CardToggler';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


const ComponentBox = () => {

  const [componentTab , setComponentTab] = useState('Tab-1');
  const compRef = useRef();

  useEffect(() => {
    gsap.fromTo(
      compRef.current,
      { scale: 0.8 },
      {
        scale: 1,
        scrollTrigger: {
          trigger: compRef.current,
          start: 'top 100%',
          end: 'bottom 50%',
          scrub: true, 
        },
      }
    );
  }, [])


  return (
      <div className="ComponentBox">
          <div className="bottom-sec-10-tabs-sec">
              <div className="top-tabs-outer-sec p-2 rounded-full w-fit bg-white mx-auto hidden">
                <div className={`inner-tabs-sec relative overflow-hidden ${componentTab === 'Tab-1' ? 'tab-1-active' : ''} ${componentTab === 'Tab-2' ? 'tab-2-active' : ''} ${componentTab === 'Tab-3' ? 'tab-3-active' : ''}`}>
                    <ul className='flex items-center justify-between gap-[20px]'>
                      <li>
                          <button type="button" onClick={() => setComponentTab('Tab-1')} className={`text-homeblack duration-500 rounded-full text-base font-Manrope font-bold px-10 py-3 w-[220px] outline-none shadow-none flex items-center gap-3`}>
                          <div className="button-iconer-chat">
                          <i className="bi bi-credit-card text-xl"></i>
                          </div>
                          <p className='m-0'>Card Entry</p>
                          </button>
                      </li>
                      <li>
                          <button type="button" onClick={() => setComponentTab('Tab-2')} className={`text-homeblack duration-500 rounded-full text-base font-Manrope font-bold px-10 py-3 w-[220px] outline-none shadow-none flex items-center gap-3`}>
                          <div className="button-iconer-chat">
                              <i className="bi bi-copy text-xl"></i>
                          </div>
                          <p className='m-0'>Comparision</p>
                          </button>
                      </li>
                      <li>
                          <button type="button" onClick={() => setComponentTab('Tab-3')} className={`text-homeblack duration-500 rounded-full text-base font-Manrope font-bold px-10 py-3 w-[220px] outline-none shadow-none flex items-center gap-3`}>
                          <div className="button-iconer-chat">
                              <i className="bi bi-chat text-xl"></i>
                          </div>
                          <p className='m-0'>Basic Chat</p>
                          </button>
                      </li>
                    </ul>
                </div>
              </div>
              <div className="sec-10-tabs-content-section mt-10" ref={compRef}>
                <CardToggler/>
              {/* {componentTab === 'Tab-3' ? 
                <>
                  <ChatBox/>
                </>
              : null}
              {componentTab === 'Tab-2' ? 
                <>
                  <DifferenceImage/>
                </>
              : null}
              {componentTab === 'Tab-1' ? 
                  <>
                    <CardToggler/>
                  </>
              : null} */}
              </div> 
          </div>
      </div>
  )
}

export default ComponentBox