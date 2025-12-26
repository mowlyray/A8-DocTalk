import React from 'react';
import { useLoaderData, useParams } from 'react-router'
import { PiTrademarkRegistered } from "react-icons/pi";
import { CiSquareAlert } from "react-icons/ci";
import { addToStoredDB } from "../utility/addToDB"



const DoctorDetails = () => {
    const {id} =useParams()
    const doctorId = parseInt(id)
    const data= useLoaderData()
    
    const singleDoctor = data.find(d=>d.id === doctorId)
    const {name,img,education,registrationNumber,designation,workplace,fee,availability} = singleDoctor;
   console.log(img)
   const handleBooking = (id,name) =>{
     addToStoredDB(id,name)
   }
    return (
        <div  className=' my-[80px] '>
      
      {/* profile details */}
    <div className='bg-white w-[80%] mx-auto px-[160px] py-[72px]  text-center rounded-2xl'>
         <h3 className='text-[#0F0F0F] text-[32px] font-extrabold '>Doctor’s Profile Details</h3>
         <p className='text-[#141414]/[70%] text-base  mt-4'>In every heartbeat we listen to, every wound we heal, and every life we touch — we stand not just as doctors, but as compassionate guardians of your well-being, committed to restoring health, hope, and humanity.</p>
    </div>
    {/* details */}
    <div className='bg-white w-[80%] mx-auto px-[56px] py-[72px] mt-[32px] text-center rounded-2xl flex md:flex-row flex-col gap-[24px]'>
      <img src={img} alt="" className='rounded-[14px] md:w-[40%] sm:h-[383px]'/>
        <div className='text-left md:w-[60%]'>
        <h3 className='text-[#0F0F0F] sm:text-[32px] text-[24px] font-extrabold '>{name}</h3>
        <p className='text-lg text-[#0F0F0F]/[60%] mt-2 font-medium'>{education}</p>
        <p className='text-lg text-[#0F0F0F]/[60%] mt-1 font-medium'>{designation}</p>
        <p className='text-xl text-[#0F0F0F]/[60%] mt-4 font-medium'>Working at</p>
        <h4 className='text-xl text-[#0F0F0F] pb-4 mt-1 font-bold border-b border-dashed border-[#0F0F0F]/[20%]'>{workplace}</h4>
        <div className='flex  mt-[12px] gap-3 items-center border-b border-dashed border-[#0F0F0F]/[20%] pb-4'>
         <PiTrademarkRegistered className='text-[#0F0F0F]/[70%] text-2xl font-medium '/>
         <p className='text-[#0F0F0F]/[70%] text-lg font-medium '>Reg No: {registrationNumber}</p>
        </div>

        <div className='flex flex-wrap items-center gap-[10px] py-4'>
          <h4 className='text-[#0F0F0F] text-base font-bold '>Availability </h4>
          {availability.map((day,index)=>
          <div key={index} >
          <button className='bg-[#FFA000]/[10%] border border-[#FFA000]/[20%] text-[#FFA000] text-sm font-medium px-[14px] py-[7px] rounded-full'>
          {day}
          </button>
          </div>
      )}</div>
      <h4 className='text-[#0F0F0F] text-base font-bold '>
        Consultation Fee:  
        <span className='text-[#176AE5]'>  Taka:{fee} </span> 
        <span className='text-[#141414]/[50%] font-medium'> (Incl.Vat) </span>
        <span className='text-[#176AE5] font-medium'> Per consultation</span>
        </h4>
        </div>
    </div>
    {/*  */}
    <div className='bg-white w-[80%] mx-auto p-[32px]  text-center rounded-2xl mt-[24px]'>
         <h3 className='text-[#0F0F0F] text-[24px] font-extrabold '>Book an Appointment</h3>
         <div className='flex justify-between items-center p-4  border-y border-dashed border-[#0F0F0F]/[20%]'>
         <h4 className='text-[#0F0F0F] text-base font-bold '>Availability </h4>
         <button className='bg-[#09982F]/[10%] border border-[#09982F]/[20%] text-[#09982F] text-sm font-medium
          px-[14px] py-[7px] rounded-full'>
          Doctor Available Today
          </button>
         </div>
         
         <div className='my-[24px] bg-[#FFA000]/[10%] border border-[#FFA000]/[20%] 
         text-[#FFA000] text-sm font-medium px-4 py-[8px] rounded-full flex  items-center gap-3 w-[88%]'>
          <CiSquareAlert />
         <p >Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</p>
          </div>

          
          <button 
          className='px-[20px] py-[14px] bg-[#176AE5] my-[24px] font-bold text-xl text-white rounded-full w-full cursor-pointer
         hover:bg-white hover:border-2 hover:border-[#176AE5] hover:text-[#176AE5] duration-200'
          onClick={()=>handleBooking(id,name)}
            >
                Book Appointment Now
              </button>
          
    </div>
    </div>
    );
};

export default DoctorDetails;