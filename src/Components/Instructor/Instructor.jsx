import React from 'react';
import "../Instructor/Instructor.css"
const Instructor = () => {
    return (
        <div>
            <div className='mt-20'>
            <h2 className='text-center text-[50px] feed-title mt-8'>Our Awesome Mentors</h2>
            <p className='text-center text-[16px] text-gray-700 mt-5 feed-subtitle  mb-10'>Learn from experienced professionals passionate about teaching. Get support from <br className='hidden2' /> experts. Empower your learning journey with mentorship that makes a difference!</p>
            <div className='flex feed-div justify-around mb-5 box-border'>

            <div className='w-[450px] shadow-lg div-card1 div-card card-div220 rounded-md hover:text-green-500' >
                <div className='flex justify justify-self-center mt-6'>
                <img className='h-40 w-40 rounded-[400px]' src="https://i.ibb.co/6cjgPN26/66b36026266b11723031590.jpg" alt="" />
                </div>
                <h3 className='text-center text-[20px] name font-semibold my-6 '>Henry Tucker</h3>
            </div>
            <div className='w-[450px] shadow-lg div-card1 card-div220 div-card rounded-md hover:text-green-500' >
                <div className='flex justify justify-self-center mt-6'>
                <img className='h-40 w-40 rounded-[400px]' src="https://i.ibb.co/4R9s2NqM/66b360153cd631723031573.jpg" alt="" />
                </div>
                <h3 className='text-center text-[20px] name font-semibold my-6 ' >Adro Sono</h3>
            </div>
            <div className='w-[450px] shadow-lg div-card1 card-div220 div-card rounded-md hover:text-green-500' >
                <div className='flex justify justify-self-center mt-6'>
                <img className='h-40 w-40 rounded-[400px]' src="https://i.ibb.co/5W2bW6fD/66b36001850221723031553.jpg" alt="" />
                </div>
               <h3 className='text-center text-[20px] name font-semibold my-6 ' >Libby Holmes</h3>
            </div>
            </div>
        </div>
        </div>
    );
};

export default Instructor;