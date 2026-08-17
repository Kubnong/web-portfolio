"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import 'swiper/css/autoplay';

const SwiperComponent = () => {
    return (
        <Swiper
            spaceBetween = {50}
            slidesPerView = {1}
            navigation = {true}
            pagination = {{clickable : true}}
            scrollbar = {{draggable : true}}
            className = 'w-[80%]'
            loop = {true}
            modules={[Pagination, Navigation, Autoplay]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
        >
            <SwiperSlide>
                <div className="flex flex-col lg:flex-row md:gap-y-0 bg-[#313131e3] items-center p-3 rounded-2xl border-2 border-[#dad4d4] justify-center h-145">               
                    <div className="w-[180px] md:w-[200px] lg:w-[300px]">
                        <Image
                            src="/Awards_kaset.png"
                            width={300}
                            height={100}
                            alt="Cert_kaset2565"
                        />
                    </div>
                    <div className="flex flex-col text-white items-center gap-3">
                        <div className="font-bold text-[30px]">
                            เหรียณเรียนดี
                        </div>
                        <div className="text-[20px]">
                            มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน
                        </div>
                        <div className="text-[18px]">
                            ประจำปีการศึกษา 2565
                        </div>
                        <div className="text-[18px] text-gray-500">
                            เหรียญที่มอบให้สำหรับนักศึกษาที่มีผลการเรียนเฉลี่ยสะสมใน 2 ภาคการศึกษาสูงกว่า 3.50 ขึ้นไป
                        </div>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="flex flex-col lg:flex-row bg-[#313131e3] items-center p-3 rounded-2xl border-2 border-[#dad4d4] justify-center gap-15 h-145">
                    <div className="w-[300px] md:w-[400px] lg:w-[600px]">
                        <Image
                            src="/Cert_kaset.jpg"
                            width={600}
                            height={100}
                            alt="Cert_Botnoi"
                        />
                    </div>
                    <div className="flex flex-col text-white items-center gap-2">
                        <div className="font-bold text-[30px]">
                            เกียรติบัตรรางวัลการเรียนดี
                        </div>
                        <div className="text-[20px]">
                            มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน
                        </div>
                        <div className="text-[18px]">
                            ประจำปีการศึกษา 2566
                        </div>
                        <div className="text-[18px] text-gray-500">
                            รางวัลสำหรับผู้ที่มีเกรดเฉลี่ยผลการเรียน 3.50 ขึ้นไป
                        </div>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="flex flex-col lg:flex-row bg-[#313131e3] items-center p-3 rounded-2xl border-2 border-[#dad4d4] justify-center gap-15 h-145">
                    <div className="w-[300px] md:w-[400px] lg:w-[600px]">
                        <Image
                            src="/Cert_kaset2.jpg"
                            width={600}
                            height={100}
                            alt="Cert_kaset2"
                        />
                    </div>
                    <div className="flex flex-col text-white items-center gap-2">
                        <div className="font-bold text-[30px]">
                            เกียรติบัตรรางวัลการเรียนดี
                        </div>
                        <div className="text-[20px]">
                            มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน
                        </div>
                        <div className="text-[18px]">
                            ประจำปีการศึกษา 2567
                        </div>
                        <div className="text-[18px] text-gray-500">
                            รางวัลสำหรับผู้ที่มีเกรดเฉลี่ยผลการเรียน 3.50 ขึ้นไป
                        </div>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="flex flex-col lg:flex-row bg-[#313131e3] items-center p-3 rounded-2xl border-2 border-[#dad4d4] justify-center gap-15 h-145">
                    <div className="w-[300px] md:w-[400px] lg:w-[600px]">
                        <Image
                            src="/AUCC_Award.png"
                            width={600}
                            height={425}
                            alt="AUCC_Award"
                        />
                    </div>
                    <div className="flex flex-col text-white items-center gap-2">
                        <div className="font-bold text-[30px]">
                            รางวัลการนำเสนอวิจัย AUCC 2026 ระดับดี (Good)
                        </div>
                        <div className="text-[20px]">
                            ระดับดี (Good)
                        </div>
                        <div className="text-[18px] text-gray-500">
                            รางวัลจากการนำเสนอผลงานวิจัยในการประชุมวิชาการระดับปริญญาตรีด้านคอมพิวเตอร์ภูมิภาคเอเชีย (AUCC)
                        </div>
                    </div>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className="flex flex-col lg:flex-row bg-[#313131e3] items-center p-3 rounded-2xl border-2 border-[#dad4d4] justify-center gap-15 h-145">
                    <div className="w-[300px] md:w-[400px] lg:w-[600px]">
                        <Image
                            src="/Gosoft_GenAICloud_Kiro_2ndPlace.png"
                            width={600}
                            height={425}
                            alt="Gosoft_GenAICloud_Kiro_2ndPlace"
                        />
                    </div>
                    <div className="flex flex-col text-white items-center gap-2">
                        <div className="font-bold text-[30px]">
                            Gosoft GenAI Cloud with Kiro
                        </div>
                        <div className="text-[20px]">
                            รางวัลรองชนะเลิศอันดับ 1
                        </div>
                        <div className="text-[18px] text-gray-500">
                            การแข่งขันพัฒนาแอปพลิเคชันด้วย GenAI Cloud ร่วมกับ Kiro จัดโดย Gosoft
                        </div>
                    </div>
                </div>
            </SwiperSlide>
        </Swiper>
    )
}

export default SwiperComponent