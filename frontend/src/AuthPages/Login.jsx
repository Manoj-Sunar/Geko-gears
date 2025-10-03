import React, { useContext, useState } from 'react'
import InputField from '../Components/TextFieldComponent/InputField'
import Button from '../Components/Buttons/Button';
import { Link, useNavigate} from 'react-router';
import { Context } from '../StateManagement/ContextAPI';

const Login = () => {
    const{ loginUser, setLoginUser}=useContext(Context);
    const Navigation=useNavigate();
    const [userLoginInput, setUserLoginInput] = useState({
        email: '',
        password: '',
        remember: false,
    });

    const handleLoginForm = (e) => {
        e.preventDefault();
       localStorage.setItem('loginUser',JSON.stringify(userLoginInput));
       Navigation("/product-page");
       setLoginUser(userLoginInput);
       
    }


    return (
        <div className='md:mt-28 md:px-25 mt-40 md:py-20 flex flex-col md:flex-row px-5 py-10 gap-y-10'>
            <div className='flex flex-col items-start md:border-r md:border-gray-200 md:w-[50%] gap-y-2 md:p-10'>
                <h1 className='text-[#000000] font-medium text-3xl'>Login</h1>
                <form onSubmit={handleLoginForm} className='w-full flex flex-col justify-center gap-y-3'>
                    <InputField label={"Email"} name={'email'} value={userLoginInput.email} placeholder={'Email'} setState={setUserLoginInput} />
                    <InputField label={"Password"} name={'password'} value={userLoginInput.password} placeholder={'Password'} setState={setUserLoginInput} />

                    <div className='flex items-center justify-between'>
                        <div className={`flex items-center gap-2`}>
                            <input type="checkbox" className='cursor-pointer  border' onChange={(e) => setUserLoginInput(prev => ({
                                ...prev,
                                remember: e.target.checked,
                            }))} />
                            <span className='text-[#1E1E1E]'>Remember me</span>
                        </div>
                        <p className='text-[#1E1E1E]'>Forgot Password ?</p>
                    </div>

                    <Button type={'Submit'} text={'Login'} />
                </form>
            </div>



            <div className='flex flex-col items-start justify-end gap-y-10 md:border-l md:border-gray-200 md:w-[50%] md:p-10'>
                <div className='flex flex-col items-start md:gap-y-3 gap-y-2 justify-center'>
                    <span className='md:text-start text-center  w-full text-shadow-xs text-[#1e1e1e]'>New To Gecko Gears</span>
                    <h1 className='text-[#1e1e1e] md:font-light text-medium text-shadow-xs text-2xl md:text-3xl '>Get 15% off on your First order</h1>
                    <div className='flex flex-col gap-1 md:text-[16px] text-[13px]'>
                        <p>If you haven’t registered as a member, register here</p>
                        <p>If you register as a member you can get up to 15% off on your first order</p>
                    </div>
                </div>


                <Link to={"/register-page"} className='w-full'>
                    <Button type={'button'} text={'Register'} width={"w-full"} color={"text-[#2C2C2C]"} bgColor={"bg-[#FEF9E6]"} borderColor={"border-[#F9C301]"} />
                </Link>

            </div>


        </div>
    )
}

export default Login