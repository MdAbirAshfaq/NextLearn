import React from 'react';
import { Navigate, useLocation } from 'react-router';
import { auth } from '../../Firebase/Firebase.config';
import { useAuthState } from 'react-firebase-hooks/auth';

const PrivateRoute = ({ children }) => {
    const [user, loading] = useAuthState(auth);
    const location = useLocation();

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    if (user) {
        return children;
    }

    return <Navigate to="/Login" state={{ from: location }} replace />;
};

export default PrivateRoute;