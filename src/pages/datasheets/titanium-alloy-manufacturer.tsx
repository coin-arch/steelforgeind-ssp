import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const TitaniumAlloyManufacturerPage = () => {
  const displayTitle = "Titanium Alloy Forging";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Titanium Alloy Forging</title>
        <meta name="description" content="Titanium Alloy forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
                  __html: `<h1>Titanium Alloys <br>
</h1>
<h4>
  Commercially Pure Grades
</h4><br>
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>British Specs</th>
      <th>US Specs</th>
      <th>ASTM Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr>
    <tr>
      <td >Grade 1</td>
      <td> </td>
      <td>AMS-T-9046B CP4<br>
        AMS 4940 MIL-T-9046J CP4</td>
      <td>ASTM B265 Gr1 Sheet/plate<br>
        ASTM B337 Gr1 pipe (withdrawn)<br>
        ASTM B338 Gr1 heat exchange tube<br>
        ASTM B348 Gr1 bar<br>
        ASTM B367 Gr1 castings<br>
        ASTM B381 Gr1 forgings<br>
        ASTM F67 Gr1 Surgical Implant<br>
        ASTM F467 Gr1 nuts<br>
        ASTM F468 Gr 1 bolts</td>
      <td>WS 3.7024 CP Grade 1<br>
        WS 3.7025 CP Grade 1</td>
      <td>T35- CP Grade 1</td>
    </tr>
    <tr>
      <td >Grade 2</td>
      <td valign="top">TA1 sheet/strip<br>
        TA2 sheet/strip<br>
        TA3 bar (obs)<br>
        TA4 forging (obs)<br>
        TA5 forging (obs) DTD 5073<br>
        IMI 125</td>
      <td>AMS-T-9046B CP3<br>
        AMS 4902 MIL-T-9046J CP3<br>
        AMS 4941<br>
        AMS 4942<br>
        AMS 4951 Welding wire*</td>
      <td>ASTM B265 Gr2 Sheet/plate<br>
        ASTM B337 Gr2 pipe (withdrawn)<br>
        ASTM B338 Gr2 heat exchange tube*<br>
        ASTM B348 Gr2 bar<br>
        ASTM B367 Gr2 castings<br>
        ASTM B381 Gr2 forgings<br>
        ASTM F67 Gr2 Surgical Implant<br>
        ASTM F467 Gr2 nuts<br>
        ASTM F468 Gr2 bolts</td>
      <td>WS 3.7034 CP Grade 2<br>
        WS 3.7035 CP Grade 2</td>
      <td>T40- CP Grade 2<br>
        T40- AIR 9182</td>
    </tr>
    <tr>
      <td >Grade 3</td>
      <td>MSRR 8608<br>
        DTD 5003<br>
        DTD 5023<br></td>
      <td>AMS-T-9046B CP2<br>
        AMS 4900
        MIL-T-9046J CP2<br>
        </td>
      <td>ASTM B265 Gr3 Sheet/plate<br>
        ASTM B337 Gr3 pipe (withdrawn)<br>
        ASTM B338 Gr3 heat exchange tube*<br>
        ASTM B348 Gr3 bar<br>
        ASTM B367 Gr3 castings<br>
        ASTM B381 Gr3 forgings<br>
        ASTM F67 Gr3 Surgical Implant<br>
        ASTM F467 Gr3 nuts<br>
        ASTM F468 Gr3 bolts<br></td>
      <td>WS 3.7054 CP Grade 3<br>
        WS 3.7055 CP Grade 3</td>
      <td>T50- CP Grade 3</td>
    </tr>
    <tr>
      <td >Grade 4</td>
      <td>TA6<br>
        TA7<br>
        TA8<br>
        TA9<br></td>
      <td>AMS-T-9046B CP1<br>
        AMS-T-9047A CP70<br>
        AMS 4901<br>
        AMS 4921 MIL-T-9046J CP1<br>
        MIL-T-9047G CP70</td>
      <td>ASTM B265 Gr4 Sheet/plate<br>
        ASTM B337 Gr4 pipe (withdrawn)<br>
        ASTM B338 Gr4 heat exchange tube*<br>
        ASTM B348 Gr4 bar<br>
        ASTM B367 Gr4 castings<br>
        ASTM B381 Gr4 forgings<br>
        ASTM F67 Gr4 Surgical Implant<br>
        ASTM F467 Gr4 nuts<br>
        ASTM F468 Gr4 bolts<br></td>
      <td>WS 3.7064 CP Grade 4<br>
        WS 3.7065 CP Grade 4</td>
      <td>T60- CP Grade 4<br></td>
    </tr>
    <tr>
      <td >Grade 7</td>
      <td> </td>
      <td> </td>
      <td>ASTM B265 Gr7 Sheet/plate<br>
        ASTM B337 Gr7 pipe (withdrawn)<br>
        ASTM B338 Gr7 heat exchange tube*<br>
        ASTM B348 Gr7 bar<br>
        ASTM B367 Gr7 castings<br>
        ASTM B381 Gr7 forgings<br>
        ASTM F467 Gr7 nuts<br>
        ASTM F468 Gr7 bolts<br></td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Grade 12</td>
      <td> </td>
      <td> </td>
      <td>ASTM B265 Gr12 Sheet/plate<br>
        ASTM B337 Gr12 pipe (withdrawn)<br>
        ASTM B338 Gr12 heat exchange tube*<br>
        ASTM B348 Gr12 bar<br>
        ASTM B367 Gr12 castings<br>
        ASTM B381 Gr12 forgings<br>
        ASTM F467 Gr12 nuts<br>
        ASTM F468 Gr12 bolts</td>
      <td> </td>
      <td> </td>
    </tr>
  </tbody>
</table>
</div>

<br>
<h4>Alpha Titanium Alloys
</h4><br>
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>British Specs</th>
      <th>US Specs</th>
      <th>ASTM Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr>
    <tr>
      <td >Grade 6<br>
        5Al-2.5Sn</td>
      <td>DTD 5083<br>
        TA14 (w/drawn)<br>
        TA15 (w/drawn)<br>
        TA16 (w/drawn)<br>
        TA17 (w/drawn)<br></td>
      <td>AMS 4909<br>
        AMS 4910<br>
        AMS 4924<br>
        AMS 4926<br>
        AMS 4966<br>
        AMS-T-9046B A-1<br>
        AMS-T-9047A 5Al-2.5Sn<br>
        AMS-T-9046B A-2 (ELI)<br>
        AMS-T-9047A 5Al-2.5Sn (ELI)<br>
        MIL-T-9046J A-1<br>
        MIL-T-9046J A-2 (ELI)<br>
        MIL-T-9046H Type II Comp A<br>
        MIL-T-9046H Type II Comp B<br>
        MIL-T-9047G</td>
      <td>ASTM B265 Gr6 Sheet/plate<br>
        ASTM B348 Gr6 bar<br>
        ASTM B367 Gr6 castings<br>
        ASTM B381 Gr6 forgings<br></td>
      <td>WS 3.7114 <br></td>
      <td>T-A5E</td>
    </tr>
    <tr>
      <td >8Al-1Mo-1V</td>
      <td> </td>
      <td>AMS 4915<br>
        AMS 4916<br>
        AMS 4972<br>
        AMS 6910<br>
        AMS-T-9046B A-4<br>
        AMS-T-9047A 8Al-1Mo-1v<br>
        MIL-T-9046J A-4<br>
        MIL-T-9046H Type II Comp F<br>
        MIL-T-9047G 8Al-1Mo-1V</td>
      <td> </td>
      <td>WS 3.7134<br></td>
      <td>T-A8DV</td>
    </tr>
  </tbody>
</table>
</div><br>

<h4>
  Alpha-Beta Titanium Alloys
</h4><br>
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>British Specs</th>
      <th>US Specs</th>
      <th>ASTM Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr>
    <tr>
      <td >Grade 5<br>
        6Al-4V</td>
      <td>TA10<br>
        TA11<br>
        TA12<br>
        TA13<br>
        TA28<br>
        TA56<br>
        TA59 <br>
        MSRR 8614<br>
        MSRR 8652<br>
        AIMS 03/18/001<br>
        DTD 5163<br>
        DTD 5363 <br></td>
      <td>AMS 4907 ELI<br>
        AMS 4911<br>
        AMS 4928<br>
        AMS 4930 ELI<br>
        AMS 4931 ELI Duplex ann<br>
        AMS 4963<br>
        AMS 4965<br>
        AMS 4967<br>
        AMS 4985<br>
        AMS 4991<br>
        AMS 6931<br>
        AMS 6932<br>
        MIL-T-9046J AB-1<br>
        MIL-T-9046J AB-2 (ELI)<br>
        MIL-T-9046H Type 3 Comp C<br>
        MIL-T-9046H Type 3 Comp D<br>
        AMS-T-9046B AB-1<br>
        AMS-T-9046B AB-2 (ELI)<br>
        MIL-T-9047G 6Al-4v<br>
        MIL-T-9047G 6Al-4v (ELI)<br>
        AMS-T-9047A 6Al-4v<br>
        AMS-T-9047A 6Al-4v (ELI<br></td>
      <td>ASTM B265 Gr5 Sheet/plate<br>
        ASTM B348 Gr5 bar<br>
        ASTM B367 Gr5 castings<br>
        ASTM B381 Gr5 forgings<br>
        ASTM F136 Gr5 Implant Grade(*ground*)<br>
        ASTM F467 Gr5 nuts<br>
        ASTM F468 Gr5 bolts</td>
      <td>WS 3.7164 (aerospace)<br>
        WS 3.7165</td>
      <td>T-A6V<br>
        T-A6VE (6Al-4V ELI)</td>
    </tr>
    <tr>
      <td >Grade 9<br>
        3Al-2.5V</td>
      <td> </td>
      <td>AMS 4943<br>
        AMS 4944<br>
        AMS 4945<br>
        AMS-T-9046B AB-5<br>
        AMS-T-9047A 3Al-2.5V<br>
        MIL-T-9046J AB-5<br>
        MIL-T-9047 3Al-2.5V</td>
      <td>ASTM B265 Gr6 Sheet/plate<br>
        ASTM B348 Gr6 bar<br>
        ASTM B367 Gr6 castings<br>
        ASTM B381 Gr6 forgings</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >6Al-6V-2Sn</td>
      <td> </td>
      <td>AMS 4918<br>
        AMS 4971<br>
        AMS 4978<br>
        AMS 4979<br>
        AMS 6935<br>
        AMS 6936<br>
        AMS-T-9046B AB-3<br>
        AMS-T-9047A 6Al-6V-2Sn<br>
        MIL-T-9046J AB-3<br>
        MIL-T-9047G 6Al-6V-2Sn<br>
        MIL-T-9046H Type III Comp E</td>
      <td> </td>
      <td>WS 3.7174</td>
      <td>T-A6V6E2</td>
    </tr>
    <tr>
      <td >6Al-2Sn-4Zr-2Mo</td>
      <td>TA18 (w/drawn)<br>
        TA19 (w/drawn)<br>
        TA20 (w/drawn)<br>
        TA25 (w/drawn)<br>
        TA26 (w/drawn)<br>
        TA27 (w/drawn)</td>
      <td>AMS 4919<br>
        AMS 4975<br>
        AMS 4981<br>
        AMS 6905<br>
        AMS-T-9046B AB-4<br>
        AMS-T-9047A 6Al-2Sn-4Zr-2Mo<br>
        MIL-T-9046J AB-4<br>
        MIL-T-9047G 6Al-2Sn-4Zr-2Mo<br>
        MIL-T-9046H Type III Comp G<br></td>
      <td> </td>
      <td>WS 3.7144</td>
      <td>T-A6ZR4DE<br></td>
    </tr>
    <tr>
      <td >6Al-7Nb</td>
      <td> </td>
      <td> </td>
      <td>ASTM F-1295<br>
        ISO 5832-11</td>
      <td> </td>
      <td> </td>
    </tr>
  </tbody>
</table>
</div><br>

<h4>Other / Withdrawn Specifications</h4><br>
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>British Specs</th>
      <th>US Specs</th>
      <th>ASTM Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr>
    <tr>
      <td>Grade 550</td>
      <td>TA29 TA30<br>
        TA31 TA32<br>
        TA33 TA34<br>
        TA35 TA36<br>
        TA37 TA37<br>
        (Above specs all<br>
        withdrawn) TA45 TA46<br>
        TA47 TA48<br>
        TA49 TA50<br>
        TA51 TA59</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>Alloy 230<br>
        Titanium 2.5%Cu</td>
      <td>TA21 TA22<br>
        TA23 TA24<br>
        TA52 TA53<br>
        TA54 TA55<br>
        TA58<br>
        DTD 5123</td>
      <td> </td>
      <td> </td>
      <td>WS 3.7124</td>
      <td>T-U2</td>
    </tr>
    <tr>
      <td> </td>
      <td>TA38 TA39<br>
        TA40 TA41<br>
        TA42 TA43<br>
        TA44</td>
      <td> </td>
      <td> </td>
      <td>WS 3.7154</td>
      <td>T-A4D4E<br></td>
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

export default TitaniumAlloyManufacturerPage;
