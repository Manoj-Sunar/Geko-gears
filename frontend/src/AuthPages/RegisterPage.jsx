import React, { useContext, useState } from 'react'
import LabelInputField from '../Components/TextFieldComponent/LabelInputField'
import Button from '../Components/Buttons/Button';
import { Link } from "react-router";
import { Context } from '../StateManagement/ContextAPI';



const RegisterPage = () => {

  const {userData,setUserData}=useContext(Context);

  const [registerNewUser, setRegisterNewUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
  });


  const handleFormSubmit = (e) => {
    e.preventDefault();
    const existingUsers=userData;
    const updatedUserData=[...existingUsers,registerNewUser];
    localStorage.setItem('users',JSON.stringify(updatedUserData));
    setUserData(updatedUserData);
  }

  return (
    <div className='md:mt-28 mt-40 md:px-25 md:py-10 p-5'>
      <div className='shadow-md p-5 md:py-10 md:w-[50%] rounded-md m-auto'>
        <h1 className='text-[#303030] font-bold md:text-2xl text-xl'>Create Account</h1>
        <form onSubmit={handleFormSubmit} className='flex flex-col w-full  p-2 gap-y-2'>
          <div className='flex flex-col md:flex-row items-center md:gap-4'>
            <LabelInputField label={'First Name'} name={'firstName'} value={registerNewUser.firstName} setState={setRegisterNewUser} />
            <LabelInputField label={'Last Name'} name={'lastName'} value={registerNewUser.lastName} setState={setRegisterNewUser} />
          </div>
          <LabelInputField label={'Email'} name={'email'} value={registerNewUser.email} setState={setRegisterNewUser} />
          <LabelInputField label={'Phone Number'} name={'phoneNumber'} value={registerNewUser.phoneNumber} setState={setRegisterNewUser} />
          <LabelInputField label={'Password'} name={'password'} value={registerNewUser.password} setState={setRegisterNewUser} />
          <LabelInputField label={'Confirm Password'} name={'confirmPassword'} value={registerNewUser.confirmPassword} setState={setRegisterNewUser} />
          <Button type={'submit'} text={'Register Now'} color={"text-[#1E1E1E]"} />
          <Link className='text-center flex items-center justify-center gap-x-1' to={"/login-page"}><span className='text-[#333333]'>Already have an accout?</span><span className='text-[#1E1E1E] font-medium border-b-2'>Login Now</span></Link>

        </form>
      </div>
    </div>
  )
}

export default RegisterPage