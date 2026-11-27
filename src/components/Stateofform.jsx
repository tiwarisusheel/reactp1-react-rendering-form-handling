import React, { useState } from "react";

const Stateofform = () => {

   const [formData, setFormData] = useState({});
  // const [formData, setFormData] = useState({
  //   name:"",
  //   email:"",
  //   password:"",
  //   });

  // const [name, setName] = useState("");
  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  const handleChange = (e)=> {
    let {name, value} = e.target;
    setFormData({...formData, [name]: value});
    // setFormData({...formData, [e.target.name]: e.target.value})
  }

  console.log("formData:",formData);
  return (
    <div className="bg-amber-300 flex flex-col w-[30%] gap-2">
      <h1>Input handling three approches :-</h1>
      <ul className="list-disc pl-5">
        <li>brute force:- Jitne Input utni state.</li>
        <li>better:- UseState me object ka use karo.</li>
        <li>optimized:- </li>
      </ul>
      <input
      onChange={handleChange} 
      // onChange={(e)=>{setFormData({...formData, name: e.target.value})}} 
      // onChange={(e)=>{setName(e.target.value)}}
      name="name"
      className="border" 
      type="text" 
      placeholder="name" 
      />
      <input 
      onChange={handleChange} 
      // onChange={(e)=>{setFormData({...formData, email: e.target.value})}} 
      // onChange={(e)=>{setEmail(e.target.value)}}
      name="email"
      className="border" 
      type="text" 
      placeholder="email" 
      />
      <input 
      onChange={handleChange} 
      // onChange={(e)=>{setFormData({...formData, password: e.target.value})}} 
      // onChange={(e)=>{setPassword(e.target.value)}}
      name="password"
      className="border" 
      type="text" 
      placeholder="password" 
      />
      <button className="border" >Submit</button>
      <h1>Name: {formData.name}</h1>
      <h1>Email: {formData.email}</h1>
      <h1>Password: {formData.password}</h1>
    </div>
  );
};

export default Stateofform;
