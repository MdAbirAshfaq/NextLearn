import React from 'react';
import Banner from '../Banner/Banner';
import Badge from '../Badge/Badge';
import Feedback from '../Feedback/Feedback';
import Instructor from '../Instructor/Instructor';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Badge></Badge>
            <Instructor></Instructor>
            <Feedback></Feedback>
        </div>
    );
};

export default Home;