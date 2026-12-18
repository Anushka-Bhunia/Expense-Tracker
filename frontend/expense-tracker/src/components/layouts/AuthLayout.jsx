import React from 'react'
import CARD_2 from "../../assets/images/card2.png";

const AuthLayout = ({ children }) => {
    return (
        <div className='flex'>
            <div className='w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12'>
                <h2 className='text-lg font-medium text-black'>Expense Tracker</h2>
                {children}
            </div>

            <div className='hidden md:block w-[60vw] h-screen relative overflow-hidden'>
                <div className='' />
                <div className='' />
                <div className='' />
                <div className='' />

                <img
                    src={CARD_2}
                    className='w-full h-full object-cover absolute inset-0'
                />    
            </div>
        </div>
    )
}

export default AuthLayout
