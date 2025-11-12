import React from 'react';
import Banner from '../Banner/Banner';
import Badge from '../Badge/Badge';
import Feedback from '../Feedback/Feedback';
import Instructor from '../Instructor/Instructor';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Instructor></Instructor>
            <Feedback></Feedback>
            <Badge></Badge>
        </div>
    );
};

export default Home;