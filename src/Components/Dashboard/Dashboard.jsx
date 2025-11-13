import React from 'react';
import { Link } from 'react-router';
import AddCourse from '../../Pages/AddCourse/AddCourse';
import "../Dashboard/Dashboard.css"
const Dashboard = () => {
    return (
        <div className='w-1/2 m-auto dash-div dash-div2'>
            <div className='flex justify-between dash-div1 dash-div2 mt-5 mb-6 '>
                <div className='border w-54 h-47 content-center border-gray-500 rounded-lg p-5'>
                    <div className='text-center my-3'>
                    <i className='' class="fa-solid fa-check fa-2xl"></i>
                    </div>
                     <Link to={`/MyCourse`} ><p className='text-center text-2xl hover:text-green-400'>My enrolled <br /> course</p></Link>
                </div>
                <div className='border w-54 h-47 content-center border-gray-500 rounded-lg p-5'>
                    <div className='text-center my-3'>
                        <i class="fa-solid fa-plus fa-2xl"></i>
                    </div>
                    <Link to={`/AddCourse`}><p className='text-center text-2xl hover:text-green-400'>Add course</p></Link>
                </div>
                <div className='border w-54 h-47 content-center border-gray-500 rounded-lg p-5'>
                    <div className='text-center my-3'>
                        <i class="fa-solid fa-address-book fa-2xl"></i>
                    </div> 
                    <Link to={`/AddedCourse`} ><p className='text-center text-2xl hover:text-green-400'>My added <br /> course</p></Link>
                </div>
    
            </div>
        </div>
    );
};

export default Dashboard;