import React , {useState , useEffect , useRef} from 'react';
import './Home.scss';
import MyPic from '../../assets/images/banner-about.jpg';
import MyProfilePic from '../../assets/images/profile-pic-reduced.jpg'
import { useNavigate , NavLink} from 'react-router-dom';
import { Formik , Form , Field } from 'formik';

// Social Media Icons
import insta from '../../assets/images/Instagram.svg';
import face from '../../assets/images/Facebook.svg';
import twitt from '../../assets/images/Twitter.svg'
import linked from '../../assets/images/LinkedIn.svg';
import whats from '../../assets/images/WhatsApp.svg';
import telegram from '../../assets/images/Telegram.svg';
import gmail from '../../assets/images/Gmail.svg';
import checkOpen from '../../assets/images/check-open.svg';

import ModSketch from '../../assets/images/sketch-modified.svg';
import ModVs from '../../assets/images/vs-modified.svg';
import ModAndroid from '../../assets/images/android-modified.svg';
import ModFigma from '../../assets/images/figma-modified.svg';
import ModPs from '../../assets/images/ps-modified.svg';
import ModXD from '../../assets/images/xd-modified.svg';

import visualCode from '../../assets/images/visual.svg';
import mongodbIcon from '../../assets/images/mongodb.svg';
import androidStud from '../../assets/images/android-studio.svg'
import figma from '../../assets/images/figma.svg';
import adobeXd from '../../assets/images/adobexd.svg';
import photoShop from '../../assets/images/photoshop.svg';
import sketch from '../../assets/images/sketch.svg';



import localmart from '../../assets/images/project-images/localmart.png';
import whitetower from'../../assets/images/project-images/whitetower.png';
import jobpakado from '../../assets/images/project-images/jobpakado.png'
import bloom from '../../assets/images/project-images/bloom.png';
import autoimmune from '../../assets/images/project-images/autoimmune.png';
import nexevolve from '../../assets/images/project-images/nexevolve.png';
import Bodha from '../../assets/images/project-images/bodha-homes.png'
import Raremistique from '../../assets/images/project-images/rare-mistique.png'

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ComponentBox from './ComponentBox';


import { motion, useScroll, useTransform } from "framer-motion";
import Testimonials from './Testimonials';
import { aboutContactValidaion } from '../../../utils/Validation';





gsap.registerPlugin(ScrollTrigger);




const Home = () => {




  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('');
  const [percenter , setPercenter] = useState(false);
  const [submitLoader , setSubmitLoader] = useState(false)
  const boxRef = useRef();
  const projectBoxes = useRef();
  const projectBoxes2 = useRef();
  const timeoutRef = useRef(null);
  const percentScroll = useRef();
  const scrollRef = useRef(null);

  const [todoData , setTodoData] = useState([])

  const AboutTestimonials = [
      {
        title: "Amy Caroline",
        rating: 5,
        
      },
      {
        title: "Elizabeth Olsen",
        rating: 4,
      
      },
      {
        title: "Catherine",
        rating: 3,
       
      },
      {
        title: "Jhon Doe",
        rating: 4,
       
      },
      {
        title: "Brad Jhon",
        rating: 5,
        
      },
      {
        title: "Gomez",
        rating: 4,
        
      },
    ];
  

  useEffect(() => {

    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = setTimeout(() => {
            setActiveSection(visibleEntry.target.id);
          }, 100); 
        }
      },
      {
        threshold: 0.5,
      }
    );
  
    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      const threshold = 500;
      setIsVisibleBottomer(scrollTop > threshold);
    };

    window.addEventListener('scroll', handleScroll);


    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          console.log(entry.isIntersecting , "intersection")
          if (entry.isIntersecting) {
            setPercenter(true);
          } else {
            setPercenter(false);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px 5% 0px', 
        threshold: [0 , 1],
      }
    );

    if (percentScroll.current) {
      sectionObserver.observe(percentScroll.current);
    }

  
    return () => {
      clearTimeout(timeoutRef.current);
      sections.forEach((section) => observer.unobserve(section));

      window.removeEventListener('scroll', handleScroll);

      if (percentScroll.current) {
        sectionObserver.unobserve(percentScroll.current);
      }
    };
  }, []);

  useEffect(() => {
    gsap.fromTo(
      boxRef.current,
      { scale: 0.8 },
      {
        scale: 1,
        scrollTrigger: {
          trigger: boxRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: true, 
        },
      }
    );


    gsap.fromTo(
      projectBoxes.current,
      { x: '100%' },
      {
        x: "0%", 
        scrollTrigger: {
          trigger: projectBoxes.current,
          start: 'top 100%',
          end: 'bottom 50%',
          scrub: true, 
        },
      }
    )

    gsap.fromTo(
      projectBoxes2.current,
      { x: '-100%' },
      {
        x: 0, 
        rotation: 0,
        scrollTrigger: {
          trigger: projectBoxes2.current,
          start: 'top 100%',
          end: 'bottom 50%',
          scrub: true,
        },
      }
    )

  } , [])

  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {

    }
    if(window.pageYOffset <= 20) {

    }
  });


  const scrollToBottom = () => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'smooth', 
    });
  };


  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = ResumePdf; 
    link.setAttribute('download', ResumePdf); 
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link); 
  };

  const AboutSocialIcons = [
    {
        title: 'Instagram',
        icon: insta,
        link: '#'
    },
    {
        title: 'Twitter',
        icon: twitt,
        link: '#'
    },
    {
        title: 'Facebook',
        icon: face,
        link: '#'
    },
    {
        title: 'Linked In',
        icon: linked,
        link: '#'
    },
    {
        title: 'Telegram',
        icon: telegram,
        link: '#'
    },
    {
        title: 'Gmail',
        icon: gmail,
        link: '#'
    },
]


