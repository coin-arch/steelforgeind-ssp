import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const CopperAlloySteelForgeManufacturerPage = () => {
  const displayTitle = "Copper Alloy Steel  Forging";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Copper Alloy Steel  Forging</title>
        <meta name="description" content="Copper Alloy Steel forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
                  __html: `<h1>Copper Alloys <br>
</h1>

<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>European Specs</th>
    </tr>
    <tr>
      <td>C10100</td>
      <td>C110<br>
        CW009A<br>
        BS 1433<br>
        BS 3839</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>C11000</td>
      <td>BS C100 Cu-ETP1<br>
        BS C101<br>
        BS C102<br>
        BS C103<br>
        BS 2870<br>
        BS 4608</td>
      <td>CDA 110 ETP<br>
        ASTM B49<br>
        ASTM B75<br>
        ASTM B152<br>
        ASTM B171<br>
        ASTM B187<br>
        ASTM B188<br>
        ASTM B283<br>
        ASTM B447<br>
        ASTM F68</td>
      <td> </td>
    </tr>
    <tr>
      <td>C17200</td>
      <td> </td>
      <td>AMS 4725<br>
        AMS 4530<br>
        AMS 4532<br>
        AMS 4650<br>
        AMS 4651<br>
        AMS 4533<br>
        AMS 4534<br>
        AMS 4535<br>
        AMS 4650<br>
        QQ-C-530<br>
        QQ-C-533<br>
        MIL-C-21657<br>
        ASTM B194<br>
        ASTM B196<br>
        ASTM B197</td>
      <td> </td>
    </tr>
    <tr>
      <td>C26000</td>
      <td>CZ106</td>
      <td>AMS 4505<br>
        AMS 4507<br>
        AMS 4508<br>
        ASTM B36<br>
        ASTM B19<br>
        ASTM B569<br>
        ASTM B888<br>
        ASTM B587<br>
        ASTM B135<br>
        ASTM B134<br>
        SAE J463<br>
        SAE J461<br>
        WW-T-791<br>
        MIL-T-20219</td>
      <td> </td>
    </tr>
    <tr>
      <td>C46400</td>
      <td>CZ112<br>
        CW712R</td>
      <td>AMS 4611<br>
        AMS 4612<br>
        ASTM B21<br>
        ASTM B249<br>
        ASTM B171<br></td>
      <td> </td>
    </tr>
    <tr>
      <td>C51000<br></td>
      <td>BS 2870<br>
        BS 2871<br>
        BS 2872<br>
        BS 2873<br>
        BS 2874<br>
        BS 2875<br>
        NES 838<br>
        DEF STAN 02-838<br>
        PB102<br>
        CW451K<br></td>
      <td>AMS 4625<br>
        AMS 4510<br>
        AMS 4720<br>
        ASTM B139<br>
        ASTM B103<br>
        ASTM B159<br>
        ASTM B888<br>
        SAE J461<br>
        SAE J463<br>
        MIL-T-23765/3<br>
        MIL-T-3595<br>
        AWS A5.6<br>
        CDA 510</td>
      <td>BS EN1652<br>
        BS EN1653<br>
        BS EN1654<br>
        BS EN12166<br>
        BS EN 12167<br>
        BS EN 12164<br>
        BS EN12166<br>
        BS EN 1057<br>
        ISO CuSn5</td>
    </tr>
    <tr>
      <td>C51900</td>
      <td>PB103<br>
        BS 2870<br>
        BS 2873<br>
        CW452K</td>
      <td> </td>
      <td>BS EN1652<br>
        BS EN1653<br>
        BS EN1654<br>
        BS EN12166<br>
        CuSn6<br></td>
    </tr>
    <tr>
      <td>C52100</td>
      <td>BS 2874<br>
       DTD 265A<br>
        BS B24<br>
        CW453K<br>
      PB104<br></td>
      <td>ASTM B24</td>
      <td>NFL 14703<br>
        UE9P<br>
        BS EN 12167<br>
        BS EN 12164<br>
        BS EN 12163<br>
        H12<br></td>
    </tr>
    <tr>
      <td>C54400</td>
      <td>COLPHOS-90</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>C61000</td>
      <td>CA102<br>
        BS 2875</td>
      <td>ASTM B169</td>
      <td>CuAl6Ni2<br>
        BS EN1652<br>
        BS EN1653<br>
        BS EN1654</td>
    </tr>
    <tr>
      <td>C61300</td>
      <td>CA106<br>
        BS 2875</td>
      <td> </td>
      <td>BS EN1652<br>
        BS EN1653<br>
        BS EN1654<br></td>
    </tr>
    <tr>
      <td>C62300</td>
      <td>CA103<br>
        CW306G<br>
        BS 2872<br>
        BS 2874<br>
        CA19</td>
      <td>AMS 4635<br>
        ASTM B124</td>
      <td>CuAl10Fe3Mn2<br>
        DIN 17665<br>
        WS 2.0936<br>
        ISO 428</td>
    </tr>
    <tr>
      <td>C63000</td>
      <td>CA105<br>
        BS 2875<br>
        CW307G<br>
        NES 833<br>
        NC4<br>
        DELTA CA18<br>
        DELTA CA21</td>
      <td>ASTM B171<br>
        ASTM B150<br>
        ASTM B124<br>
        ASTM B283 <br>
        AMS 4640<br>
        SAE J463<br>
        ISO 428<br></td>
      <td>BS EN1653<br>
        BS EN1654<br>
        AU10N<br>
        NFL 14705<br>
        NFA 51-116<br>
        WS 2.0966<br>
        DIN 17672<br>
        GAM MM11 CuAl9Ni5Fe2<br>
        GAM MM11 CuAl9Ni5Fe4<br></td>
    </tr>
    <tr>
      <td>C63020</td>
      <td>DELTA CA34<br>
        NCV<br></td>
      <td>AMS 4590<br>
        ASTM B150<br></td>
      <td>CuAl11Ni5Fe5<br></td>
    </tr>
    <tr>
      <td>C63200</td>
      <td>CA104<br>
        DELTA CA1<br>
        DELTA CA23<br>
        BS B23<br>
        DTD197A<br>
        NCS<br>
        BS 2872<br>
        BS 2874<br>
        NES833 PT2<br>
        NES834 PT2<br>
        CW307G<br>
        DGS 8452<br>
        DGS 1043</td>
      <td>ISO 428<br>
        ASTM B150<br>
        QQ-C-465<br>
        MIL-B-24059</td>
      <td>DIN 17665<br>
        WS 2.0966<br>
        CuAl10Ni5Fe4<br>
        BS EN12163<br>
        BS EN12164<br>
        BS EN12165<br>
        BS EN12167<br>
        BS EN12420<br>
        ASNA 3406</td>
    </tr>
    <tr>
      <td>C64200</td>
      <td>CA107<br>
        BS 2872<br>
        BS 2874<br>
        DGS 8453A<br>
        DGS 1044<br>
        NES 834<br>
        CW301G<br>
        CW302G<br>
        DELTA CA10<br>
        DELTA CA12</td>
      <td>AMS 4631<br>
        AMS 4634<br>
        ASTM B124<br>
        ASTM B150<br>
        ASTM B249<br>
        ASME SB150<br>
        SAE J463<br>
        SAE J461<br>
        QQ-C-465 <br></td>
      <td>BS EN12163<br>
        BS EN12164<br>
        BS EN12165<br>
        BS EN12167<br>
        BS EN12420<br>
        CuAl7Si2<br></td>
    </tr>
    <tr>
      <td>C64700</td>
      <td>DTD 498 RWMA Class 3<br>
        BS B25<br>
        NS 5<br></td>
      <td> </td>
      <td>DIN 17666 WS 2.0855<br>
        DIN 17672 WS 2.0855<br>
        DIN 44759 cl A3.2<br>
        CuNi2Si or CuNi3Si<br>
        NFL 14-701<br>
        ISO 1187<br>
        EN 12163 - CW111C<br>
        EN 12165 - CW111C<br>
        EN 12167 - CW111C<br>
        EN 12420 - CW111C</td>
    </tr>
    <tr>
      <td>C65620</td>
      <td> </td>
      <td>AMS 4616</td>
      <td>CuSi3Fe2Zn3<br>
        SI45Z<br></td>
    </tr>
    <tr>
      <td>C72420<br></td>
      <td>NES 835<br>
        DEF STAN 02-835<br>
        DGS 357<br>
        MLA-MPS-19A<br></td>
      <td>DOD-C-24676<br>
        EB 4223A<br></td>
      <td>WS 2.1504<br>
        CuNi14Mn4Al2Fe</td>
    </tr>
    <tr>
      <td>C86300</td>
      <td> </td>
      <td>AMS 4862<br>
        ASTM B271<br>
        ASTM B505<br>
        SAE J461<br>
        SAE J462<br>
        FED-QQ-C-390</td>
      <td> </td>
    </tr>
    <tr>
      <td>C95400</td>
      <td> </td>
      <td>AMS 4870<br>
        AMS 4871<br>
        AMS 4873<br>
        ASTM B505<br>
        ASTM B271<br>
        ASME SB271<br>
        SAE J461<br>
        SAE J462</td>
      <td> </td>
    </tr>
    <tr>
      <td>C95510</td>
      <td>DELTA AB28</td>
      <td>AMS 4880<br>
        ASTM B505<br>
        ASTM B271<br>
        SAE J461<br>
        SAE J462</td>
      <td> </td>
    </tr>
    <tr>
      <td>C95520</td>
      <td>DELTA AB29</td>
      <td>AMS 4881<br>
        ASTM B505<br>
        ASTM B271<br>
        SAE J461<br>
        SAE J462<br></td>
      <td> </td>
    </tr>
    <tr>
      <td>UZ19A6</td>
      <td> </td>
      <td>MIL-B-16166B<br>
        QQ-C-450</td>
      <td>AIR 9070 UZ19A6<br>
        UZ19AL6<br>
        CuZn19Al6<br>
        ZA9<br>
        DIN 1709<br>
        NFL 14707<br>
        ASNA 3402C<br></td>
    </tr>
    <tr>
      <td>UA11N<br></td>
      <td>CW308G</td>
      <td> </td>
      <td>WS 2.0978<br>
        NF L14-706<br>
        DIN 17665<br>
        CuAl11Ni5Fe5</td>
    </tr>
    <tr>
      <td>SAE 841</td>
      <td> </td>
      <td>ASTM B-438 (Grade 1 Type 2)<br>
        ASTM B-4831<br>
        AMS 4805<br>
        MIL-B-5687D</td>
      <td> </td>
    </tr>
    
  </tbody>
</table>
</div><br>

<h4>Beryllium Copper Alloys</h4>
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>European Specs</th>
    </tr>
    <tr>
      <td width="23%">C17000<br>
        Alloy 165<br></td>
      <td width="27%"> </td>
      <td width="25%">ASTM B194<br>
        QQ-C-533<br>
        SAE J461<br>
        SAE J463</td>
      <td width="25%"> </td>
    </tr>
    <tr>
      <td>C17200<br>
       Alloy 25<br>
        Alloy 190<br>
        Alloy 290</td>
      <td> </td>
      <td>AMS 4725<br>
        AMS 4530<br>
        AMS 4532<br>
        AMS 4650<br>
        AMS 4651<br>
        AMS 4533<br>
        AMS 4534<br>
        AMS 4535<br>
        QQ-C-530<br>
        QQ-C-533<br>
        MIL-C-21657<br>
        ASTM B194<br>
        ASTM B196<br>
        ASTM B197<br>
        ASTM B534<br>
        SAE J461<br>
        SAE J463<br>
        CDA172<br></td>
      <td>2.1247 CuBe2<br></td>
    </tr>
    <tr>
      <td>C17300<br>
        Alloy M25<br>
       Alloy 33-25</td>
      <td> </td>
      <td>ASTM B197</td>
      <td>2.1248 CuBe2Pb<br></td>
    </tr>
    <tr>
      <td>C17410<br>
        Alloy 174</td>
      <td> </td>
      <td>ASTM B768</td>
      <td> </td>
    </tr>
    <tr>
      <td>C17500<br>
        Alloy 10</td>
      <td> </td>
      <td>ASTM B534<br>
        MIL-C-81021<br>
        RWMA Class 3<br>
        SAE J461<br>
        SAE J463</td>
      <td>2.1285 CuCo2Be</td>
    </tr>
    <tr>
      <td>C17510<br>
        Alloy 3</td>
      <td> </td>
      <td>ASTM B534<br>
        MIL-C-81021<br>
        RWMA Class 3</td>
      <td>2.0850 CuNi2Be</td>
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

export default CopperAlloySteelForgeManufacturerPage;
