import React from 'react';
import "../Banner/Banner.css"
import { motion } from 'framer-motion';

const Banner = () => {
  return (
    <div className='flex main-div justify-around w-11/12 m-auto mt-[5px] mb-[5px]'>
        <motion.div 
          className='content-center'
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
            <h3 className='text-[50px] title title1'>Expand Your Skills Globally, Anytime, Anywhere</h3>
            <p className='text-[16px] subtitle'>Choose from 2000 online video courses with new additions published every month.<br className='hidden'></br> Be the member of the best online platform for learning the international grade skills.</p>
        </motion.div>
        <motion.img 
          className='h-[440px] rounded-sm img' 
          src="https://i.ibb.co.com/BVGq7LSr/istockphoto-1751224125-2048x2048.jpg" 
          alt=""
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        />
    </div>
  );
};

export default Banner;