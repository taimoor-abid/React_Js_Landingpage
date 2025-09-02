import React from 'react'
import { Carousel } from "flowbite-react";
import banner1 from "../assets/banner1.png"
const Home = () => {
  return (
    <div className='bg-neutralSilver'>
        <div className='px-4 lg:px-14 max-w-screen-2xl mx-auto min-h-screen h-screen relative overflow-hidden'>
            <Carousel 
                className='w-full mx-auto' 
                slideInterval={5000} 
                indicators={false}
                leftControl={
                    <button 
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-brandPrimary hover:bg-neutralDGrey text-white w-12 h-12 flex items-center justify-center rounded-full text-2xl font-bold transition-all duration-300 shadow-lg"
                        aria-label="Previous slide"
                    >
                        &#8249;
                    </button>
                }
                rightControl={
                    <button 
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-brandPrimary hover:bg-neutralDGrey text-white w-12 h-12 flex items-center justify-center rounded-full text-2xl font-bold transition-all duration-300 shadow-lg"
                        aria-label="Next slide"
                    >
                        &#8250;
                    </button>
                }
                touch={false}
                draggable={false}
            >
                <div className='my-28 md:my-8 py-12 flex flex-col md:flex-row-reverse items-center justify-between
                gap-12'>
                    <div>
                        <img src={banner1} alt="" /> 
                    </div>
                    <div className='md:w-1/2'>
                        <h1 className='text-5xl font-semibold mb-4 text-neutralDGrey md:w-3/4 leading-snug'>
                        Lessons and insights<span className='text-brandPrimary leading-snug'> from 8 Years</span></h1>
                        <p className='text-neutralGrey text-base mb-8'>Where to grow your business as a photographer: site or social media?</p>
                        <button className='btn-primary'>Register</button>
                    </div>
                </div>

                <div className='my-28 md:my-8 py-12 flex flex-col md:flex-row-reverse items-center justify-between
                gap-12'>
                    <div>
                        <img src={banner1} alt="" /> 
                    </div>
                    <div className='md:w-1/2'>
                        <h1 className='text-5xl font-semibold mb-4 text-neutralDGrey md:w-3/4 leading-snug'>
                        Lessons and insights<span className='text-brandPrimary leading-snug'> from 8 Years</span></h1>
                        <p className='text-neutralGrey text-base mb-8'>Where to grow your business as a photographer: site or social media?</p>
                        <button className='btn-primary'>Register</button>
                    </div>
                </div>

                <div className='my-28 md:my-8 py-12 flex flex-col md:flex-row-reverse items-center justify-between
                gap-12'>
                    <div>
                        <img src={banner1} alt="" /> 
                    </div>
                    <div className='md:-1/2'>
                        <h1 className='text-5xl font-semibold mb-4 text-neutralDGrey md:w-3/4 leading-snug'>
                        Lessons and insights<span className='text-brandPrimary leading-snug'> from 8 Years</span></h1>
                        <p className='text-neutralGrey text-base mb-8'>Where to grow your business as a photographer: site or social media?</p>
                        <button className='btn-primary'>Register</button>
                    </div>
                </div>
            </Carousel>
        </div>
    </div>
  )
}

export default Home