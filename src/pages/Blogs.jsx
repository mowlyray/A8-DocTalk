import React, { Suspense } from 'react';
import { Loader } from '../components/Loader';
import Blog from './Blog';

const Blogs = () => {
    const blogsLoader = fetch("blogs.json").then(res=>res.json());
    return (
        <div className='text-center my-[80px] bg-[#EFEFEF] sm:px-[160px] px-[60px]'>
            <h3 className='text-[#0F0F0F] text-4xl font-extrabold '>Blogs</h3>
            <p className='text-[#0F0F0F]  text-base opacity-[80%] mt-4 mb-[32px]'>
            Let's Explore some basic concepts that will make you a good developer
            </p>
            <Suspense fallback={<Loader></Loader>}>
            <Blog blog={blogsLoader}></Blog>
            </Suspense>
        </div>
    );
};

export default Blogs;