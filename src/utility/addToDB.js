import { ToastContainer, toast } from 'react-toastify';

const getStoredBooking = () =>{
 const getStoredBookingStr = localStorage.getItem("bookingList");

 if(getStoredBookingStr){
    const getStoredBookingData = JSON.parse(getStoredBookingStr);
    return getStoredBookingData;
 }
 else{
    return [];
 }
}

const addToStoredDB = (id,name) =>{
       const getStoredBookingData = getStoredBooking();

       if(getStoredBookingData.includes(id)){
        toast.warn("already exist!")
       }
       else{
        getStoredBookingData.push(id);
        toast.success(`Appointment scheduled for ${name}`)
        const data = JSON.stringify(getStoredBookingData);
        localStorage.setItem("bookingList",data)
       }
} 


const removeFromStoredDB = (id) => {
    const stored = getStoredBooking();
    const updated = stored.filter((storedId) => parseInt(storedId) !== id);
    toast.error("Appointment Cancelled!")
    localStorage.setItem("bookingList", JSON.stringify(updated));
  };
  
  export { addToStoredDB, getStoredBooking, removeFromStoredDB };