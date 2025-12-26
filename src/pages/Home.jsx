import React from 'react';
import Banner from '../components/Banner';
import BestDoctors from '../components/BestDoctors';
import Service from '../components/Service';


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <BestDoctors></BestDoctors>
            <Service></Service>
        </div>
    );
};

export default Home;