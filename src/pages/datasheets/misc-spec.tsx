import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const MiscSpecPage = () => {
  const displayTitle = "Miscellaneous Specifications";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Miscellaneous Specifications</title>
        <meta name="description" content="Miscellaneous Specifications forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
      </Head>



      <main>
        <section className="relative h-[45vh] min-h-[350px] w-full mt-0 overflow-hidden flex items-center">
          <Image
            src={bannerImage}
            alt="Data Sheet Banner"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-[#071c2e]/80"></div>

          <div className="container mx-auto px-6 relative z-10 pt-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 leading-tight">
                {displayTitle}
              </h1>

              <nav className="flex items-center justify-center gap-3 text-white/80 text-xs md:text-sm font-bold uppercase tracking-[0.2em]">
                <Link href="/" className="hover:text-[#ff4d4d] transition-colors">Home</Link>
                <span className="text-[#ff4d4d]">--&gt;</span>
                <span className="text-white">Data Sheets</span>
                <span className="text-[#ff4d4d]">--&gt;</span>
                <span className="text-white">{displayTitle}</span>
              </nav>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-20 lg:py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-7xl mx-auto">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="static-datasheet-content"
              >
                <div dangerouslySetInnerHTML={{
                  __html: `
<div class="table-responsive">
  <table width="100%" class="table-bordered">
    <tbody>
    <tr>
      <th>MISC SPEC</th>
      <th>GRADE OR PROCESS</th>
      <th>DESCRIPTION</th>
    </tr>
    <tr>
      <td>100891976</td>
      <td>13-8Mo HT</td>
      <td>SCHLUMBERGER 13-8Mo Stainless Steel 190 KSI MIN Yield</td>
    </tr>
    <tr>
      <td>299-947-032</td>
      <td>9310</td>
      <td> </td>
    </tr>
    <tr>
      <td>299-947-036</td>
      <td>Nitralloy 135M</td>
      <td> </td>
    </tr>
    <tr>
      <td>299-947-083</td>
      <td>Nitralloy 135M</td>
      <td> </td>
    </tr>
    <tr>
      <td>CE 906 </td>
      <td>4330V</td>
      <td>BENDIX 4330 (V MOD) vanadium modified vacuum melted</td>
    </tr>
    <tr>
      <td>CPS 4911</td>
      <td>300M</td>
      <td>Curtis Wright 300M alloy steel bar and forgings</td>
    </tr>
    <tr>
      <td>EMS 56280</td>
      <td>9310</td>
      <td> </td>
    </tr>
    <tr>
      <td>EMS 96242 </td>
      <td>4330V</td>
      <td>AIR REASEARCH 4330 (V MOD) vanadium modified vacuum melted</td>
    </tr>
    <tr>
      <td>EMS 96247</td>
      <td>HP9-4-30</td>
      <td> </td>
    </tr>
    <tr>
      <td>FMS 1011</td>
      <td>D6AC</td>
      <td>GENERAL DYNAMICS D6AC FMS 1011; FMS 1011C AMD 1 requires C ( .42/.48) </td>
    </tr>
    <tr>
      <td>FMS 1012 </td>
      <td>4330M</td>
      <td>GENERAL DYNAMICS 4330 (V MOD) vanadium modified vacuum melted</td>
    </tr>
    <tr>
      <td>FMS 1111</td>
      <td>HY-180</td>
      <td>GENERAL DYNAMICS HY-180 </td>
    </tr>
    <tr>
      <td>GE B50TA314</td>
      <td>Nitralloy 135M</td>
      <td> </td>
    </tr>
    <tr>
      <td>GE B50TF95</td>
      <td>Marvac 250 (maraging)</td>
      <td> </td>
    </tr>
    <tr>
      <td>GE S-400</td>
      <td>CMTL</td>
      <td>Certified Materials Test Labs (CMTL)</td>
    </tr>
    <tr>
      <td>GE S-1000</td>
      <td>AQSR</td>
      <td>AVIATION QUALITY SYSTEM REQUIREMENTS</td>
    </tr>
    <tr>
      <td>GM 1010</td>
      <td>NDT</td>
      <td>4330M VAR Ultrasonic Inspect per GSS 16101D IAW GM1010B</td>
    </tr>
    <tr>
      <td>GM 1010 </td>
      <td>4330M</td>
      <td>GRUMMAN 4330 (V MOD) vanadium vacumm melted</td>
    </tr>
    <tr>
      <td>GM 1012 </td>
      <td>300M</td>
      <td>GRUMMAN 300M vacuum melted</td>
    </tr>
    <tr>
      <td>GM 1012</td>
      <td>D6AC</td>
      <td>GRUMMAN D6AC vacumm melted </td>
    </tr>
    <tr>
      <td>GSS 16101</td>
      <td>NDT</td>
      <td>4330M VAR Ultrasonic Inspect per GSS 16101D IAW GM1010B</td>
    </tr>
    <tr>
      <td>HMS 6-1080</td>
      <td>Marvac 250 (maraging)</td>
      <td> </td>
    </tr>
    <tr>
      <td>LCM05-2190</td>
      <td>D6AC</td>
      <td> </td>
    </tr>
    <tr>
      <td>MMS-2101</td>
      <td>HP9-4-20</td>
      <td> </td>
    </tr>
    <tr>
      <td>MMS-2102</td>
      <td>HP9-4-30</td>
      <td> </td>
    </tr>
    <tr>
      <td>MTL 1201</td>
      <td>300M</td>
      <td>MESSIER DOWTY 4340 Mod VAR</td>
    </tr>
    <tr>
      <td>QQ-S-766</td>
      <td> </td>
      <td>STEEL BARS, WIRE, SHAPES, AND FORGINGS, CORROSION RESISTING</td>
    </tr>
    <tr>
      <td>QQ-S-764</td>
      <td> </td>
      <td>STEEL, STAINLESS AND HEAT RESISTING, ALLOYS, PLATE, SHEET AND STRIP</td>
    </tr>
    <tr>
      <td>RMS 150</td>
      <td>PH 13-8 MO</td>
      <td>Rohr Inc (Goodrich) - Procurement Specification for PH 13-8 Mo</td>
    </tr>
    <tr>
      <td>SMS-119204 </td>
      <td>15-5PH</td>
      <td>15-5PH Corrosion resistant steel bars and forgings</td>
    </tr>
    <tr>
      <td>SMS-119205 </td>
      <td>15-5PH</td>
      <td>15-5PH Corrosion resistant sheet and plate</td>
    </tr>
    <tr>
      <td>SS 9702 </td>
      <td>4340V</td>
      <td>SISKORSKY 4340 (CEVM) alloy forged and machined parts </td>
    </tr>
    <tr>
      <td>SS 9705</td>
      <td>9310</td>
      <td>SISKORSKY alloy steel bar and forgings</td>
    </tr>
    <tr>
      <td>STM05-602</td>
      <td>PH 13-8 MO</td>
      <td>Lockheed (Georgia) spec</td>
    </tr>
    <tr>
      <td>T1037098 </td>
      <td>13-8Mo HT</td>
      <td>SCHLUMBERGER 13-8Mo Stainless Steel 190 KSI MIN Yield</td>
    </tr>
    <tr>
      <td>WS-412 </td>
      <td>4130-4145</td>
      <td>Weatherford 4130 – 4145 Steel - 110 ksi Min. Yield Strength</td>
    </tr>
    <tr>
      <td>WS-416 </td>
      <td>4130-4145</td>
      <td>Weatherford Cr-Mo Steel Bars and Tubulars – 95 ksi Min. Yield Strength</td>
    </tr>
    <tr>
      <td>WW-T-700/3F  </td>
      <td>2024</td>
      <td>2024 Alum Tube</td>
    </tr>
    <tr>
      <td>WW-T-700/7B  </td>
      <td>7075</td>
      <td>7075 Alum Tube</td>
    </tr>
  </tbody>
  </table>
</div><br>
<br>

          
        </div>
    
      
    </div>
  </div>` }} />
              </motion.div>
            </div>
          </div>
        </section>
      </main>



      <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;900&display=swap');
                
                body {
                    font-family: 'Poppins', sans-serif;
                    color: #333;
                }

                .static-datasheet-content h1, .static-datasheet-content h2, .static-datasheet-content h3, .static-datasheet-content h4 {
                    font-weight: 700;
                    text-transform: uppercase;
                    color: #071c2e;
                    margin-top: 2.5rem;
                    margin-bottom: 1.5rem;
                    position: relative;
                }
                .static-datasheet-content h1 { font-size: 2rem; }
                .static-datasheet-content h2 { font-size: 1.75rem; }
                .static-datasheet-content h3 { font-size: 1.5rem; }
                .static-datasheet-content h4 { font-size: 1.25rem; }

                .static-datasheet-content p {
                    margin-bottom: 1.5rem;
                    line-height: 1.8;
                    color: #555;
                }

                .static-datasheet-content table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 0.9rem;
                    background: white;
                    margin: 2rem 0;
                    box-shadow: 0 10px 30px rgba(7, 28, 46, 0.05);
                    border: 1px solid #ff4d4d;
                }
                .static-datasheet-content thead, 
                .static-datasheet-content th,
                .static-datasheet-content tr:first-child:has(td:nth-child(3)) td {
                    background: #ff4d4d !important;
                    color: white !important;
                    text-align: left;
                    padding: 1.25rem 1rem;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    border: 1px solid #ff4d4d;
                }
                .static-datasheet-content td {
                    padding: 1rem;
                    border: 1px solid #ff4d4d;
                    color: #444;
                    vertical-align: top;
                }
                .static-datasheet-content tr:nth-child(even) {
                    background-color: #fcfcfc;
                }
                .static-datasheet-content br {
                    display: block;
                    content: "";
                    margin-top: 4px;
                }

                @media (max-width: 768px) {
                    .static-datasheet-content table {
                        font-size: 0.8rem;
                    }
                    .static-datasheet-content th, .static-datasheet-content td {
                        padding: 0.75rem 0.5rem;
                    }
                }
            `}</style>
    </div>
  );
};

export default MiscSpecPage;
