import React from 'react';
import "../Course/Course.css"
const Course = ({dataDetails}) => {
    console.log(dataDetails)

    const {id, image, courseName, courseTag, duration, rating, price} = dataDetails
    return (
        <div>
            <div className="card bg-base-100 w-[350px] course-div1 course-div2 m-auto mt-[50px] mb-[50px] h-[380px] shadow-lg ">
  <figure>
    <img className='rounded-lg mt-[30px]'
      src={dataDetails.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2>{dataDetails.courseTag}</h2>
    <h2 className="card-title hover:text-green-500 cursor-pointer">{dataDetails.courseName}</h2>
    <div className="card-actions justify-between">
      <div className=" text-[15px] font-semibold text-orange-400 "><i class="fa-solid fa-star"></i>{dataDetails.rating}</div>
      <div className="text-[15px] font-semibold text-blue-500"><i class="fa-solid fa-clock"></i>{dataDetails.duration}</div>
    </div>
    <div>
        <p className='text-center text-[18px] border-t border-gray-300 font-semibold' >Price: ${dataDetails.price}</p>
    </div>
  </div>
</div>
        </div>
    );
};

export default Course;