import React from 'react';
import "../Feedback/Feedback.css"
const Feedback = () => {
    return (
        <div>
            <h2 className='text-center text-[50px] feed-title mt-8'>What our students say about us</h2>
            <p className='text-center text-[18px] mt-5 feed-subtitle mb-10'>Hear from those who’ve experienced our courses firsthand. Discover how our platform <br className='hidden'></br> has transformed their learning journeys. Join the community of satisfied learners today!</p>
            <div className='flex feed-div justify-around mb-5 box-border'>

            <div className='border card-div border-gray-500 w-[450px] shadow-lg rounded-md' >
                <div className='flex justify justify-self-center mt-4'>
                <img className='h-20 w-20 rounded-4xl border-4 border-gray-500' src="https://i.ibb.co/SDmPkFHF/Bechtel-Profile-Square.jpg" alt="" />
                </div>
                <p className='text-center text-[16px] font-medium p-2'>The Web Development course was a game-changer! The lessons were structured in a way that made complex concepts easy to grasp. I now have the confidence to build my own websites!</p>
                <h4 className='text-center text-green-400 text-[20px] font-semibold' >Alex R</h4>
                <p className='text-center text-[16px] mb-4 '>Student of Web Development</p>
            </div>


            <div className='border card-div border-gray-500 w-[450px] shadow-lg rounded-md' >
                <div className='flex justify justify-self-center mt-4'>
                <img className='h-20 w-20 rounded-4xl border-4 border-gray-500' src="https://i.ibb.co/pvLgmNzn/photo-1438761681033-6461ffad8d80.jpg" alt="" />
                </div>
                <p className='text-center text-[16px] font-medium p-3'>This UI/UX courses completely transformed my approach to design! The hands-on projects and expect guidance helped me build a solid portfolio, and now I feel confident in my skills.</p>
                <h4 className='text-center text-green-400 text-[20px] font-semibold' >Alexa </h4>
                <p className='text-center text-[16px] mb-4 '>Student of UI/UX</p>
            </div>




            <div className='border card-div border-gray-500 w-[450px] shadow-lg rounded-md' >
                <div className='flex justify justify-self-center mt-4'>
                <img className='h-20 w-20 rounded-4xl border-4 border-gray-500' src="https://i.ibb.co/VcLccDmX/photo-1535713875002-d1d0cf377fde.jpg" alt="" />
                </div>
                <p className='text-center text-[16px] font-medium p-3'>I'm now confident in my ability to create stunning visual designs. The course was engaging, and the instructor's feedback really pushed me to improve my work.</p>
                <h4 className='text-center text-green-400 text-[20px] font-semibold' >Nitor Pax</h4>
                <p className='text-center text-[16px] mb-4 '>Student of Graphics</p>
            </div>




           


            </div>





        </div>
    );
};

export default Feedback;