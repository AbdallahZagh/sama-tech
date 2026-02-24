'use client';

import { Eye, Users } from 'lucide-react';

export default function MissionVision() {
  return (
    <section className="relative w-full pb-16 px-6 lg:px-12 bg-[#EFF4FF]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-5">
          
          {/* --- CARD 1: OUR MISSION --- */}
          <div className="group bg-white/50 rounded-[20px] border-2 border-white p-8 lg:p-10 hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-default">
            {/* Icon Bubble - Scales slightly on hover */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] flex items-center justify-center text-white mb-10 shadow-lg group-hover:scale-105 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
<g clipPath="url(#clip0_1546_11522)">
<path d="M15.7633 23.125C15.7633 22.1554 15.3781 21.2255 14.6925 20.5398C14.0068 19.8542 13.0769 19.469 12.1073 19.469C11.1377 19.469 10.2077 19.8542 9.52211 20.5398C8.83647 21.2255 8.45129 22.1554 8.45129 23.125M22.9293 20.411C22.9296 19.7241 22.7319 19.0516 22.36 18.4741C21.9881 17.8966 21.4577 17.4384 20.8323 17.1544C20.2068 16.8704 19.5128 16.7727 18.8332 16.8728C18.1536 16.9729 17.5173 17.2667 17.0003 17.719M1.07129 20.411C1.07102 19.7241 1.26865 19.0516 1.64055 18.4741C2.01244 17.8966 2.54285 17.4384 3.16831 17.1544C3.79377 16.8704 4.48781 16.7727 5.16739 16.8728C5.84696 16.9729 6.48331 17.2667 7.00029 17.719M12.0003 9.125C12.3943 9.125 12.7844 9.0474 13.1483 8.89664C13.5123 8.74587 13.843 8.5249 14.1216 8.24632M12.0003 9.125C11.2046 9.125 10.4416 8.80893 9.87897 8.24632M12.0003 9.125V11.375M14.1216 8.24632C14.4002 7.96774 14.6212 7.63703 14.7719 7.27305C14.9227 6.90907 15.0003 6.51897 15.0003 6.125M14.1216 8.24632L15.7123 9.837M15.0003 6.125C15.0003 5.73103 14.9227 5.34093 14.7719 4.97695C14.6212 4.61297 14.4002 4.28226 14.1216 4.00368M15.0003 6.125H17.2503M14.1216 4.00368C13.843 3.7251 13.5123 3.50413 13.1483 3.35336C12.7844 3.2026 12.3943 3.125 12.0003 3.125M14.1216 4.00368L15.7123 2.413M12.0003 3.125C11.2046 3.125 10.4416 3.44107 9.87897 4.00368M12.0003 3.125V0.875M9.87897 4.00368C9.31636 4.56629 9.00029 5.32935 9.00029 6.125M9.87897 4.00368L8.28829 2.413M9.00029 6.125C9.00029 6.92065 9.31636 7.68371 9.87897 8.24632M9.00029 6.125H6.75029M9.87897 8.24632L8.28829 9.837M11.5003 0.875H12.5003M15.3593 2.059L16.0663 2.766M17.2503 5.625V6.625M16.0663 9.484L15.3593 10.191M12.5003 11.375H11.5003M8.64129 10.191L7.93429 9.484M6.75029 6.625V5.625M7.93429 2.766L8.64129 2.059M12.1073 18.251C12.3782 18.251 12.6465 18.1976 12.8968 18.094C13.1471 17.9903 13.3745 17.8383 13.5661 17.6468C13.7576 17.4552 13.9096 17.2278 14.0133 16.9775C14.1169 16.7272 14.1703 16.4589 14.1703 16.188C14.1703 15.9171 14.1169 15.6488 14.0133 15.3985C13.9096 15.1482 13.7576 14.9208 13.5661 14.7292C13.3745 14.5377 13.1471 14.3857 12.8968 14.282C12.6465 14.1784 12.3782 14.125 12.1073 14.125C11.5601 14.125 11.0354 14.3424 10.6485 14.7292C10.2616 15.1161 10.0443 15.6409 10.0443 16.188C10.0443 16.7351 10.2616 17.2599 10.6485 17.6468C11.0354 18.0336 11.5601 18.251 12.1073 18.251ZM19.3533 15.644C19.8882 15.644 20.4013 15.4315 20.7795 15.0532C21.1578 14.675 21.3703 14.1619 21.3703 13.627C21.3703 13.0921 21.1578 12.579 20.7795 12.2008C20.4013 11.8225 19.8882 11.61 19.3533 11.61C18.8183 11.61 18.3053 11.8225 17.9271 12.2008C17.5488 12.579 17.3363 13.0921 17.3363 13.627C17.3363 14.1619 17.5488 14.675 17.9271 15.0532C18.3053 15.4315 18.8183 15.644 19.3533 15.644ZM4.64729 15.644C5.18223 15.644 5.69526 15.4315 6.07352 15.0532C6.45178 14.675 6.66429 14.1619 6.66429 13.627C6.66429 13.0921 6.45178 12.579 6.07352 12.2008C5.69526 11.8225 5.18223 11.61 4.64729 11.61C4.11235 11.61 3.59932 11.8225 3.22106 12.2008C2.84279 12.579 2.63029 13.0921 2.63029 13.627C2.63029 14.1619 2.84279 14.675 3.22106 15.0532C3.59932 15.4315 4.11235 15.644 4.64729 15.644Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
</g>
<defs>
<clipPath id="clip0_1546_11522">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>
</svg>
            </div>

            <h3 className="text-lg font-bold font-lato leading-7 text-[#0D4558] mb-2">
              Our Mission
            </h3>
            
            <p className="text-[#50717D] font-roboto">
              Our mission is to empower businesses and communities by providing cutting-edge, sustainable technology solutions that address the challenges of modern operations and environmental stewardship. We are committed to innovation, quality, and customer satisfaction, tailoring our services to meet the unique needs of our clients and pushing the boundaries of what’s possible in IT and technology integration.
            </p>
          </div>


          {/* --- CARD 2: OUR VISION --- */}
          <div className="group bg-white/50 rounded-[20px] border-2 border-white p-8 lg:p-10 hover:shadow-md transition-all duration-300 hover:-translate-y-1 cursor-default">
            {/* Icon Bubble - Scales slightly on hover */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#06B6D4] to-[#3B82F6] flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Eye size={24} />
            </div>

            <h3 className="text-lg font-bold font-lato leading-7 text-[#0D4558] mb-2">
              Our Vision
            </h3>
            
            <p className="text-[#50717D] font-roboto">
              To be at the forefront of technological innovation, driving global progress towards a more sustainable and efficient future. We envision a world where every organization, regardless of size, harnesses the power of advanced technology to optimize their operations, reduce their environmental impact, and achieve unprecedented levels of success.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}