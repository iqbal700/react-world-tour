
import React, { use } from 'react';
import Plant from './Plant';

const Plants = ({fetchUse}) => {
    const users = use(fetchUse);
    const allPlants = users.plants;
    console.log(allPlants)

    return (
        <div> 
            <h3> hello : {} </h3>
            {
                allPlants.map(plant => <Plant key = {plant.id} plant = {plant}> </Plant>)
            }
        </div>
    );
};

export default Plants;       