const AboutAppsUsed = [
  {
      title: 'Visual Code',
      icon: visualCode
  },
  {
      title: 'Android Studio',
      icon: androidStud
  },
  {
      title: 'Mongodb',
      icon: mongodbIcon
  },
  {
      title: 'Figma',
      icon: figma
  },
  {
      title: 'Photoshop',
      icon: photoShop
  },
  {
      title: 'Sketch',
      icon: sketch
  },
]

const topAboutIcons = [
  {
    img : ModFigma
  },
  {
    img : ModSketch
  },
  {
    img : ModXD
  },
  {
    img : ModPs
  },
  {
    img : ModAndroid
  },
  {
    img : ModVs
  },

]


const AboutMyWorkBlock = [
  {
      siteName: 'Localmart',
      link: 'https://localmart.app/',
      image: localmart
  },
  {
      siteName: 'White Tower',
      link: 'https://whitetowerinternational.com/',
      image: whitetower
  },
  {
      siteName: 'Nexevolve',
      link: 'https://raremystique.netlify.app/',
      image: Raremistique
  },
  {
      siteName: 'Job Pakado',
      link: 'https://bodhahomesinfra.com/',
      image: Bodha
  },
  {
      siteName: 'Bloom',
      link: 'https://bloomfitnesswear.com/',
      image: bloom
  },
  {
      siteName: 'Autoimmune',
      link: 'https://autoimmunehn.com/',
      image: autoimmune
  },

]


