import React from 'react';
import "../Badge/Badge.css"
const Badge = () => {
    return (
        <div className=' mt-[120px] h-[120px]'>
        <div className='flex justify-around mb-6 flex-div'>
            <div className='' >
                <div className='text-center'>
                <i class="fa-solid fa-photo-film fa-2xl"></i>
                </div>
                <p className='text-[20px] txt' >100% Flexible and Online</p>
            </div>
            <div>
                <div className='text-center'>
                <i class="fa-solid fa-ribbon fa-2xl"></i>
                </div>
                <p className='text-[20px] txt' >100% Flexible and Online</p>
            </div>
            <div>
                <div className='text-center'>
                <i class="fa-solid fa-globe fa-2xl"></i>
                </div>
                <p className='text-[20px] txt'>100% Flexible and Online</p>
            </div>
            <div>
                <div className='text-center'>
                <i class="fa-solid fa-graduation-cap fa-2xl"></i>
                </div>
                <p className='text-[20px] txt'>100% Flexible and Online</p>
            </div>
        </div>
        </div>
    );
};

export default Badge;