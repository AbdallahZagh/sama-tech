import { SendHorizonal } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const CTA = () => {
  return (

    <div className="relative z-50 w-full font-roboto rounded-[36px] bg-linear-180 from-[#FFFFFF] to-[#EEF3FE] overflow-hidden shadow-sm border border-slate-100 p-8 lg:p-24 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8">
            
    {/* Background Grid Pattern (Optional subtle decoration) */}
<Image src="/about-imgs/why-us-cta.png" alt="Why Us" width={1000} height={1000} className='w-full absolute left-0 -bottom-60 opacity-25' />
    {/* <div className="absolute inset-0 bg-[linear-gradient(rgba(28,156,189,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(28,156,189,0.03)_1px,transparent_1px)] bg-[size:40px_40px] opacity-100 pointer-events-none" /> */}

    {/* Left Side: Text & Button */}
    <div className="relative z-10 flex flex-col items-start gap-8 max-w-2xl">
        <h2 className="text-3xl md:text-5xl font-lato font-bold text-[#0A3645]">
           Ready to Build Your IoT Solution?
        </h2>
        
        <Link href="/contact" className="inline-flex items-center text-sm gap-2 pl-1 pr-6 py-1 rounded-full bg-[#E3E8EF] text-[#364253] hover:bg-[#0A3645] hover:text-white transition-all duration-300 group">
            <div className="w-11 h-11 rounded-full bg-[#364253] group-hover:bg-white flex items-center justify-center text-white group-hover:text-[#0A3645] transition-colors">
                <SendHorizonal size={18} />
            </div>
            <span>Contact Us</span>
        </Link>
    </div>

    {/* Right Side: Small Text Block */}
    <div className="relative z-10 text-left text-sm w-full lg:w-auto mt-6 lg:mt-0 text-[#0A3645] font-semibold">
        <h4 className="mb-1">
            Smart IoT Solutions for Every Environment
        </h4>
        <p className="">
            We analyze your needs and deliver scalable, reliable IoT solutions tailored to your project.
        </p>
    </div>

</div>
  )
}

export default CTA