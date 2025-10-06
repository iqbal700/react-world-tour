import React, { use } from 'react';

const User = ({fetchUsers}) => {
    const users = use(fetchUsers);
     const data = users.plants;
    return (
        <div>
            <h3>users : {data.length} </h3>
        </div>
    );
};

export default User;  