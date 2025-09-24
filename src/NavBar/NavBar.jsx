import React from 'react';

const NavBar = () => {
    return (
        <div>
            <div className='flex justify-between max-w-7xl mx-auto items-center pt-6'>
                <div className='font-black text-xl md:text-3xl'>PH University</div>
                <div className='flex gap-x-5'>
                    <p>Home</p>
                    <p>Faculty</p>
                    <p>Students</p>
                    <p>Contact</p>
                </div>
                <button className='btn bg-purple-500 rounded-lg'><span className='flex items-center gap-x-1.5'><i class="fa-solid fa-plus"></i> <span>Assignment</span></span></button>
            </div>


            <hr class="border-t-2 border-gray-400 my-6" />
        </div>

    );
};

export default NavBar;