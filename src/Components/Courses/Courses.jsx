import React, { Suspense } from 'react';
import { useLoaderData } from 'react-router';
import Course from '../Course/Course';
import "../Courses/Courses.css"
const Courses = () => {
    const data = useLoaderData();
    return (
        <div>
           <h1 className='text-green-400 font-bold  text-[42px] text-center pt-[50px]' >Our All Courses</h1>
            <p className='text-[#627382] text-[16px] text-center pb-[50px]' >Explore All Course on the Market developed by us. We Care for Millions</p>
        <div className='grid grid-cols-4 grid-div1 grid-div mb-[50px] '>
            <Suspense fallback={"loading...."} >
                {
                    data.map((dataDetails) => <Course dataDetails={dataDetails} key={dataDetails.id} ></Course> )
                }
            </Suspense>
        </div>
                </div>
    );
};

export default Courses;