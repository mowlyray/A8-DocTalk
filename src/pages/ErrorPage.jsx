import React from 'react';
import { PiTrademarkRegistered } from "react-icons/pi";
import { useParams } from 'react-router';
import { Link } from 'react-router'



const ErrorPage = () => {
    const {id} = useParams()
    return (
        <div>
            
            <div className='bg-white w-[80%] mx-auto px-[160px] py-[64px] my-[80px] text-center rounded-2xl'>
           
           <h3 className='text-[#0F0F0F] text-4xl font-extrabold '>No Doctor Found</h3>
           <p className='text-[#0F0F0F] text-base opacity-[80%] mt-4'>No doctor found with this registration no</p>
           <div className='flex  mt-[12px] gap-3 items-center justify-center'>
           <PiTrademarkRegistered className='text-[#0F0F0F]/[70%] text-2xl font-medium '/>
           <p className='text-[#0F0F0F]/[70%] text-lg font-medium '>Reg No: {id}</p>
           </div>
           <Link to='/'>
           <button className='bg-[#176AE5] text-white font-bold text-xl px-[30px] py-[15px] mt-5 rounded-md cursor-pointer'>
               View All Doctors
           </button>
           </Link>
       </div>

        </div>
        
    );
};

export default ErrorPage;