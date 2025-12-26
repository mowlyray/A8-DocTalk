import React, { Component, Suspense } from 'react';
import {
  createBrowserRouter,
  
} from "react-router";
import MainLayout from '../layouts/MainLayout';
import ErrorPage from '../pages/ErrorPage';
import Home from '../pages/Home';
import MyBookings from '../pages/MyBookings';
import Blogs from '../pages/Blogs';
import Contact from '../pages/Contact';
import DoctorDetails from '../components/DoctorDetails';
import { Loader } from '../components/Loader';

const useBooking = fetch('doctors.json').then(res=>res.json());

export const router = createBrowserRouter([
    {
      path: "/",
      Component:MainLayout,
      errorElement:<ErrorPage></ErrorPage>,
      children:[
        {
            index:true,
            path:"/",
            Component:Home,
        },
        {
          path: '/mybookings',    
          element:<Suspense fallback={<Loader></Loader>}><MyBookings useBooking={useBooking}/></Suspense>
        },
        {
          path: '/blogs',
          Component: Blogs,
        },
        {
          path: '/contact',
          Component: Contact,
        },
        {
          path: '/doctors/:id',
          loader:()=>fetch("doctors.json"),
          Component:DoctorDetails,
          errorElement:<ErrorPage></ErrorPage>
        }
        
      ]
    },
  ]);