import React from 'react'
import ButtonComp from '../components/ButtonComp'

const Home = () => {
    return (
        <>
            <div className='w-full bg-[#37353E]'>
                {/* ************************** Size: sm ****************** */}
                <h1 className='text-4xl text-amber-50 text-center'>Size: Small</h1>
                <div className='h-[300px] flex justify-around items-center'>
                    <ButtonComp variant="primary" size="sm">variant: primary</ButtonComp>
                    <ButtonComp variant="secondary" size="sm">variant: secondary</ButtonComp>
                    <ButtonComp variant="danger" size="sm">variant: danger</ButtonComp>
                    <ButtonComp variant="outline" size="sm">variant: outline</ButtonComp>
                </div>
                {/* ************************** Size: md ****************** */}
                <h1 className='text-4xl text-amber-50 text-center'>Size: Medium</h1>
                <div className='h-[300px] flex justify-around items-center'>
                    <ButtonComp variant="primary" size="md">variant: primary</ButtonComp>
                    <ButtonComp variant="secondary" size="md">variant: secondary</ButtonComp>
                    <ButtonComp variant="danger" size="md">variant: danger</ButtonComp>
                    <ButtonComp variant="outline" size="md">variant: outline</ButtonComp>
                </div>
                {/* ************************** Size: lg ****************** */}
                <h1 className='text-4xl text-amber-50 text-center'>Size: Large</h1>
                <div className='h-[300px] flex justify-around items-center'>
                    <ButtonComp variant="primary" size="lg">variant: primary</ButtonComp>
                    <ButtonComp variant="secondary" size="lg">variant: secondary</ButtonComp>
                    <ButtonComp variant="danger" size="lg">variant: danger</ButtonComp>
                    <ButtonComp variant="outline" size="lg">variant: outline</ButtonComp>
                    <ButtonComp variant="alu" size="lg">alu</ButtonComp>
                </div>
                
            </div>
        </>
    )
}

export default Home