import React from 'react';
import bannerimg from '../assets/banner-img-1.png';
import bannersecondimage from '../assets/banner-img-2.png';

const Banner = () => {
    return (
        <div className='w-11/12 lg:w-10/12 mx-auto bg-gradient-to-b from-white/0 to-white border-3 border-white rounded-2xl px-[160px] py-[64px]
    flex flex-col justify-center items-center  mt-3'>
             <h3 className='text-4xl font-bold text-center text-[#0F0F0F]'>Dependable Care, Backed by Trusted <br /> Professionals.</h3>
             <p className='text-[#0F0F0F] lg:w-[1009px] text-center font-medium opacity-[80%] mt-4 mb-[24px]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>

          <div className='flex items-center gap-4'>
            <input type="text" placeholder='Search any doctor' 
            className='px-[18px] py-[16px] md:w-[600px] border border-[#D1D5DB] rounded-full'/>
            <button className='bg-[#176AE5] text-white font-semibold rounded-3xl text-base px-[30px] py-[2px]'> 
                Search Now 
            </button>
          </div>

             <div className='mt-[24px] flex md:flex-row flex-col gap-[24px]'>
                <img src={bannerimg} alt="" className='w-[365px] rounded-3xl'/>
                <img src={bannersecondimage} alt="" className='w-[365px] rounded-3xl' />

             </div>

            </div>

    );
};

export default Banner;