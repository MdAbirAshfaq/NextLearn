import React, { Suspense } from 'react';
import { useLoaderData } from 'react-router';
import Course from '../Course/Course';
import "../Courses/Courses.css"
const Courses = () => {
    const data = useLoaderData();
    return (
        <div className='grid grid-cols-4 grid-div1 grid-div mb-[50px]'>
            <Suspense fallback={"loading...."} >
                {
                    data.map((dataDetails) => <Course dataDetails={dataDetails} key={dataDetails.id} ></Course> )
                }
            </Suspense>
        </div>
    );
};

export default Courses;