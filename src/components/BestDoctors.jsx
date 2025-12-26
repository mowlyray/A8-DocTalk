import React, { Suspense } from 'react';
import { Loader } from './Loader';
import Doctor from './Doctor';

const BestDoctors = () => {
    const useDoctors=fetch("doctors.json").then(res=>res.json());
   
    return (
        <div className='text-center my-[80px] w-[80%] mx-auto'>
         <h3 className='text-[#0F0F0F] text-4xl font-bold '>Our Best Doctors</h3>
         <p className='text-[#0F0F0F] sm:w-[1009px] text-base opacity-[80%] mt-4 mb-[32px]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>

         <div>
            <Suspense fallback={<Loader></Loader>}>
             <Doctor useDoctors={useDoctors}></Doctor>
            </Suspense>
         </div>
           
        </div>
    );
};

export default BestDoctors;