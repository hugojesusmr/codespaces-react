import {useEffect, useState} from 'react'
import './APIFetch.css'
const APIFetch = () => {
    const[users, setUser] = useState([]);

    const getUsers = async() => {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        setUser(data);
    }

    useEffect(()=>{
        getUsers();
    },[])

   const HTMLUsers = users.map((user) => {
        return (
            <div key={user.id} className="user-box">
            <h3>{user.name}</h3>
            </div>
        );
    });

    return (
    <div>
        <div className="flex-container">{HTMLUsers}</div>
    </div>
    );
}

export default APIFetch;