const totalCards = AboutTestimonials.length;
const estimatedScrollHeight = totalCards * 500; 


  const aboutContactValues = {
    fullName: '',
    phoneNumber: '',
    email: ''
  }


  const handleContactForm = async(data) => {
      setSubmitLoader(true)

      setTimeout(() => {
        setSubmitLoader(false)
      }, 2000)
  }



  return (
    <div className="Home ">
      <div className="inner-home-section">
        <div className="Header fixed top-0 left-0 w-full z-10">
          <div className={`header-section-inner bg-homeblack bg-opacity-30 relative py-4 `}>
            <div className="container">
              <div className="header-strip flex items-center justify-between">
                <button type='button' onClick={() => navigate('/')} className="header-logo flex items-center gap-4 svg-logo-header">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 174 200" fill="none">
                    <path d="M157.688 58.9623L173.211 49.997L86.6054 0L0 49.997V150.003L86.6054 200L173.211 150.003V97.0175L86.6054 47.0205L40.7234 73.5132V82.5971L103.943 119.099V124.921L86.6054 135.061L40.7234 108.568V126.487L86.6054 152.98L132.487 126.487V117.403L64.1091 77.9247L86.6054 64.9392L157.688 105.971V141.038L86.6054 182.069L15.5233 141.038V58.9623L86.6054 17.9306L157.688 58.9623Z" fill="#fff"/>
                  </svg>
                  <h2 className=' text-white font-semibold relative font-Inter text-2xl'>SG CODES <span></span></h2>
                </button>
                <div className="header-navigation">
                  <nav className='relative  overflow-hidden '>
                      <ul className='flex items-center gap-4 '>
                          {['home' ,'about', 'projects','contact'].map((section) => (
                            <li key={section}>
                              <a href={`#${section}`} className={`relative font-Manrope font-medium tracking-[1px] uppercase hover:bg-white hover:bg-opacity-25 duration-300 px-8 py-[6px] rounded-full ${activeSection === section ? 'bg-opacity-100 bg-greenYellow text-black hover:bg-greenYellow hover:bg-opacity-100 active' : 'none-gradient-bg text-white'}`}>
                                {section.charAt(0).toUpperCase() + section.slice(1)}
                              </a>
                            </li>
                          ))}
                      </ul>           
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section id='home' className=''>
          <div className="about-section-1">
            <div className="about-section-inner relative">
              <div className="container">
                <div className="grid grid-cols-2 gap-8 ">
                  <div className="about-left-col  pt-[150px] pb-28 ">
                    <div className="inner-left-sec pl-0 w-full pr-10">
                      <div className="about-me-head">
                        <h1 className='font-JakartaSans text-[60px] font-bold text-homeblack'>Hi, Im <span className='opacity-100 font-Manrope font-bold'>Sai Ganesh</span> <br /> a Web Developer.</h1>
                      </div>
                      <div className="left-about-bottom-para mt-4">
                        <p className='font-Manrope text-homeblack break-words text-lg'>As a web developer based in India who enjoys watching anime, playing games, and traveling, I find inspiration in the vibrant colors of both the digital world and the places I explore.</p>
                      </div>
                      <div className="my-8 experince-blocker flex items-center gap-14 py-5">
                        <div className="flex items-center gap-3 about-years-sec">
                            <h2 className='text-6xl text-homeblack font-DmSans font-semibold'>3+</h2>
                            <p className='font-Manrope font-semibold  text-lg opacity-80 text-homeblack'>Years <br /> Experience</p>
                        </div>
                        <div className="flex items-center gap-3 about-clients-sec">
                            <h2 className='text-6xl text-homeblack font-DmSans font-semibold'>25+</h2>
                            <p className='font-Manrope font-semibold text-lg opacity-80 text-homeblack'>Completed <br /> Projects</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-12 gap-5">
                        <div className="about-sec-1-button-2 col-span-4">
                          <button type="button" onClick={scrollToBottom} className='relative overflow-hidden font-DmSans group w-full text-homeblack hover:text-white duration-300 bg-greenYellow py-3 text-lg font-semibold  border-none'>
                            <p className='relative z-[999]'>Hire Me</p>
                            <div className="learn-ball-btns w-8 h-8 bg-homeblack rounded-full duration-500 shadow-2xl absolute left-1/2 z-50 top-1/2">
                            </div>
                            <div className="learn-ball-btns w-14 h-14 bg-homeblack bg-opacity-70 rounded-full shadow-2xl duration-500 absolute delay-100 z-40 left-1/2 top-1/2">
                            </div>
                            <div className="learn-ball-btns w-20 h-20 bg-homeblack bg-opacity-60 rounded-full shadow-2xl duration-500 absolute z-30 delay-150 left-1/2 top-1/2">
                            </div>
                            <div className="learn-ball-btns w-[100px] h-[100px] bg-homeblack bg-opacity-50 shadow-2xl rounded-full duration-500 delay-200 z-20  absolute left-1/2 top-1/2">
                            </div>
                            <div className="learn-ball-btns w-[118px] h-[118px] bg-homeblack bg-opacity-40 shadow-2xl rounded-full duration-500 delay-[250ms] z-10 absolute left-1/2 top-1/2">
                            </div>
                            <div className="learn-ball-btns w-[138px] h-[138px] bg-homeblack bg-opacity-30 shadow-2xl rounded-full duration-500 delay-300 absolute left-1/2 top-1/2">
                            </div>
                            <div className="learn-ball-btns w-[156px] h-[156px] bg-homeblack bg-opacity-20 shadow-2xl rounded-full duration-500 delay-[350ms] absolute left-1/2 top-1/2">
                            </div>
                          </button>
                        </div>
                        <div className="right-skills-image flex items-center col-span-8 gap-2">
                          {topAboutIcons.map((items , index) => {
                              return (
                                <div className="rounded-full shadow-xl" key={index}>
                                  <img src={items.img} alt="" className='w-[50px] h-[50px] '/>
                                </div>
                              )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="about-right-col absolute right-0 top-0 w-1/2 h-full">
                    <img src={MyPic} className='w-full h-full object-cover object-top' alt="" />
                  </div>
                </div>
              </div>
                
            </div>
          </div>
        </section>
        <section ref={percentScroll} id='about'>
          <div className="about-section-3 py-14" >
            <div className="about-section-3-inner">
              <div className="container">
                  <div className="grid grid-cols-6 gap-5 origin-center" ref={boxRef} >
                    <div className="about-sec-3-left col-span-2">
                      <div className="about-3-image-sec rounded-[25px]   px-5 py-10">
                        <div className="top-about-3-left-img">
                          <img src={MyProfilePic} className='w-56 h-56 object-cover rounded-full mx-auto' alt="" />
                        </div>
                        <div className="about-3-bottom-text mt-6">
                          <div className="name-sec-about-3 text-center">
                            <h2 className='font-Manrope text-3xl font-bold text-homeblack'>Sai Ganesh</h2>
                            <p className='text-lg font-Manrope opacity-70'>sg83362@gmail.com</p>
                          </div>
                          <div className="social-about-3-section flex flex-wrap justify-center gap-y-8 mt-10">
                            {AboutSocialIcons.map((items , index) => {
                              return (
                                <div className="single-about-3-socials-1 similar-social-about-3-blks w-[25%]" key={index}>
                                  <div className="about-3-insta text-center">
                                      <button type="button"><img src={items.icon} className='w-9 h-9 object-cover' alt="" /></button>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                          <div className="bottom-about-3-download-cv text-center mt-12" >
                            <button type="button" onClick={handleDownload} className='text-white bg-homeblack overflow-hidden relative group font-DmSans font-semibold rounded-full  w-44 h-12 text-center flex items-center justify-center mx-auto'>
                              <div className="download-cv-p-outer group-hover:scale-0 duration-500 origin-center">
                                <p className=''>Download CV</p>
                              </div>
                              <div className="download-cv-icon absolute -top-6 left-1/2 group-hover:top-1 duration-500">
                                <i className="bi bi-arrow-down text-white text-xl"></i>
                              </div>
                              <div className="abs-down-baser absolute -bottom-6 left-1/2 w-5 h-[2px] rounded-full bg-white group-hover:bottom-4 duration-500"></div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="about-sec-3-right col-span-4 h-full flex flex-col justify-between">
                      <div className="right-inner-sec-3-about h-[48%] rounded-[25px] bg-white relative p-7">
                        <div className="about-sec-3-head-right">
                          <h2 className='font-Manrope text-[32px] font-bold text-homeblack'>Little More About Me</h2>
                          <div className="opento-work-about-3 flex items-center absolute top-2 right-6 gap-2 mt-2 mb-3">
                            <div className="check-image bg-green-200 rounded-full w-5 h-5 flex items-center justify-center">
                              <div className="bg-green-600 w-2 h-2 rounded-full"></div>
                            </div>
                            <div className="right-title">
                              <p className='text-homeblack font-semibold font-DmSans'>OPEN TO WORK</p>
                            </div>
                          </div>
                          <div className="bottom-desc-about-3 flex flex-col gap-3 mt-4">
                            <p className='font-Manrope text-lg'>With over 3 years of experience, I excel as a UI/UX Designer and Web Developer, adept at creating user-friendly interfaces that seamlessly blend functionality with captivating visuals. My passion lies in crafting designs that prioritize user satisfaction and engagement</p>
                            <p className='font-Manrope text-lg'>Born and raised in India, When i'm not busy designing or developing websites , you'll likely find me playing games and watching Anime </p>
                          </div>
                        </div>
                      </div>
                      <div className="right-inner-sec-3-about h-[48%] rounded-[25px] bg-white pt-6 pb-2 px-2 flex flex-col justify-between">
                        <div className="inner-bottom-percentager grid grid-cols-2 gap-3 px-4 pb-4">
                          <div className="about-3-top-side-skills-sec">
                            <div className="single-skill-percentage-sec-1 similar-skill-percent">
                              <div className="skill-head">
                                <h2 className='font-DmSans font-semibold'>React Js</h2>
                              </div>
                              <div className="skill-bar p-1 rounded-full w-full bg-homeblack bg-opacity-20 shadow-xl group">
                                <div className={`bg-blue-500 ${percenter ? 'w-[90%]' : 'w-[0%]'} relative h-[18px] rounded-full duration-500`}>
                                  {/* <div className="percentage-indicator-about-3 absolute bg-homeblack px-4 py-2 right-0 -bottom-8 rounded-full translate-y-4 opacity-0 group-hover:translate-y-1 group-hover:opacity-100 duration-500">
                                    <p className='font-Manrope text-white text-xs'>80%</p>
                                  </div> */}
                                  <p className='text-white text-right text-xs mr-2 font-bold font-Manrope'>80%</p>
                                </div>                                  
                              </div>
                            </div>
                          </div>
                          <div className="about-3-top-side-skills-sec">
                            <div className="single-skill-percentage-sec-1 similar-skill-percent">
                              <div className="skill-head">
                                <h2 className='font-DmSans font-semibold'>Angular</h2>
                              </div>
                              <div className="skill-bar p-1 rounded-full w-full bg-homeblack bg-opacity-20 shadow-xl group">
                                <div className={`bg-blue-500 ${percenter ? 'w-[50%]' : 'w-[0%]'} relative h-[18px] duration-500 rounded-full delay-100`}>
                                  {/* <div className="percentage-indicator-about-3 absolute bg-homeblack px-4 py-2 right-0 -bottom-8 rounded-full translate-y-4 opacity-0 group-hover:translate-y-1 group-hover:opacity-100 duration-500">
                                    <p className='font-Manrope text-white text-xs'>50%</p>
                                  </div> */}
                                  <p className='text-white text-right text-xs mr-2 font-bold font-Manrope'>50%</p>
                                </div>                                  
                              </div>
                            </div>
                          </div>
                          <div className="about-3-top-side-skills-sec">
                            <div className="single-skill-percentage-sec-1 similar-skill-percent">
                              <div className="skill-head">
                                <h2 className='font-DmSans font-semibold'>Node Js</h2>
                              </div>
                              <div className="skill-bar p-1 rounded-full w-full bg-homeblack bg-opacity-20 shadow-xl group">
                                <div className={`bg-blue-500 ${percenter ? 'w-[65%]' : 'w-[0%]'} relative h-[18px] duration-500 rounded-full delay-200`}>
                                  {/* <div className="percentage-indicator-about-3 absolute bg-homeblack px-4 py-2 right-0 -bottom-8 rounded-full translate-y-4 opacity-0 group-hover:translate-y-1 group-hover:opacity-100 duration-500">
                                    <p className='font-Manrope text-white text-xs'>65%</p>
                                  </div> */}
                                  <p className='text-white text-right text-xs mr-2 font-bold font-Manrope'>65%</p>
                                </div>                                  
                              </div>
                            </div>
                          </div>
                          <div className="about-3-top-side-skills-sec">
                            <div className="single-skill-percentage-sec-1 similar-skill-percent">
                              <div className="skill-head">
                                <h2 className='font-DmSans font-semibold'>Html 5 & CSS 3</h2>
                              </div>
                              <div className="skill-bar p-1 rounded-full w-full bg-homeblack bg-opacity-20 shadow-xl group">
                                <div className={`bg-blue-500 ${percenter ? 'w-[90%]' : 'w-[0%]'} relative h-[18px] duration-500 rounded-full delay-300`}>
                                  <p className='text-white text-right text-xs mr-2 font-bold font-Manrope'>90%</p>
                                </div>                                  
                              </div>
                            </div>
                          </div>
                          <div className="about-3-top-side-skills-sec">
                            <div className="single-skill-percentage-sec-1 similar-skill-percent">
                              <div className="skill-head">
                                <h2 className='font-DmSans font-semibold'>Java Script</h2>
                              </div>
                              <div className="skill-bar p-1 rounded-full w-full bg-homeblack bg-opacity-20 shadow-xl group">
                                <div className={`bg-blue-500 ${percenter ? 'w-[70%]' : 'w-[0%]'} relative h-[18px] duration-500 rounded-full delay-[400]`}>
                                  <p className='text-white text-right text-xs mr-2 font-bold font-Manrope'>70%</p>
                                </div>                                  
                              </div>
                            </div>
                          </div>
                          <div className="about-3-top-side-skills-sec">
                            <div className="single-skill-percentage-sec-1 similar-skill-percent">
                              <div className="skill-head">
                                <h2 className='font-DmSans font-semibold'>TailWind Css</h2>
                              </div>
                              <div className="skill-bar p-1 rounded-full w-full bg-homeblack bg-opacity-20 shadow-xl group">
                                <div className={`bg-blue-500 ${percenter ? 'w-[90%]' : 'w-[0%]'} relative h-[18px] duration-500 rounded-full delay-500`}>
                                  <p className='text-white text-right text-xs mr-2 font-bold font-Manrope'>90%</p>
                                </div>                                  
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bottom-known-technologies flex items-center gap-8 bg-homeblack px-6 py-4 rounded-[20px]">
                            {AboutAppsUsed.map((items , index) => {
                              return (
                                <div className="single-used-app-about-3" key={index}>
                                  <img src={items.icon} alt="" className='w-[45px] h-[45px] object-contain'/>
                                </div>
                              )
                            })}
                        </div>
                      </div>
                    </div>  
                  </div> 
              </div>
            </div>
          </div>
        </section>
        <section id="projects">
          <div className="about-seciton-4 py-16 ">
            <div className="about-seciton-4-inner">
                <div className="container">
                    <div className="project-top-heading-section flex items-center justify-between mb-14">
                      <div className="about-pricing-section">
                        <h2 className=' text-6xl font-bold font-Manrope leading-[70px] mb-2'>Few of My Work</h2>
                        <h3 className='font-JakartaSans text-[20px] opacity-70  text-homeblack'>Diverse Projects, Unified Excellence and Growth</h3>
                      </div>
                      <div className="about-pricing-heading-2">
                        <p className='text-left text-homeblack opacity-70 font-Manrope text-lg capitalize italic'>From captivating designs to seamless development,  my portfolio showcases  <br /> the range and quality you seek for your next endeavor. </p>
                      </div>
                    </div>
                    <div className="mywork-scrolling-blocks mt-5 flex flex-col gap-8">
                      <div className="grid grid-cols-3 gap-8 mywork-scroll-inner-grid" ref={projectBoxes}>
                          {AboutMyWorkBlock.slice(0,3).map((items , index) => {
                            return (
                              <div ref={projectBoxes2} className="single-work-blks-1 similar-work-blks shadow-2xl relative rounded-2xl group flex overflow-hidden" key={index}>
                                  <button onClick={() => window.open(items.link)} className="work-image-outer  h-96 w-full">
                                      <img src={items.image} className='h-full w-full object-cover object-top duration-[5s] group-hover:object-bottom' alt="" />
                                  </button>
                                  <div className="work-after-section bg-darkgreen absolute top-1/2 left-1/2 rounded-full">
                                    <button type="button" className='w-16 h-16 rounded-full flex items-center justify-center' onClick={() => window.open(items.link)}>
                                      <i className="text-xl bi bi-arrow-up text-homeblack"></i>
                                    </button>
                                  </div>
                              </div>
                            )
                          })}
                      </div>   
                        <div className="grid grid-cols-3 gap-8 mywork-scroll-inner-grid"ref={projectBoxes2}>
                          {AboutMyWorkBlock.slice(3,6).map((items , index) => {
                            return (
                              <div  className="single-work-blks-1 similar-work-blks shadow-2xl relative rounded-2xl group flex overflow-hidden" key={index}>
                                  <button onClick={() => window.open(items.link)} className="work-image-outer  h-96 w-full">
                                      <img src={items.image} className='h-full w-full object-cover object-top duration-[5s] group-hover:object-bottom' alt="" />
                                  </button>
                                  <div className="work-after-section bg-darkgreen absolute top-1/2 left-1/2 rounded-full">
                                    <button type="button" className='w-16 h-16 rounded-full flex items-center justify-center' onClick={() => window.open(items.link)}>
                                      <i className="text-xl bi bi-arrow-up text-homeblack"></i>
                                    </button>
                                  </div>
                              </div>
                            )
                          })}
                      </div>  
                    </div>
                </div>
            </div>
          </div>
        </section>
        <section className='few-ofmy-components'>
          <div className="about-section-3 py-14" >
            <div className="about-section-3-inner">
              <div className="container">
                <div className="project-top-heading-section grid grid-cols-12 mb-14">
                  <div className="about-pricing-section col-span-6" >
                    <h2 className=' text-6xl font-bold font-Manrope leading-[70px]'>My Best Pick</h2>
                  </div>
                  <div className="about-pricing-heading-2 col-span-6 ">
                    {/* <p className='text-left text-white  font-Manrope text-lg capitalize italic'>some of my favorite components I've developed — each one reflects thoughtful design, reusability, and functionality.</p> */}
                     <p className='text-left text-white  font-Manrope text-lg capitalize italic'>One of my favorite components I've developed — it reflects thoughtful design, reusability, and functionality.</p>
                  </div>
                </div>
                <div className="bottom-component-section">
                  <ComponentBox/>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="testimonials h-[1200px] relative py-16" ref={scrollRef}>
          <div className="top-test-heading-block mb-10">
            <div className="container">
              <div className="about-pricing-section " >
                <h2 className=' text-6xl font-bold font-Manrope leading-[70px]'>Reviews from Clients</h2>
              </div>
            </div>
          </div>
          <div className="sticky top-20">
              <Testimonials scrollRef={scrollRef}/>
          </div>
        </section>
        <section className='few-ofmy-components contact-section-outer' id='contact'>
          <div className="about-section-3 py-14" >
            <div className="about-section-3-inner">
              <div className="container">
                <div className="project-top-heading-section grid grid-cols-12 mb-14">
                  <div className="about-pricing-section col-span-6" >
                    <h2 className=' text-6xl font-bold font-Manrope leading-[70px]'>Let’s Connect</h2>
                  </div>
                  <div className="about-pricing-heading-2 col-span-6 ">
                    {/* <p className='text-left text-white  font-Manrope text-lg capitalize italic'>some of my favorite components I've developed — each one reflects thoughtful design, reusability, and functionality.</p> */}
                     <p className='text-left text-white  font-Manrope text-lg capitalize italic'>Open to freelance projects and full-time opportunities—let’s collaborate to bring ideas to life with clean code, smart design, and reliable execution.</p>
                  </div>
                </div>
                <div className="bottom-component-section grid grid-cols-12 gap-10">
                  <div className="inner-form-section col-span-6 bg-white p-8 rounded-2xl">
                      <div className="form-bottom-section-condition">
                        <div className="below-form-section-contact">
                          <Formik
                            validationSchema={aboutContactValidaion}
                            initialValues={aboutContactValues}
                            onSubmit={(values) => handleContactForm(values)}
                          >
                            {({  errors, touched }) => (
                              <Form>
                                <div className="top-firs-last-name grid grid-cols-2 gap-4">
                                  <div className="first-name-section">
                                    <div className="form-lable-sec mb-2">
                                      <p className='text-homeblack font-DmSans opacity-70'>Name</p>
                                    </div>
                                    <div className="form-inputsec">
                                      <Field type="text" name="fullName" placeholder='Name' 
                                        className={`outline-none border   py-3 px-5 rounded-xl bg-homeblack bg-opacity-10 font-Manrope w-full duration-500 ${errors.fullName && touched.fullName ? 'inputError border-red-500 border-opacity-100 bg-red-500 bg-opacity-10 placeholder:text-red-500' : 'border-homeblack border-opacity-0'}`} 
                                      />
                                    </div>
                                  </div>
                                  <div className="last-name-sec">
                                    <div className="form-lable-sec mb-2">
                                      <p className='text-homeblack font-DmSans opacity-70'>Phone Number</p>
                                    </div>
                                    <div className="form-inputsec">
                                      <Field type="tel" name="phoneNumber" placeholder='Phone Number' onKeyPress={(e) => numbersOnlyInput(e)}
                                        className={`outline-none border   py-3 px-5 rounded-xl bg-homeblack bg-opacity-10 font-Manrope w-full duration-500 ${errors.phoneNumber && touched.phoneNumber ? 'inputError border-red-500 border-opacity-100 bg-red-500 bg-opacity-10 placeholder:text-red-500' : 'border-homeblack border-opacity-0'}`} 
                                      />
                                    </div>
                                  </div>
                                  <div className="email-section col-span-2">
                                    <div className="form-lable-sec mb-2">
                                      <p className='text-homeblack font-DmSans opacity-70'>Email</p>
                                    </div>
                                    <div className="form-inputsec">
                                      <Field type="email" name="email" placeholder='Email'
                                        className={`outline-none border   py-3 px-5 rounded-xl bg-homeblack bg-opacity-10 font-Manrope w-full duration-500 ${errors.email && touched.email ? 'inputError border-red-500 border-opacity-100 bg-red-500 bg-opacity-10 placeholder:text-red-500' : 'border-homeblack border-opacity-0'}`} 
                                      />
                                    </div>
                                  </div>
                                  <div className="email-section col-span-2">
                                    <div className="form-lable-sec mb-2">
                                      <p className='text-homeblack font-DmSans opacity-70'>Message (optional)</p>
                                    </div>
                                    <div className="form-inputsec">
                                      <textarea placeholder='Leave me a message' onKeyUp={(e) => setMessageValue(e.target.value)}
                                        className='outline-none border border-homeblack border-opacity-0 py-3 px-5 rounded-xl bg-homeblack bg-opacity-10 font-Manrope w-full resize-none h-28'>
                                      </textarea>
                                    </div>
                                  </div>
                                </div>
                                <div className="bottom-form-submitter w-1/2 mt-6 rounded-full overflow-hidden relative group new-form-submitting-sec">
                                    <button type='submit' className={`w-full py-3 pr-4 rounded-full  bg-homeblack hover:bg-greenYellow duration-500 group flex items-center justify-center gap-4`}>
                                        {submitLoader ? 
                                          <div className="ui-loader loader-blk">
                                              <svg viewBox="22 22 44 44" className="multiColor-loader">
                                                  <circle cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" className="loader-circle loader-circle-animation"></circle>
                                              </svg>
                                          </div> : 
                                        null}
                                      <p className='font-semibold  group-hover:text-black font-DmSans text-white text-lg duration-500'>{submitLoader ? 'Please Wait..' : 'Submit'}</p>
                                    </button>
                                </div>
                              </Form>
                            )}
                          </Formik>
                        </div>
                      </div>
                  </div>
                  <div className="bottom-half-block-contact  w-full col-span-6 rounded-2xl overflow-hidden">
                    <div className="top-map-section  bg-white overflow-hidden">
                        <iframe className='w-full h-[200px]' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930795.3682500715!2d79.26687577499997!3d15.821484666131846!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3546f8ae93d47f%3A0x33d1bbbe95adcd83!2sAndhra%20Pradesh!5e0!3m2!1sen!2sin!4v1747207271007!5m2!1sen!2sin" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
                    <div className="bottom-three-blocks-addresses bg-white flex flex-col gap-8 p-7">
                        <div className="email-para-blk">
                          <div className="icon-heading-lable-contact mb-2 flex items-center gap-2">
                            <i className="bi bi-envelope-at text-homeblack text-xl"></i>
                            <h4 className='font-Manrope text-homeblack'>Email</h4>
                          </div>
                          <a href='mailto:sg83362@gmail.com' className='font-DmSans text-homeblack text-2xl'>sg83362@gmail.com</a>
                        </div>
                        <div className="email-para-blk">
                          <div className="icon-heading-lable-contact mb-2 flex items-center gap-2">
                            <i className="bi bi-telephone text-homeblack text-xl"></i>
                            <h4 className='font-Manrope text-homeblack'>Phone</h4>
                          </div>
                          <a href='tel:+919014579785' className='font-DmSans no-underline inline-block text-homeblack text-2xl'>+91 9014579785</a>
                        </div>
                        <div className="email-para-blk">
                          <div className="icon-heading-lable-contact mb-2 flex items-center gap-2">
                            <i className="bi bi-buildings text-homeblack text-xl"></i>
                            <h4 className='font-Manrope text-homeblack'>Address</h4>
                          </div>
                          <p className='font-DmSans text-homeblack text-2xl'>Andhra Pradesh , India</p>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
  
}
Home.propTypes = {};

Home.defaultProps = {};

export default Home;
