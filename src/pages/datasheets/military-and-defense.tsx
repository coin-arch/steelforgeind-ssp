import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const MilitaryAndDefensePage = () => {
  const displayTitle = "MILITARY AND DEFENSE SPEC (MIL)";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>MILITARY AND DEFENSE SPEC (MIL)</title>
        <meta name="description" content="MILITARY AND DEFENSE SPEC (MIL) forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
        <th>MIL SPEC</th>
        <th>ALLOY</th>
        <th>AEROSPACE MILITARY AND DEFENSE COMPONENTS MATERIAL SPECIFICATIONS</th>
      </tr>
      <tr>
        <td>MIL-S-18729</a></td>
        <td>4130</a></td>
        <td>STEEL PLATE, SHEET, AND STRIP, ALLOY, 4130, AIRCRAFT QUALITY (S/S BY SAE-AMS6350, SAE-AMS6351 OR SAE-AMS6345</a></td>
      </tr>
      <tr>
        <td>MIL-S-46850</a></td>
        <td>Maraging 300</a></td>
        <td>STEEL: BAR, PLATE, SHEET, STRIP, FORGINGS, AND EXTRUSIONS, 18 PERCENT NICKEL ALLOY, MARAGING, 200 KSI, 250 KSI, 300 KSI, AND 350 KSI, HIGH QUALITY</a></td>
      </tr>
      <tr>
        <td>MIL-S-5000</a></td>
        <td>4340</a></td>
        <td>STEEL, CHROME-NICKEL-MOLYBDENUM (4340) BARS, AND FORGING STOCK (S/S BY SAE-AMS-S-5000)</a></td>
      </tr>
      <tr>
        <td>MIL-S-5059</a></td>
        <td> </td>
        <td>STEEL, CORROSION RESISTANT (18-8) PLATE, SHEET AND STRIP</a></td>
      </tr>
      <tr>
        <td>MIL-S-7727</a></td>
        <td> </td>
        <td>Selector Units, Station Mark 2 Mod 2 Mod 0, Mark 2 Mod 1, Aero 1a and Aero 1B</a></td>
      </tr>
      <tr>
        <td>MIL-S-5626</a></td>
        <td>4140</a></td>
        <td>STEEL, CHROME-MOLYBDENUM (4140) BARS, RODS, AND FORGING STOCK (FOR AIRCRAFT APPLICATION) (S/S BY SAE-AMS6382, AND SAE-AMS6349)</a></td>
      </tr>
      <tr>
        <td>MIL-S-6709</a></td>
        <td>NIT135</a></td>
        <td>STEEL, CHROME-MOLYBDENUM-ALUMINUM; BARS, RODS, BILLETS AND FORGING STOCK (FOR NITRIDING) (AIRCRAFT QUALITY) (S/S BYSAE-AMS6470 AND SAE-AMS6472)</a></td>
      </tr>
      <tr>
        <td>MIL-S-6758</a></td>
        <td>4130</a></td>
        <td>STEEL, CHROME-MOLYBDENUM (4130) BARS AND REFORGING STOCK (AIRCRAFT QUALITY) (S/S BY SAE-AMS-S-6758)</a></td>
      </tr>
      <tr>
        <td>MIL-S-7108 </a></td>
        <td>HY-TUF</a></td>
        <td>STEEL, ALLOY (MANGANESE-SILICON-NICKEL), BARS AND FORGING STOCK (AIRCRAFT QUALITY) (ASG) (S/S BY SAE-AMS6425)</a></td>
      </tr>
      <tr>
        <td>MIL-S-7393</a></td>
        <td>9310</a></td>
        <td>STEEL ALLOY CARBURIZING, BARS AND BILLETS, STEEL NICKEL-CHROMIUM (3310, 3316 AND 9310), AIRCRAFT QUALITY</a></td>
      </tr>
      <tr>
        <td>MIL-S-7420</a></td>
        <td>52100</a></td>
        <td>STEEL BARS, ALLOY, CHROMIUM, HIGH CARBON E52100 (AIRCRAFT QUALITY) (S/S BY SAE-AMS6440, SAE-AMS6444 AND SAE-AMS6447)</a></td>
      </tr>
      <tr>
        <td>MIL-S-7720</a></td>
        <td>303</a></td>
        <td>STEEL, CORROSION,RESISTANT (18-8) BARS, WIRE AND FORGING STOCK (AIRCRAFT QUALITY) (S/S BY SAE-AMS-S-7720)</a></td>
      </tr>
      <tr>
        <td>MIL-S-83030</a></td>
        <td>9310V</a></td>
        <td>STEEL ALLOY, CARBURIZING, BARS AND BILLETS, STEEL NICKEL-CHROMIUM (3310, 3316, AND 9310), PREMIUM QUALITY (SEE NOTICE 4 FOR REPLACEMENT INFORMATION)</a></td>
      </tr>
      <tr>
        <td>MIL-S-83135</a></td>
        <td>300M</a></td>
        <td>STEEL BARS, REFORGING STOCK, AND MECHANICAL TUBING, 4340M, HIGH QUALITY (S/S BY SAE-AMS6409 AND SAE-AMS6417)</a></td>
      </tr>
      <tr>
        <td>MIL-S-8503</a></td>
        <td>6150</a></td>
        <td>STEEL BARS, CHROME-VANADIUM (6150) (AIRCRAFT QUALITY) (ASG) (S/S BY SAE-AMS6448)</a></td>
      </tr>
      <tr>
        <td>MIL-S-8699</a></td>
        <td>4330V</a></td>
        <td>STEEL BARS AND FORGING STOCK (4330) VANADIUM MODIFIED, AIRCRAFT QUALITY (S/S BY SAE-AMS6411 AND SAE-AMS6427)</a></td>
      </tr>
      <tr>
        <td>MIL-S-8844 CL.1</a></td>
        <td>4340V</a></td>
        <td>STEEL BAR, REFORGING STOCK, AND MECHANICAL TUBING, LOW ALLOY, PREMIUM QUALITY (S/S BY SAE-AMS6414 AND SAE-AMS6257)</a></td>
      </tr>
      <tr>
        <td>MIL-S-8844 CL.3</a></td>
        <td>300M</a></td>
        <td>STEEL BAR, REFORGING STOCK, AND MECHANICAL TUBING, LOW ALLOY, PREMIUM QUALITY (S/S BY SAE-AMS6417 AND SAE-AMS6419)</a></td>
      </tr>
      <tr>
        <td>MIL-S-8949</a></td>
        <td>D6AC</a></td>
        <td>STEEL BARS, PLATES, SHEETS, BILLETS, AND REFORGING STOCK TYPE D6AC (USERS MAY REFER TO SAE-AMS-S-8949 AS A POSSIBLE REPLACEMENT)</a></td>
      </tr>
      <tr>
        <td>MIL-T-9046</a></td>
        <td>6AL/4V</a></td>
        <td>TITANIUM AND TITANIUM ALLOY, SHEET, STRIP AND PLATE (S/S BY SAE-AMS-T-9046)</a></td>
      </tr>
      <tr>
        <td>MIL-T-9047</a></td>
        <td>6AL/4V</a></td>
        <td>TITANIUM AND TITANIUM ALLOY BARS (ROLLED OR FORGED) AND REFORGING STOCK, AIRCRAFT QUALITY (S/S BY SAE-AMS-T-9047)</a></td>
      </tr>
      <tr>
        <td>MIL-W-52263</a></td>
        <td>416</a></td>
        <td>WIRE, STEEL, CORROSION RESISTING, FREE MACHING STOCK (S/S BY ASTM-A555 AND ASTM-A581)</a></td>
      </tr>
      <tr>
        <td>MIL-DTL-23195</a></td>
        <td>300 SERIES BAR</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-23196</a></td>
        <td>300 SERIES PLATE</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-23228</a></td>
        <td>600 PLATE</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-23229</a></td>
        <td>600 BAR</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24106</a></td>
        <td>400</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24114</a></td>
        <td>X-750</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24128</a></td>
        <td>403</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24527</a></td>
        <td>17-4</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24528</a></td>
        <td>4340</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24549</a></td>
        <td>K500</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24687</a></td>
        <td>625</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24801</a></td>
        <td>690 BAR</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-DTL-24802</a></td>
        <td>690 PLATE</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-H-6088 </a></td>
        <td>HT</a></td>
        <td>Heat Treat of Aluminum Alloys</a></td>
      </tr>
      <tr>
        <td>MIL-H-6875 </a></td>
        <td>HT</a></td>
        <td>Heat Treat of Alloy Steels</a></td>
      </tr>
      <tr>
        <td>MIL-H-6875 </a></td>
        <td>HT</a></td>
        <td>Heat Treat of Corrosion Resistant Steel</a></td>
      </tr>
      <tr>
        <td>MIL-H-7199 </a></td>
        <td>HT</a></td>
        <td>Heat Treat of Copper/Beryllium Alloys</a></td>
      </tr>
      <tr>
        <td>MIL-H-81200 </a></td>
        <td>HT</a></td>
        <td>Heat Treat of Titanium and Ti. Alloys</a></td>
      </tr>
      <tr>
        <td>MIL-I-6866 </a></td>
        <td>NDT</a></td>
        <td>Penetrant Inspection</a></td>
      </tr>
      <tr>
        <td>MIL-I-6868 </a></td>
        <td>NDT</a></td>
        <td>Magnetic Particle Inspection</a></td>
      </tr>
      <tr>
        <td>MIL-I-8950 </a></td>
        <td>NDT</a></td>
        <td>Ultrasonic Inspection</a></td>
      </tr>
      <tr>
        <td>MIL-M-6857 </a></td>
        <td>HT</a></td>
        <td>Heat Treat of Magnesium</a></td>
      </tr>
      <tr>
        <td>MIL-S-16216</a></td>
        <td>HY-80/HY-100 PLATE</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-S-46850</a></td>
        <td>Marvac 250 (maraging)</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-S-46850</a></td>
        <td>Marvac 350 (maraging)</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-S-6709</a></td>
        <td>Nitralloy 135M</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-S-7393</a></td>
        <td>9310</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-S-8949</a></td>
        <td>D6AC</a></td>
        <td> </td>
      </tr>
      <tr>
        <td>MIL-STD-1949 </a></td>
        <td>NDT</a></td>
        <td>Magnetic Particle Inspection</a></td>
      </tr>
      <tr>
        <td>MIL-STD-2154 </a></td>
        <td>NDT</a></td>
        <td>Ultrasonic Inspection</a></td>
      </tr>
      <tr>
        <td>MIL-STD-453 </a></td>
        <td>NDT</a></td>
        <td>Radiographic Inspection</a></td>
      </tr>
      <tr>
        <td>MIL-STD-6866 </a></td>
        <td>NDT</a></td>
        <td>Penetrant Inspection</a></td>
      </tr>
      <tr>
        <td>MIL-T-6736  </a></td>
        <td> </td>
        <td>TUBING, CHROME-MOLYBDENUM (4130 or 8630) STEEL, SEAMLESS AND WELDED</a></td>
      </tr>
      <tr>
        <td>MIL-T-6737  </a></td>
        <td> </td>
        <td>TUBING, STEEL, CORROSION AND HEAT RESISTING (18-8 STABILIZED), WELDED</a></td>
      </tr>
      <tr>
        <td>MIL-T-6845  </a></td>
        <td> </td>
        <td>TUBING, STEEL, CORROSION-RESISTANT (S30400), AEROSPACE VEHICLE HYDRAULIC SYSTEM 1/8 HARD CONDITION</a></td>
      </tr>
      <tr>
        <td>MIL-T-8606  </a></td>
        <td> </td>
        <td>TUBING, STEEL, CORROSION-RESISTANT (18-8 STABILIZED AND EXTRA LOW CARBON)</a></td>
      </tr>
      <tr>
        <td>MIL-T-9046  </a></td>
        <td>6AL 4V</a></td>
        <td>6AL-4V Ti. Shseet &amp; Plate</a></td>
      </tr>
      <tr>
        <td>MIL-T-9046  </a></td>
        <td>6AL-2Sn-4Zr-2Mo</a></td>
        <td>6A1-2Sn-4Zr-2Mo Ti. Sheet</a></td>
      </tr>
      <tr>
        <td>MIL-T-9047  </a></td>
        <td>6AL 4V</a></td>
        <td>6AL-4V Ti. Stock, Block, Bar &amp; Die Forgings</a></td>
      </tr>
      <tr>
        <td>MIL-T-9047  </a></td>
        <td>6AL-6V-2SN</a></td>
        <td>6AL-6V-2Sn Ti. Stock, Block, Bar &amp; Die Forgings</a></td>
      </tr>
      <tr>
        <td>MIL-T-9047  </a></td>
        <td>6AL-2Sn-4Zr-2Mo</a></td>
        <td>6A1-2Sn-4Zr-2Mo Ti. Bar</a></td>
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

export default MilitaryAndDefensePage;
