import React, { Suspense } from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import { Loader } from '../components/Loader';
import { ToastContainer } from 'react-toastify';

const MainLayout = () => {
    return (
        <div className='bg-[#EFEFEF] '>
            <ToastContainer></ToastContainer>
            <Navbar></Navbar>
            <Suspense fallback={<Loader></Loader>}>
            <Outlet></Outlet>
            </Suspense>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;