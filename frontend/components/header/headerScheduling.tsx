import Image from "next/image"
import Link from "next/link"

const SchedulingHeader = () => {
    return (
        <div className="d-header-wrap">
            <header className={`d-header-landing clearfix fade-in`}>
                <div className="wrap flex h-52 items-center justify-center">
                    <Link href={"/"}>
                        <Image src={"/logo.png"} width={67} height={20} alt="logo" />
                    </Link>
                </div>
            </header>
        </div>
    )
}
export default SchedulingHeader