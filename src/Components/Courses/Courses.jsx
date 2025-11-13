import React, { Suspense } from 'react';
import { useLoaderData } from 'react-router';
import Course from '../Course/Course';

const Courses = () => {
    const data = useLoaderData();
    return (
        <div className='grid grid-cols-4'>
            <Suspense fallback={"loading...."} >
                {
                    data.map((dataDetails) => <Course dataDetails={dataDetails} key={dataDetails.id} ></Course> )
                }
            </Suspense>
        </div>
    );
};

export default Courses;