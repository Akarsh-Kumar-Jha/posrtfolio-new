'use client'
import React from 'react'
import { IconType } from "react-icons";

function TechShow({ icon, name, iconColor, link }: { icon: IconType, name: string, iconColor: string, link: string }) {
    const Icon = icon;
    return (
        <button 
            onClick={() => window.open(link, "_blank")} 
            className='bg-card border-2 mx-0.5 my-0.5 cursor-pointer hover:scale-95 hover:bg-card/90 border-border px-2 py-0.5 md:px-2.5 md:py-1 desktop:px-3.5 desktop:py-1.5 rounded-xl inline-flex flex-row justify-center items-center gap-x-1.5 desktop:gap-x-2 transition-transform duration-100 align-middle'
        >
            <Icon style={{ color: iconColor }} className="text-xs md:text-sm desktop:text-base shrink-0" />
            <h2 className='text-[11px] md:text-xs desktop:text-sm font-semibold text-foreground whitespace-nowrap'>{name}</h2>
        </button>
    )
}

export default TechShow;
