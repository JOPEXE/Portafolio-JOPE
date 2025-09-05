"use client"

import Image from 'next/image'
import React from 'react'

const CircleImage = () => {
    return (
        <div className="bottom-0 right-0 hidden md:inline-block md:absolute">
            <Image src="/circles.png" width="300" height="200" className="w-full h-full " alt="Particles " />
        </div>

    );
}

export default CircleImage;