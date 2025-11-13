import React from 'react';
import "../ChooseUs/ChooseUs.css"
const ChooseUS = () => {
    return (
        <div className='mb-10'>
            <h1 className='text-[45px] text-center font-semibold my-10 title3'>Why Choose <span className='text-green-400'>NextLearn</span></h1>
        <div className='flex flex2-div justify-around'>
            <div className='shadow-md CU-div rounded-2xl card-div220'>
                <img src="https://i.ibb.co/GvK4ZnyT/1.png" alt="" />
                <h3 className='text-[32px] mt-12 text-center info1'>24/7 support</h3>
                <p className='text-[22px] info2 mt-2 text-center'>Chat with Us</p>
            </div>
            <div className='shadow-md CU-div rounded-2xl card-div220'>
                <img src="https://i.ibb.co/7x0hGjhs/2.png" alt="" />
                <h3 className='info1 text-[32px] mt-12 text-center'>up to date <br /> technology</h3>
                <p className='info2 text-[22px] my-2 text-center'>Implemented</p>
            </div>
            <div className='shadow-md CU-div rounded-2xl card-div220'>
                <img src="https://i.ibb.co/cKCMq4R7/3.png" alt="" />
                <h3 className='text-[32px] info1 mt-12 text-center'>10+ years <br /> experienced</h3>
                <p className='text-[22px] info2 mt-2 text-center'>Team of dedicated experts</p>
            </div>
            <div className='shadow-md CU-div rounded-2xl card-div220'>
                <img src="https://i.ibb.co/Z6wTzsmc/4.png" alt="" />
                <h3 className='text-[32px] info1 mt-12 text-center'>Simple minded <br /> Operation</h3>
                <p className='text-[22px] info2 my-2 text-center'>Easy to operate</p>
            </div>
        </div>
        </div>
    );
};

export default ChooseUS;