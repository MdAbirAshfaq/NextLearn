import React from 'react';
import "../ChooseUs/ChooseUs.css"
import { motion } from 'framer-motion';

const ChooseUS = () => {
    return (
        <div className='mb-10'>
            <motion.h1 
              className='text-[45px] text-center font-semibold my-10 title3'
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Why Choose <span className='text-green-400'>NextLearn</span>
            </motion.h1>
            
            <div className='flex flex2-div justify-around'>
                <motion.div 
                  className='shadow-md CU-div rounded-2xl card-div220'
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                    <img src="https://i.ibb.co/GvK4ZnyT/1.png" alt="" />
                    <h3 className='text-[32px] mt-12 text-center info1'>24/7 support</h3>
                    <p className='text-[22px] info2 mt-2 text-center'>Chat with Us</p>
                </motion.div>
                
                <motion.div 
                  className='shadow-md CU-div rounded-2xl card-div220'
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                    <img src="https://i.ibb.co/7x0hGjhs/2.png" alt="" />
                    <h3 className='info1 text-[32px] mt-12 text-center'>up to date <br /> technology</h3>
                    <p className='info2 text-[22px] my-2 text-center'>Implemented</p>
                </motion.div>
                
                <motion.div 
                  className='shadow-md CU-div rounded-2xl card-div220'
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                    <img src="https://i.ibb.co/cKCMq4R7/3.png" alt="" />
                    <h3 className='text-[32px] info1 mt-12 text-center'>10+ years <br /> experienced</h3>
                    <p className='text-[22px] info2 mt-2 text-center'>Team of dedicated experts</p>
                </motion.div>
                
                <motion.div 
                  className='shadow-md CU-div rounded-2xl card-div220'
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                  viewport={{ once: true }}
                >
                    <img src="https://i.ibb.co/Z6wTzsmc/4.png" alt="" />
                    <h3 className='text-[32px] info1 mt-12 text-center'>Simple minded <br /> Operation</h3>
                    <p className='text-[22px] info2 my-2 text-center'>Easy to operate</p>
                </motion.div>
            </div>
        </div>
    );
};

export default ChooseUS;