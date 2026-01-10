import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const MagnesiumAlloysForgingManufacturerPage = () => {
  const displayTitle = "Magnesium Alloys";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Magnesium Alloys</title>
        <meta name="description" content="Magnesium Alloys forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
<br>
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th rowspan="2" >Alloy Name</th>
      <th colspan="2" >British Spec</th>
      <th rowspan="2" >US Specificiations</th>
      <th colspan="2" >German Spec</th>
      <th colspan="2" >French Spec</th>
      <th>European</td>
    </tr>
    <tr>
      <th>Aerospace</th>
      <th>General Eng.</th>
      <th>Aerospace</th>
      <th>DIN 1729</th>
      <th>Commerical</th>
      <th>Air/AFNOR</th>
      <th>EN1753</th>
    </tr>
    <tr>
      <td><br>
        AZ31<br>
          AZ31B</td>
      <td> </td>
      <td>BS 3370 MAG-S-1110<br>
        BS 3370 MAG-E-111M</td>
      <td>AMS 4375 AZ31B-O sheet, plate<br>
        AMS 4376 AZ31B-H26 plate<br>
        AMS 4377 AZ31B-H24 sheet, plate<br>
        AMS 4382 AZ31B-O plate<br>
        ASTM B90<br>
        ASTM B107<br>
        QQ-M-44B<br>
        QQ-M-31B<br></td>
      <td>W.3504</td>
      <td>3.5312</td>
      <td>F3</td>
      <td>G-A3Z1</td>
      <td>MG-P-62</td>
    </tr>
    <tr>
      <td>AZ61<br>
        AZM</td>
      <td>2L503 Tube<br>
        L512 Bar<br>
        L513 Forgings</td>
      <td>BS 3373 MAG-E-121M<br>
        BS 3372 MAG-E-121M<br></td>
      <td>AMS 4350 AZ61A-F extrusions<br>
        QQ-M-31B<br>
        QQ-M-40B<br>
        WW-T-825B<br>
        ASTM B107<br>
        ASTM B91<br></td>
      <td>W.3510</td>
      <td>3.5612</td>
      <td>M1</td>
      <td>G-A6Z1</td>
      <td>MG-P-63</td>
    </tr>
    <tr>
      <td>AZ80</td>
      <td> </td>
      <td> </td>
      <td>AMS 4360 AZ80A-T5 Forging (cancelled)<br>
        QQ-M-40B<br>
        QQ-M-31B<br>
        ASTM B107<br>
        ASTM B91</td>
      <td>W.3515</td>
      <td>3.5812</td>
      <td> </td>
      <td>G-A7Z1</td>
      <td>MG-P-61</td>
    </tr>
    <tr>
      <td>AZ91E</td>
      <td>2L126 Castings</td>
      <td>BS 2970 MAG6-TE<br></td>
      <td>ASTM B80<br>
        QQ-M-56B<br>
        AMS 4442 EZ33A-T5 sand castings<br>
        AMS 4396 EZ33A welding wire<br>
        MIL-R-6944<br></td>
      <td>3.6204</td>
      <td>3.5103<br></td>
      <td>ZRE1</td>
      <td>G-TR3Z2</td>
      <td>EN-MN65120</td>
    </tr>
    <tr>
      <td>AZ92<br>
        AZ92A<br>
        MgAlZn</td>
      <td>MSRR9500/51</td>
      <td> </td>
      <td>MIL-W-6944<br>
        AWS A5.19<br>
        OMAT 3/58A<br>
        AMS 4395 AZ92A wire<br>
        AMS 4434 AZ92-T6 sand castings<br>
        AMS 4453 AZ92A-T6 investment casting<br>
        AMS 4484 AZ92-T6 castings<br>
        ASTM B80</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>R-AZ92A</td>
      <td> </td>
    </tr>
    <tr>
      <td>EZ33A</td>
      <td>2L126 Castings</td>
      <td>BS 2970 MAG6-TE</td>
      <td>ASTM B80<br>
        QQ-M-56B<br>
        AMS 4442 EZ33A-T5 sand castings<br>
        AMS 4396 EZ33A welding wire<br>
        MIL-R-6944</td>
      <td>3.6204</td>
      <td>3.5103</td>
      <td>ZRE1<br></td>
      <td>G-TR3Z2</td>
      <td>EN-MN65120</td>
    </tr>
    <tr>
      <td>HK31</td>
      <td> </td>
      <td> </td>
      <td>AMS 4384 HK31A-O sheet, plate<br>
        AMS 4385 HK31A-H24 sheet, plate<br>
        AMS 4445 HK31A-T6 sand castings</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>HM21<br></td>
      <td> </td>
      <td> </td>
      <td>AMS 4363 HM21A-T5 forgings<br>
        AMS 4383 HM21A-T81 sheet, plate<br>
        AMS 4390 HM21A-T8 sheet, plate</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>HM31</td>
      <td> </td>
      <td> </td>
      <td>AMS 4388 HM31A-F extrusion<br>
        AMS 4389 HM31A-T5 extrusion<br>
        MIL-M-8915</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>ZE41<br>
        RZ5<br></td>
      <td>2L128 Castings</td>
      <td>BS 2970 MAG5-TE</td>
      <td>ASTM B80<br>
        AMS 4439 ZE41A castings</td>
      <td>3.6104</td>
      <td>3.5101</td>
      <td>RZ5</td>
      <td>G-Z4TR<br></td>
      <td>EN-MB35110</td>
    </tr>
    <tr>
      <td>ZK21</td>
      <td> </td>
      <td> </td>
      <td>AMS 4387 ZK21A-F extrusion</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>ZK60<br>
        ZK60A</td>
      <td> </td>
      <td> </td>
      <td>ASTM B107<br>
        ASTM B191<br>
        ASTM E8<br>
        AMS 4352 ZK60A-T5 extrusion<br>
        AMS 4362 ZK60A-T5 forgings<br></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>ZW3</td>
      <td>2L505 Bar<br>
        L514 Forgings</td>
      <td>BS 3373 MAG-E-151M<br>
        BS 3372 MAG-E-151M<br></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>MG-P-43</td>
    </tr>
  </tbody>
</table>
</div>
<br>
 <h4>Miscellaneous Specs </h4>
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th rowspan="2" >Alloy Name</th>
      <th colspan="2" >British Spec</th>
      <th  rowspan="2" >US Specificiations</th>
      <th colspan="2" >German Spec</th>
      <th colspan="2" >French Spec</th>
      <th  >European</th>
    </tr>
    <tr>
      <th >Aerospace</th>
      <th >General Eng.</th>
      <th  >Aerospace</th>
      <th >DIN 1729</th>
      <th  >Commerical</th>
      <th  >Air/AFNOR</th>
      <th>EN1753</th>
    </tr>
    <tr>
      <td> </td>
      <td>3L122 Castings</td>
      <td> </td>
      <td>AMS 4379 LA141 Welding Wire<br>
        AMS 4417 EQ21-T6 Sand Casting<br>
        AMS 4418 QE22A-T6 Sand Casting<br>
        AMS 4419 QH21-T6 Sand Casting<br>
        AMS 4420 AZ63-T4 Sand Casting<br>
        AMS 4422 AZ 63-T4 Sand Casting<br>
        AMS 4424 AZ62-T6 Sand Casting<br>
        AMS 4425 ZE63-T6 Sand Casting<br>
        AMS 4426 WE54-T6 Sand Casting<br>
        AMS 4427 WE43-T6 Sand Casting<br>
        AMS 4438 ZH62A-T5 Sand Casting<br>
        AMS 4440 EK41A-T5 Sand Casting<br>
        AMS 4441 EK41-T6 Sand Casting<br>
        AMS 4443 ZK51A-T5 Sand Casting<br>
        AMS 4444 ZK61A-T5 Sand Casting<br>
        AMS 4447 HZ32A-T5 Sand Casting<br>
        AMS 4452 AZ91C-T6 Sand Casting<br>
        AMS 4455 AM100A-T6 Inv. Casting<br>
        AMS 4483 AM100A-T6 Casting-Perm<br>
        ZC71A-T6<br></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
  </tbody>
</table>
</div>

          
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

export default MagnesiumAlloysForgingManufacturerPage;
