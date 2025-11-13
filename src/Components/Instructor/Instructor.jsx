import React from 'react';
import "../Instructor/Instructor.css"
import { motion } from 'framer-motion';

const Instructor = () => {
    return (
        <div>
            <div className='mt-20'>
                <motion.h2 
                  className='text-center text-[50px] feed-title mt-8'
                  initial={{ opacity: 0, y: -30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  Our Awesome Mentors
                </motion.h2>
                <motion.p 
                  className='text-center text-[16px] text-gray-700 mt-5 feed-subtitle mb-10'
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  Learn from experienced professionals passionate about teaching. Get support from <br className='hidden2' /> experts. Empower your learning journey with mentorship that makes a difference!
                </motion.p>
                
                <div className='flex feed-div justify-around mb-5 box-border'>
                    <motion.div 
                      className='w-[450px] shadow-lg div-card1 div-card card-div220 rounded-md hover:text-green-500'
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      whileHover={{ y: -10 }}
                      viewport={{ once: true }}
                    >
                        <div className='flex justify justify-self-center mt-6'>
                            <img className='h-40 w-40 rounded-[400px]' src="https://i.ibb.co/6cjgPN26/66b36026266b11723031590.jpg" alt="" />
                        </div>
                        <h3 className='text-center text-[20px] name font-semibold my-6'>Henry Tucker</h3>
                    </motion.div>
                    
                    <motion.div 
                      className='w-[450px] shadow-lg div-card1 card-div220 div-card rounded-md hover:text-green-500'
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      whileHover={{ y: -10 }}
                      viewport={{ once: true }}
                    >
                        <div className='flex justify justify-self-center mt-6'>
                            <img className='h-40 w-40 rounded-[400px]' src="https://i.ibb.co/4R9s2NqM/66b360153cd631723031573.jpg" alt="" />
                        </div>
                        <h3 className='text-center text-[20px] name font-semibold my-6'>Adro Sono</h3>
                    </motion.div>
                    
                    <motion.div 
                      className='w-[450px] shadow-lg div-card1 card-div220 div-card rounded-md hover:text-green-500'
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                      whileHover={{ y: -10 }}
                      viewport={{ once: true }}
                    >
                        <div className='flex justify justify-self-center mt-6'>
                            <img className='h-40 w-40 rounded-[400px]' src="https://i.ibb.co/5W2bW6fD/66b36001850221723031553.jpg" alt="" />
                        </div>
                        <h3 className='text-center text-[20px] name font-semibold my-6'>Libby Holmes</h3>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Instructor;