import React, { useContext } from "react";
import "../Course/Course.css";
import { toast } from "react-toastify";
import { EnrolledCoursesContext } from "../EnrolledCoursesContext/EnrolledCoursesContext";
const Course = ({ dataDetails }) => {
  const { id, image, courseName, courseTag, duration, rating, price } = dataDetails;
  const { enrollCourse } = useContext(EnrolledCoursesContext);

  const handleEnroll = () => {
    const success = enrollCourse(dataDetails);
    if (success) {
      toast.success(`Successfully enrolled in ${courseName}!`);
      // Close the modal
      document.getElementById(`course_modal_${id}`).checked = false;
    } else {
      toast.info('You are already enrolled in this course!');
    }
  };

  return (
    <div>
      {/* Course Card */}
      <div className="card bg-base-100 w-[350px] course-div1 course-div2 m-auto mt-[50px] h-[380px] card-div220 shadow-lg">
        <figure>
          <img className="rounded-lg mt-[30px]" src={image} alt={courseName} />
        </figure>
        <div className="card-body">
          <h2>{courseTag}</h2>

          {/* Label opens modal when clicked */}
          <label
            htmlFor={`course_modal_${id}`}
            className="card-title hover:text-green-500 cursor-pointer"
          >
            {courseName}
          </label>

          <div className="card-actions justify-between">
            <div className="text-[15px] font-semibold text-orange-400">
              <i className="fa-solid fa-star"></i> {rating}
            </div>
            <div className="text-[15px] font-semibold text-blue-500">
              <i className="fa-solid fa-clock"></i> {duration}
            </div>
          </div>
          <div>
            <p className="text-center text-[18px] border-t border-gray-300 font-semibold">
              Price: ${price}
            </p>
          </div>
        </div>
      </div>

      {/* DaisyUI Modal */}
      <input type="checkbox" id={`course_modal_${id}`} className="modal-toggle" />
      <div className="modal" role="dialog">
        <div className="modal-box">
          <h3 className="text-lg font-bold">{courseName}</h3>
          <button onClick={handleEnroll} className="py-4 btn btn-outline btn-success m-auto">
            Enroll Now
          </button>
        </div>
        <label className="modal-backdrop" htmlFor={`course_modal_${id}`}>
          Close
        </label>
      </div>
    </div>
  );
};

export default Course;