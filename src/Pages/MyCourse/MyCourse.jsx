import React, { useContext } from 'react';
import { EnrolledCoursesContext } from '../../Components/EnrolledCoursesContext/EnrolledCoursesContext';
import { Link } from 'react-router';


const MyCourse = () => {
    const { enrolledCourses } = useContext(EnrolledCoursesContext);

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold text-center mb-8">My Enrolled Courses</h1>
            
            {enrolledCourses.length === 0 ? (
                <div className="text-center text-gray-500 mt-10">
                    <p className="text-xl">No courses enrolled yet!</p>
                    <p className="mt-2">Start learning by enrolling in a course.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {enrolledCourses.map((course) => (
                        <div key={course.id} className="card bg-base-100 shadow-lg">
                            <figure>
                                <img className="rounded-lg mt-4" src={course.image} alt={course.courseName} />
                            </figure>
                            <div className="card-body">
                                <h2 className="text-sm text-gray-500">{course.courseTag}</h2>
                                <h3 className="card-title text-lg">{course.courseName}</h3>
                                
                                <div className="card-actions justify-between mt-2">
                                    <div className="text-sm font-semibold text-orange-400">
                                        <i className="fa-solid fa-star"></i> {course.rating}
                                    </div>
                                    <div className="text-sm font-semibold text-blue-500">
                                        <i className="fa-solid fa-clock"></i> {course.duration}
                                    </div>
                                </div>
                                
                                <div className="border-t border-gray-300 mt-3 pt-3">
                                    <p className="text-center text-lg font-semibold">
                                        Price: ${course.price}
                                    </p>
                                    <Link to={"/"} ><button className="btn btn-primary w-full mt-3">
                                        Continue Learning
                                    </button></Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyCourse;