"use client";

import Image from "next/image"
import Link from "next/link"

/**
 * SchedulingHeader component renders the header section with a logo and a link to the homepage.
 * 
 * @returns {JSX.Element} The rendered header with logo and link.
 */
const SchedulingHeader = () => {
    return (
        <div className="d-header-wrap !absolute">
            <header className={`d-header-landing !absolute clearfix fade-in`}>
                <div className="wrap flex h-52px items-center justify-center">
                    <Link href={"/"}>
                        <Image src={"/logo.png"} width={67} height={20} alt="logo" />
                    </Link>
                </div>
            </header>
        </div>
    )
}

export default SchedulingHeader;
