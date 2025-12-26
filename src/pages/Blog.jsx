import React, { use } from 'react';

const Blog = ({blog}) => {
    const useBlog = use(blog)
    return (
        <div>
            {
            useBlog.map((blog)=>
            <div key={blog.id} className='bg-white my-[30px] flex flex-col items-start p-4 rounded-md text-left w-full mx-auto'>
            <p className='font-semibold text-lg text-[#0F0F0F] border-b border-dashed border-stone-400 py-2 w-full '>
                {blog.question}
            </p>
            <p className='text-sky-500 text-base mt-1'>Answer:</p>
            <p className='text-[#0F0F0F]/[70%]  text-base border-b border-dashed border-stone-400 pb-2 w-full '>{blog.ans}</p>
            <p className="text-[#0F0F0F]/[50%]  text-sm font-semibold  py-2">added in:{blog.time}</p>
            </div>)
        }
            
        </div>
    );
};

export default Blog;