import React, { use, useState } from 'react';
import { PiTrademarkRegistered } from "react-icons/pi";
import { Link } from 'react-router';

const Doctor = ({useDoctors}) => {
    const[isShowMore,setIsShowMore] = useState(false)
    const doctors = use(useDoctors)

    return (
        <div>

         <div className='grid lg:grid-cols-3 md:grid-cols-2 gap-[24px]'>
            {
                doctors.slice(0,6).map((doctor)=>

               <div key={doctor.id} className='bg-white rounded-xl p-[32px] flex flex-col items-start gap-4'>

                 <img src={doctor.img} alt="" className='w-[347px] h-[248px] rounded-md'/>
                   <div className='flex '>
                    <button className='py-[7px] px-[14px] text-sm font-medium text-[#09982F] bg-[#09982F]/[10%] rounded-full border border-[#09982F]/[20%]'> Available  </button>
                   <button className='py-[7px] px-[14px] text-sm font-medium text-[#176AE5] bg-[#176AE5]/[10%] rounded-full border border-[#176AE5]/[20%] ml-3'>{doctor.experience}+ Years Experience </button>
                  </div>

                <div className='text-left'>
                  <h3 className='text-[#0F0F0F] text-2xl font-extrabold '>{doctor.name}</h3>
                  <p className='text-[#0F0F0F]/[60%] text-lg font-medium  mt-[12px] 
                   border-b border-dashed border-[#0F0F0F]/[20%] pb-2 w-full '>{doctor.education}-{doctor.speciality}</p>

                 <div className='flex  mt-[12px] gap-3 items-center'>
                   <PiTrademarkRegistered className='text-[#0F0F0F]/[70%] text-2xl font-medium '/>
                   <p className='text-[#0F0F0F]/[70%] text-lg font-medium '>Reg No: {doctor.registrationNumber}</p>
                 </div>
              </div>

              <Link to={`/doctors/${doctor.id}`} className='w-full'>
              <button className='border-2 border-[#176AE5] text-[#176AE5] font-bold text-xl w-full py-[12px] px-[10px] rounded-full mt-[48px]
              hover:bg-[#176AE5] hover:text-white '>
                 View Details
             </button>
              </Link>               
                       
            </div>
                         
              )
            }         
        </div>
        <div className=' mt-[24px]' onClick={()=>setIsShowMore(true)} >
            {
              isShowMore ? 
              <div className='grid lg:grid-cols-3 md:grid-cols-2 gap-[24px] '>
        {
            doctors.slice(6,12).map((doctor)=>
            <div key={doctor.id}
            className='bg-white rounded-xl p-[32px] flex flex-col items-start gap-4'
            >
             <img src={doctor.img} alt="" className='w-[347px] h-[248px] rounded-md'/>
             <div className='flex '>
                <button 
                className='py-[7px] px-[14px] text-sm font-medium text-[#09982F] bg-[#09982F]/[10%] rounded-full border border-[#09982F]/[20%]'>
                Available
                </button>
                <button 
                className='py-[7px] px-[14px] text-sm font-medium text-[#176AE5] bg-[#176AE5]/[10%] rounded-full border border-[#176AE5]/[20%] ml-3'>
                    {doctor.experience}+ Years Experience
                </button>
             </div>
             <div className='text-left'>
                <h3 className='text-[#0F0F0F] text-2xl font-extrabold '>{doctor.name}</h3>
                <p className='text-[#0F0F0F]/[60%] text-lg font-medium  mt-[12px] 
                border-b border-dashed border-[#0F0F0F]/[20%] pb-2 w-full '>{doctor.education}-{doctor.speciality}</p>
                <div className='flex  mt-[12px] gap-3 items-center'>
                <PiTrademarkRegistered className='text-[#0F0F0F]/[70%] text-2xl font-medium '/>
                <p className='text-[#0F0F0F]/[70%] text-lg font-medium '>Reg No: {doctor.registrationNumber}</p>
                </div>
             </div>
             <Link to={`/doctors/${doctor.id}`} className='w-full'>
             <button className='border-2 border-[#176AE5] text-[#176AE5] font-bold text-xl w-full py-[12px] rounded-full mt-[48px]
              hover:bg-[#176AE5] hover:text-white '>
                 View Details
             </button>
             </Link>
            </div>)
        }
       
      </div>
              :
              <button className='px-[20px] py-[15px] bg-[#176AE5] mt-[48px] text-xl text-white rounded-full w-[220px] mx-auto
              hover:bg-white hover:border-2 hover:border-[#176AE5] hover:text-[#176AE5] duration-200'>View All Doctors</button>
            }
           </div>
            
        </div>
        
    );
};

export default Doctor;