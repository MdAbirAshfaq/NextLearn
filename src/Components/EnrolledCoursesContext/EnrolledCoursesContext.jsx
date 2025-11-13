import React, { createContext, useState, useEffect } from 'react';

import { useAuthState } from 'react-firebase-hooks/auth';
import { auth } from '../../Firebase/Firebase.config';

export const EnrolledCoursesContext = createContext();

export const EnrolledCoursesProvider = ({ children }) => {
    const [user] = useAuthState(auth);
    const [enrolledCourses, setEnrolledCourses] = useState([]);

    useEffect(() => {
        if (user) {
            const saved = localStorage.getItem(`enrolledCourses_${user.uid}`);
            if (saved) {
                setEnrolledCourses(JSON.parse(saved));
            }
        } else {
            setEnrolledCourses([]);
        }
    }, [user]);

    useEffect(() => {
        if (user) {
            localStorage.setItem(`enrolledCourses_${user.uid}`, JSON.stringify(enrolledCourses));
        }
    }, [enrolledCourses, user]);

    const enrollCourse = (course) => {
        const isAlreadyEnrolled = enrolledCourses.some(c => c.id === course.id);
        if (!isAlreadyEnrolled) {
            setEnrolledCourses([...enrolledCourses, course]);
            return true;
        }
        return false;
    };
    return (
        <EnrolledCoursesContext.Provider value={{ enrolledCourses, enrollCourse }}>
            {children}
        </EnrolledCoursesContext.Provider>
    );
};