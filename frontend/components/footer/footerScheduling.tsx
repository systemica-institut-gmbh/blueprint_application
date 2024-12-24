import Image from "next/image"

const SchedulingFooter = () => {
    return (
        <footer className="auth-footer pt-8 interFonts overflow-hidden !border-0">
            <div className="wrap xl:pb-0 bottom-0 over w-full">
                <div className="footerContents flex items-center justify-center xs:mt-6 sm:mt-0 !pb-0">
                    <Image width={433} height={231} src={"/schedulingFooter.png"} alt="footerImg" />
                </div>
            </div>
        </footer>
    )
}

export default SchedulingFooter