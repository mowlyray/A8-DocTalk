import React, { use, useEffect, useState } from 'react';

import { getStoredBooking, removeFromStoredDB } from '../utility/addToDB';

import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router';

const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

console.log(colors)
const getPath = (x, y, width, height) => {
    return `M${x},${y + height}
            C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2},${y}
            C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width},${y + height}
            Z`;
  };
  
  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
  };
  

const MyBookings = ({ useBooking }) => {
    const data = use(useBooking);
    const [bookingList, setBookingList] = useState(null);

    useEffect(() => {
        if (!data || !Array.isArray(data)) return;
    
        const storedIds = getStoredBooking().map((i) => parseInt(i));
        const filtered = data.filter((b) => storedIds.includes(b.id));
        setBookingList(filtered);
      }, [data]);
    
      if (bookingList === null) {
        return (
          <div className="text-center mt-20 h-screen">
            <p className="my-[40px]">Please reload the page</p>
            <span className="loading loading-bars loading-md"></span>
          </div>
        );
      }
    
      const handleRemove = (id) => {
        const updated = bookingList.filter((b) => b.id !== id);
        setBookingList(updated);
        removeFromStoredDB(id);
      };
    
      const getChartData = (list) =>
        list.map((item) => ({
          name: item.name,
          fee: parseInt(item.fee),
        }));



    return (
        <div className="my-[80px] md:px-[160px] px-[20px]">
            {/*  */}
      {bookingList.length === 0 ? (
        <div className="mt-20 text-center">
          <h3 className="text-[#0F0F0F] text-3xl font-extrabold">You have not booked any appointment yet</h3>
          <p className="text-base opacity-[80%] mt-8">
            Our platform connects you with verified, experienced doctors across various specialties—all at your convenience.
          </p>
          <Link to="/">
            <button className="bg-[#176AE5] text-white font-bold text-xl px-[30px] py-[15px] mt-5 rounded-md">
              Book an Appointment
            </button>
          </Link>
        </div>
      ) : (
        <div>
          {/* Triangle Chart */}
          <div className=" bg-white p-[48px] rounded-[16px] w-full">
            
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={getChartData(bookingList)}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar
                  dataKey="fee"
                  shape={<TriangleBar />}
                  label={{ position: 'top' }}
                >
                  {bookingList.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/*Booked Appointments List */}
         <div  className='mt-[100px] w-full'>
         <h3 className="text-[#0F0F0F] md:text-[40px] text-[24px] font-extrabold text-center">My Today Appointments</h3>
          <p className="text-[#141414] opacity-[80%] sm:text-base text-sm font-normal text-center mt-4 mb-8">
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience
          </p>
          {bookingList.map((b) => (
            <div key={b.id} className="bg-white   p-[32px] rounded-2xl mb-[32px] w-full">
              <div className="flex justify-between items-center pb-4">
                <div className="text-left">
                  <h4 className="text-[#0F0F0F] sm:text-xl text-lg font-bold">{b.name}</h4>
                  <p className="text-[#0F0F0F]/[60%] sm:text-lg text-base font-medium mt-1">
                    {b.education} - {b.speciality}
                  </p>
                </div>
                <p className="text-[#0F0F0F]/[60%] sm:text-lg text-base font-medium">
                  Appointment Fee: {b.fee} Taka + VAT
                </p>
              </div>
              <div className="border-t border-dashed border-[#0F0F0F]/[20%] pt-4">
                <button
                  className="py-[12px] bg-white border-2 border-[#FF0000] text-[#FF0000]
                  hover:bg-[#FF0000] my-[24px] font-semibold sm:text-xl hover:text-white rounded-full w-full cursor-pointer
                  duration-200"
                  onClick={() => handleRemove(b.id)}
                >
                  Cancel Appointment
                </button>
              </div>
            </div>
          ))}
         </div>
        </div>
      )}
            
        </div>
    );
};

export default MyBookings;