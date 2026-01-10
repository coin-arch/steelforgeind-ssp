import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const AluminiumAlloysForgingManufacturerPage = () => {
  const displayTitle = "Aluminium Alloys Forging";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Aluminium Alloys Forging</title>
        <meta name="description" content="Aluminium Alloys forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
                  __html: `<div class="table responsive">
            
            
            <h4>Aluminium Alloy 1000</h4>
            <div class="table-responsive">
            <table class="table-bordered" style="width:100%" >
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK
                    Specifications</th>
                  <th>US
                    Specifications</th>
                  <th>US Federal
                    Specifications</th>
                  <th>European
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th>1050A<br>
                    A91050</th>
                  <td>BS 1B 1050A Sheet, plate<br>
                    BS 5 L36 Rivet stock<br></td>
                  <td> </td>
                  <td> </td>
                  <td>WS 3.0255<br>
                    EN AW- Al99.5</td>
                  <td>A5 - 1050A</td>
                </tr>
                <tr>
                  <th>1080A</th>
                  <td>BS 1A Alloy 1080A</td>
                  <td> </td>
                  <td> </td>
                  <td>WS 3.0285</td>
                  <td>A8 - 1080A</td>
                </tr>
                <tr>
                  <th>1100<br>
                    A91100</th>
                  <td> </td>
                  <td>AMS 4001 1100-0 Sheet and Plate<br>
                    AMS 4003 1100-H14 Sheet and Plate<br>
                    AMS 4062 1100-H14 Tube<br>
                    AMS 4102 1100-F Bars, Rods and Wire<br>
                    AMS 4180 1100-H18 Wire</td>
                  <td>QQ-A-225/1 1100-TF Bar<br>
                    QQ-A-250/1 1100-T0 Sheet<br>
                    QQ-A-250/1 1100-H14 Sheet<br>
                    WW-T-700/1 1100-H14 Seamless drawn tube<br>
                    MIL-W-6712 Type II</td>
                  <td> </td>
                  <td> </td>
                </tr>
                <tr>
                  <th>1200</th>
                  <td>BS 6 L16 1200-H14 or H24 sheet<br>
                    BS 6 L17 1200-O temper sheet<br>
                    BS 5 L34 1200 Forging stock<br>
                    BS 4 L 54 1200 Hydraulic tube<br>
                    BS L116 Alloy 1200 Tube Drawn<br>
                    BS 1C</td>
                  <td> </td>
                  <td> </td>
                  <td>WS 3.0205</td>
                  <td>A4 - 1200</td>
                </tr>
                <tr>
                  <th>1350<br>
                    A91350<br></th>
                  <td>BS 1E</td>
                  <td> </td>
                  <td> </td>
                  <td>WS 3.0257<br>
                    EN AW- Al99.5(A)</td>
                  <td>A5/L</td>
                </tr>
              </tbody>
            </table>
            </div>
            <br>

           <h4>Aluminium Alloy 2000</h4>
            <div class="table-responsive">
            <table class="table-bordered" cellpadding="5" cellspacing="0">
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK<br>
                    Specifications</th>
                  <th>US<br>
                    Specifications</th>
                  <th>US Federal<br>
                    Specifications</th>
                  <th>European<br>
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th >2011<br>
                    A92011</th>
                  <td >BS FC1 2011 Bar &amp; Rod</td>
                  <td > </td>
                  <td >QQ-A-225/3 2011 Bar, cold drawn<br></td>
                  <td >WS 3.1655</td>
                  <td >AlCu(Bi/Mg)Pb<br>
                    A-U5PbBi<br></td>
                </tr>
                <tr>
                  <th >2014A<br>
                    A92014<br></th>
                  <td >BS 7 L37 2014A Rivet stock<br>
                    BS 3 L63 2014A-T6 tube<br>
                    BS 2 L77 2014A Forging stock<br>
                    BS 2 L87 2014A-T6 Bar<br>
                    BS 2 L93 2014A-T651 Plate<br>
                    BS L102 2014A-T4 Bar<br>
                    BS L103 2014A-T4 Forging Stock<br>
                    BS L105 2014A-T4 Drawn tube<br>
                    BS L156 2014A-T4 Bare Sheet<br>
                   BS L157 2014A-T6 Bare Sheet<br>
                    BS L158 2014A-T4 Bare Sheet, close tolerance<br>
BS L159 2014A-T6 Bare Sheet, close tolerance<br>
BS L163 2014A-T3 Clad Sheet<br>
                    BS L164 2014A-T4 Clad Sheet<br>
                    BS L165 2014A-T6 Clad Sheet<br>
                    BS L166 2014A-T4 Clad Sheet, close tolerance<br>
BS L167 2014A-T6 Clad Sheet, close tolerance<br>
BS L168 2014A-T6 / T6511 Bar</a>DTD 5010 Plate<br>
                    DTD 5030 Clad plate<br>
                    DTD 5040 Clad plate BS H15, HS15, HP15, HT15, HE15</td>
                  <td >AMS 4028 2014-T0 Sheet /Plate<br>
                    AMS 4029 2014-T651 Sheet , plate<br>
                    AMS 4121 2014-T6/T6511 Bar<br>
                    AMS 4133 2014-T6 Forging<br>
                    AMS 4134 2014-T6 Die Forging<br>
                    AMS 4153 2014-T6 Extrusions</td>
                  <td >QQ-A-200/2 2014-T4 Extruded bar<br>
                    QQ-A-200/2 2014-T6 Extruded bar<br>
                    QQ-A-225/4 2014-T4 Cold finished bar<br>
                    QQ-A-225/4 2014-T6 Cold finished bar<br>
                    QQ-A-250/3 2014-T4 Clad sheet<br>
                    QQ-A-250/3 2014-T6 Clad sheet<br>
                    QQ-A-367<br>
                    MIL-A-21180</td>
                  <td >WS 3.1255<br>
                    EN 2087 2014A-T6 Clad sheet<br>
                    EN 2088 2014A-T4 Clad sheet<br>
                    EN 2089 2014A-T6 Sheet<br>
                    EN 2100 2014A-T4511 Extruded bar<br>
                    EN 2324 2014A-T6<br>
                    EN 2384 2014A-T6511 Extruded bar<br>
                    EN 2395 2014A-T4 Sheet<br>
                    EN 2634 2014A-T4511 Extruded bar EN 2635 2014A-T6511 Extruded bar, peripheral coarse grain control<br>
                    EN 2639 2014A-T6</td>
                  <td >A-U4SG<br>
                    AlCu4SiMg<br>
                    AECMA 2387<br></td>
                </tr>
                <tr>
                  <th >2017A<br>
                    A92017</th>
                  <td > </td>
                  <td >AMS 4110 2017-451 (see AMS 4118)<br>
                    AMS 4118 2017-T4/T451 Bar</td>
                  <td >QQ-A-225/5 Alloy 2017a</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2024<br>
                    A92024</th>
                  <td >BS 2 L97 2024-T351 Plate<br>
                    BS 2 L98 2024-T4 Plate<br>
                    BS L109 2024-T4 Clad sheet<br>
                    BS L110 2024-F Clad sheet<br>
                    British Aerospace S071009<br>
                    DTD 5100A Clad plate<br></td>
                  <td >AMS 4033 2024-T351 <br>
                    AMS 4034 2024-T351<br>
                    AMS 4035 2024-T0 sheet , plate<br>
                    AMS 4036 2024-T3/T351 sheet<br>
                    Alclad one side<br>
                    AMS 4037 2024-T3/T351 sheet , plate<br>
                    AMS 4040 2024-T0 Alclad sheet, plate<br>
                    AMS 4041 2024-T3/T351 Alclad sheet, plate<br>
                    AMS 4077 2024-T0 Alclad sheet, plate<br>
                    AMS 4086 2024-T3 Seamless, drawn<br>
                    Hydrualic Tube<br>
                    AMS 4087 2024-T0 Seamless tube<br>
                    AMS 4088 2024-T3 Seamless tube<br>
                    AMS 4112 2024-T6 (see AMS 4339)<br>
                    AMS 4119 2024-T351 (see AMS 4120)<br>
                    AMS 4120 2024-T4/T351 Bar, wire<br>
                    AMS 4152 2024-T3 Extrusions<br>
                    AMS 4164 2024-T3510 Extrusions<br>
                    AMS 4165 2024-T3511 Extrusions<br>
                    AMS 4193 2024-T861 Sheet, plate<br>
                    AMS 4194 2024-T361 1-1.5% Alclad<br>
                    AMS 4195 2024-T861 1.5% Alclad<br>
                    AMS 4270 2024-T3 Alclad sheet<br>
                    AMS 4339 2024-T851 Bar, rod</td>
                  <td >QQ-A-200/3 2024-T4 Extruded bar<br>
                    QQ-A-200/3 2024-T8 Extruded bar<br>
                    QQ-A-225/6 2024-T351 Cold finished bar<br>
                    QQ-A-225/6 2024-T4 Cold finished bar<br>
                    QQ-A-225/6 2024-T851 Cold finished bar<br>
                    QQ-A-250/4 2024-0 Sheet and Plate<br>
                    QQ-A-250/4 2024-T3 Sheet and Plate<br>
                    QQ-A-250/5 2024-0 Alclad sheet and plate<br>
                    QQ-A-250/5 2024-T3 Alclad sheet and plate<br>
                    WW-T-700/3 2024-T3 Seamless, drawn tube<br>
                    MIL-T-50777 Seamless Tube<br>
                    MIL-A-81596 Foil<br></td>
                  <td >WS 3.1354 Bare sheet<br>
                    WS 3.1364 Alclad sheet<br>
                    WS 3.1355<br>
                    EN 2090 2024-T3 Clad sheet<br>
                    EN 2091 Clad sheet<br>
                    EN 2318 2024-T3511 Extruded bar<br>
                    EN 2321<br>
                    EN 2419 T351<br>
                    EN 2633 2024-T3511 Extruded bar with peripheral coarse grain control<br>
                    EN 2638<br>
                    EN 2703 2024-T4 Clad sheet<br>
                    EN 3447<br>
                    EN 3474 2024-T81 Sheet<br>
                    EN 3550<br>
                    EN 3997 2024-T3 Sheet<br>
                    EN 3998 2024-T4 Sheet<br>
                    EN 3999 2024-T351 Sheet<br>
                    EN 4001 2024-T351 Clad sheet<br>
                    EN 4101 2024-T4 Sheet<br>
                    EN 6000</td>
                  <td >Airbus ABM1-1005<br>
                    BAEM 0145 / BAEM 0172 A-U4G1<br>
                    AIR 9048.630<br>
                    AIR 9048.100<br>
                    AIR 9048.110<br>
                    AIR 9048.120<br>
                    AIR 9048.130<br>
                    AIR 9048.140 AIR 9049<br>
                    AIR 9051A<br>
                    AECMA 2710<br>
                    ASN-A-3001<br>
                    ASN-A-3010<br>
                    ASN-A-3012<br>
                    ASN-A-3058<br>
                    ASN-A-3351<br>
                    ASN-A-3048<br>
                    CCT VA279<br>
                    NCT 10-235-03MD<br>
                    NCT 15-235-06MB<br>
                    NCT 15-235-07MB</td>
                </tr>
                <tr>
                  <th >2031</th>
                  <td >BS 2 L83 2031 Rivet stock<br>
                    BS H12</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td >A-U2N<br></td>
                </tr>
                <tr>
                  <th >2219</th>
                  <td > </td>
                  <td >AMS 4031 2219-T0 Sheet, plate<br>
                    AMS 4066 2219-T851 Seamless tube<br>
                    AMS 4068 2219-T351 Seamless tube<br>
                    AMS 4094 2219-T851 Alclad sheet<br>
                    AMS 4095 2219-T351 Alclad sheet<br>
                    AMS 4096 2219-T0 Alclad sheet<br>
                    AMS 4143 2219-T6 Forgings<br>
                    AMS 4144 2219-T851/T852 Hand<br>
                    Forgings<br>
                    AMS 4162 2219-T8511 Extrusion<br>
                    AMS 4163 2219-T3511 Extrusion</td>
                  <td ><p>QQ-A-250/30 2219-0<br>
                    MIL-A-22771</p></td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2618A</th>
                  <td >BS H16<br>
                    DTD 745A 2618A Forging stock<br>
                   DTD 5014 2618-T6511 bar<br>
                      DTD 5014A 2618-T6511 bar<br>
                   DTD 5070B 2618-TF Clad sheet<br>
                    DTD 717A 2618 A -T6 Forging Stock and Forgings<br>
                    DTD 5084A T6 Forging Stock and Forgings<br>
                    DTD 731B 2618 T6 Forging Stock and Forgings</td>
                  <td >AMS 4132 2618-T61 Die &amp; Hand forgings</td>
                  <td > </td>
                  <td > </td>
                  <td >A-U2GN</td>
                </tr>
              </tbody>
            </table>
      </div>
            <br>

           <h4>Aluminium Alloy 3000</h4>
            <div class="table-responsive">
            <table class="table-bordered" width="100%" cellpadding="5" cellspacing="0">
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK<br>
                    Specifications</th>
                  <th>US<br>
                    Specifications</th>
                  <th>US Federal<br>
                    Specifications</th>
                  <th>European<br>
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th >3003<br>
                    A93003</th>
                  <td > </td>
                  <td >AMS 4006 3003-T0 Sheet, plate<br>
                    AMS 4008 3003-H14 Sheet, plate<br>
                    AMS 4067 3003-H14 Seamless tube</td>
                  <td >QQ-A-225/2 3003 Cold finished bar<br>
                    QQ-A-250/2 3003 Sheet and plate<br>
                    WW-T-700/2 3003 Seamless tube</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >3103</th>
                  <td >BS N3 <br>
                BS 4 L59 3103-H16/H26 Sheet<br>
                  BS 4 L60 3103-H12/H22 Sheet<br>
                   BS 4 L61 3103-O Temper Sheet</td>
                  <td > </td>
                  <td > </td>
                  <td >WS 3.0515</td>
                  <td > </td>
                </tr>
                <tr>
                  <th >3105</th>
                  <td >BS N31</td>
                  <td > </td>
                  <td > </td>
                  <td >WS 3.0505</td>
                  <td > </td>
                </tr>
              </tbody>
            </table>

</div>            <br>

           <h4>Aluminium Alloy 4000</h4>
             <div class="table-responsive">
            <table class="table-bordered" width="100%" cellpadding="5" cellspacing="0">
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK<br>
                    Specifications</th>
                  <th>US<br>
                    Specifications</th>
                  <th>US Federal<br>
                    Specifications</th>
                  <th>European<br>
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th>4043</th>
                  <td >BS N21 Tig and Mig Wire</td>
                  <td >AMS 4190 Welding wire (AWS 5.10)</td>
                  <td > </td>
                  <td > </td>
                  <td >AlSi5(A)<br>
                    A-S5</td>
                </tr>
                <tr>
                  <th>4047</th>
                  <td >BS N2 Brazing sheet and wire</td>
                  <td >AMS 4185 Welding wire (AWS 5.10)</td>
                  <td >QQ-B-655 Class FS-BA1 Si4</td>
                  <td > </td>
                  <td >AlSi12(A)<br>
                    A-S12</td>
                </tr>
              </tbody>
            </table>
            </div>
            <br>

            <h4>Aluminium Alloy 5000</h4>
             <div class="table-responsive">
            <table class="table-bordered" width="100%" cellpadding="5" cellspacing="0">
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK<br>
                    Specifications</th>
                  <th>US<br>
                    Specifications</th>
                  <th>US Federal<br>
                    Specifications</th>
                  <th>European<br>
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th >5005</th>
                  <td >BS N41 5005</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td >A-G0.6 - 5005</td>
                </tr>
                <tr>
                  <th >5052<br>
                    A95052</th>
                  <td > </td>
                  <td >AMS 4004 5052 Strain Hardened Foil <br>
                    AMS 4015 5052-T0 Sheet, Plate and Foil<br>
                    AMS 4016 5052-H32 Sheet, Plate and Foil<br>
                    AMS 4017 5052-H34 Sheet, Plate and Foil<br>
                    AMS 4069 5052-0 Tube Drawn Seamless Close Tols<br>
                    AMS 4070 5052-0 Tube Drawn Seamless<br>
                    AMS 4071 5052-0 Tube Drawn Seamless Hydraulic <br>
                    AMS 4114 5052-TF Bar, Rod Rolled or Cold Finish<br>
                    AMS 4175 5052 Honeycomb Core (use AMS 4348)<br>
                    AMS 4348 5052 Core Honeycomb</td>
                  <td >QQ-A-225/7 5052 Cold finished bar<br>
                    QQ-A-250/8 5052-0 Sheet and plate<br>
                    QQ-A-250/8 5052-H32 Sheet and plate<br>
                    QQ-A-250/8 5052-H34 Sheet and plate<br>
                    WW-T-700/4 5052 Seamless tube</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >5056</th>
                  <td >BS 3 L58 Alloy 5056 A Rivet Stock</td>
                  <td >AMS 4182 5056-0 Wire<br>
                    AMS 4349 5056 Core Honeycomb</td>
                  <td >QQ-A-430 5056-0 Rivet wire</td>
                  <td >WS 3.3555</td>
                  <td >A-G5M</td>
                </tr>
                <tr>
                  <th >5083<br>
                    A95083</th>
                  <td >BS N8 Alloy 5083 Sheet and Plate</td>
                  <td >AMS 4056 5083-0 Sheet and Plate</td>
                  <td >QQ-A-200/4 5083 Extruded bar, tube<br>
                    QQ-A-250/6 5083 Sheet and Plate</td>
                  <td >WS 3.3547 <br></td>
                  <td >AlMg4.5Mn<br>
                    A-G4.5MC</td>
                </tr>
                <tr>
                  <th >5154 A</th>
                  <td >BS N5 Alloy 5154A</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >5251</th>
                  <td >BS 5L44 Alloy 5251 Forging Stock and Forgings<br>
                   BS 3L56 Alloy 5251 Tube Drawn Hydraulically Tested<br>
                    BS 3 L80 Alloy 5251-0 Sheet and Strip<br>
                   BS 3 L81 Alloy 5251-H16/H26 Sheet and Strip<br>
                    BS N4 Alloy 5251</td>
                  <td > </td>
                  <td > </td>
                  <td >WS 3.3525</td>
                  <td >A-G2M</td>
                </tr>
                <tr>
                  <th >5454<br>
                    A95454</th>
                  <td >BS N51 Alloy 5454</td>
                  <td > </td>
                  <td >QQ-A-250/10 5454 Sheet and Plate</td>
                  <td >WS 3.3537</td>
                  <td >A-G2.5MC<br></td>
                </tr>
                <tr>
                  <th >5554</th>
                  <td >BS N52 Alloy 5554</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >5556A</th>
                  <td >BS N61 Alloy 5556A Wire MIG and TIG</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
              </tbody>
            </table>
            </div>
           <br>

              <h4>Aluminium Alloy 6000</h4>
           
              <div class="table-responsive">
            <table class="table-bordered" cellpadding="5" cellspacing="0">
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK<br>
                    Specifications</th>
                  <th>US<br>
                    Specifications</th>
                  <th>US Federal<br>
                    Specifications</th>
                  <th>European<br>
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th >6053<br>
                    UNS A96053</th>
                  <td >6053- Wire</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6056</th>
                  <td >6056-Wire</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6061<br>
                    A96061<br>
                    A86061</th>
                  <td >BS L117 Alloy 6061 Tube Drawn T6 <br>
                    BS L118 Alloy 6061 Tube Drawn T6 Hydraulically Tested <br>
                    H20<br>
                    HE20 6061 Extrusions<br>
                    HP20 6061 Plate<br>
                    HS20 6061 Sheet</td>
                  <td >AMS 4009 6061-0 Foil <br>
                    AMS 4021 6061-0 Alclad Sheet and Plate<br>
                    AMS 4022 6061 Alclad Sheet and Plate Cancelled<br>
                    AMS 4023 6061 Alclad Sheet and Plate Cancelled<br>
                    AMS 4025 6061-0 Sheet and Plate<br>
                    AMS 4026 6061-T4 Sheet T451 Plate<br>
                    AMS 4027 6061-T6 Sheet and T651 Plate<br>
                    AMS 4053 6061 Cancelled<br>
                    AMS 4079 6061-0 Tube Drawn Seamless Close Tolerence <br>
                    AMS 4080 6061-0 Tube Drawn Seamless<br>
                    AMS 4081 6081-T4 Tube Drawn Seamless Hydraulic<br>
                    AMS 4082 6061-T6 Tube Drawn Seamless<br>
                    AMS 4083 6061-T6 Tube Drawn Seamless Hydraulic<br>
                    AMS 4091 Superseded by AMS 4081<br>
                    AMS 4092 Superseded by AMS 4082<br>
                    AMS 4093 Superseded by AMS 4083<br>
                    AMS 4113 6061-T6 Extruded shapes<br>
                    AMS 4115 6061-0 Cold finished bars, rod, wire<br>
                    AMS 4116 6061-T4 Cold finished bars, rod, wire<br>
                    AMS 4117 6061-T6/T651 Cold finished bars, rod, wire<br>
                    AMS 4127 6061-T6 Forgings Rolled or Forged <br>
                    AMS 4128 6061-T451 Bars Rolled or Forged<br>
                    AMS 4129 6061-T651 Superseded by 4117<br>
                    AMS 4146 6061-T4 Forgings<br>
                    AMS 4150 6061-T6 Extrusions and Rings<br>
                    AMS 4160 6061-0 Extrusion <br>
                    AMS 4161 6061-T4 Extrusion <br>
                    AMS 4172 6061-T4511 Extrusion<br>
                    AMS 4173 6061-T6511 Extrusion</td>
                  <td >QQ-A-200/8 6061-T6/T6511 Extruded bar, tube, section<br>
                    QQ-A-200/16 6061-T6 extruded stuctural shapes <br>
                    QQ-A-225/8 6061-T6 / T651 Cold finished bar, tube, section<br>
                    QQ-A-250/11 6061 Sheet and Plate<br>
                    WW-T-700/6 6061-T6 Seamless, drawn tube<br>
                    MIL-T-7081 6061-T6 Hydraulic tube<br>
                    QQ-A-367 6061 Forgings</td>
                  <td >WS 3.3211<br>
                    WS 3.3214<br>
                    EN 2392 6061-T6 Tube<br>
                    EN 2694 6061-T6 Sheet, strip<br>
                    EN 3341 6061-T4 Sheet, strip<br>
                    EN 3342 6061-T4 Extruded bar<br>
                    EN 3557 <br>
                    EN 4213 6061-T651 Plate<br></td>
                  <td >AWCO-22<br>
                    Birmetal-016<br>
                    BA22<br>
                    Duricilium-Q<br>
                    Hiduminium-43<br>
                    LA 380<br>
                    ABM 2-3023<br>
                    ABM 2-3025<br>
                    ABM 2-3026<br>
                    ABS 5144<br>
                    ABS 5151<br>
                    BACM 123 <br>
                    BACM 171 6061-0 Tube<br>
                    A-GSUC <br>
                    L-3453<br>
                    ASN-A-3277<br>
                    NCT 15-238-01<br>
                    AIR 9048.210 6061-0 Sheet<br>
                    AIR 9048.220 6061-T4 Sheet<br>
                    AIR 9048.230 6061-0 Sheet<br>
                    AIR 9048.240 6061-T6 Sheet<br>
                    AIR 9049<br></td>
                </tr>
                <tr>
                  <th >6063</th>
                  <td >BS H9 Alloy 6063<br>
                    DTD 372B 6063 Bars and Sections</td>
                  <td >AMS 4156 6063-T6 Extrusions</td>
                  <td >QQ-A-200/9 6063 <br>
                    MIL-P-25995<br>
                    ASTM B210<br>
                    ASTM B221<br>
                    ASTM B241<br>
                    ASTM B345<br>
                    ASTM B429<br>
                    ASTM B483<br>
                    ASTM B491</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6082<br>
                    A96082</th>
                  <td >BS L111 Alloy 6082-T6 Bars and Sections<br>
                    BS L112 Alloy 6082 Forging Stock and Forgings<br>
                    BS L113 Alloy 6082-T6 Sheet and Stripbr>
                    BS L114 Alloy 6082-T6 Tube Drawn<br>
                   BS L115 Alloy 6082-T651 Plate  <br>
BS HE30 6082 Extrusions<br>
                    BS HP30 6082 Plate<br>
                    BS HT30 6082 Tube<br>
                    BS HG30 6082 Wire<br>
                    BS HS30 6082 Sheet</td>
                  <td > </td>
                  <td > </td>
                  <td >WS 3.2315<br>
                    EN 2326 6082-T6 Extruded bar<br>
                    EN 2636 6082-T6 Bar (with peripheral coarse grain control)<br>
                    EN 4273<br>
                    EN 4274 (with peripheral coarse grain control)</td>
                  <td >Alcoa-920<br>
                    Birmetal-071<br>
                    BA 25<br>
                    Durcilium-S<br>
                    Hiduminium-44<br>
                    Anticorodal-090<br>
                    AlMgSi1Mn<br>
                    A-SGM0.7<br>
                    AECMA 2389 Tube<br>
                    AECMA 2390 Tube<br>
                    UNI 3571<br>
                    UNI 9006/4<br>
                    L-3453</td>
                </tr>
                <tr>
                  <th >6101 A</th>
                  <td >BS 91E Alloy 6101 A</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6262</th>
                  <td > </td>
                  <td > </td>
                  <td >QQ-A-225/10 6262 Wire, Rod and Bar</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6463</th>
                  <td >BS E6 Alloy 6463</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
              </tbody>
            </table>
            </div><br>

            <h4>Aluminium Alloy 7000</h4>
            <div class="table-responsive">
            <table class="table-bordered" width="100%" cellpadding="5" cellspacing="0">
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK<br>
                    Specifications</th>
                  <th>US<br>
                    Specifications</th>
                  <th>US Federal<br>
                    Specifications</th>
                  <th>European<br>
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th >7017</th>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7020</th>
                  <td >BS H17 Alloy 7020</td>
                  <td > </td>
                  <td > </td>
                  <td >WS 3.4335<br></td>
                  <td >Alcan GB-D74S<br>
                    BA 733<br>
                    Hiduminium-45<br>
                    EN AW-AlZn4.5Mgl<br>
                    A-Z5G</td>
                </tr>
                <tr>
                  <th >7050<br>
                    A97050</th>
                  <td > </td>
                  <td >AMS 4050 7050-T7451 plate<br>
                    AMS 4107 7050-T74 die forgings<br>
                    AMS 4108 7050-T7452 hand forgings<br>
                    AMS 4201 7050-T7452 die forgings<br>
                    AMS 4340 7050-T76511 extrusions<br>
                    AMS 4342 7050-T74511 extrusions<br>
                    <br>
                    ASTM B247<br>
                    ASTM B316<br>
                    MIL-A-22771<br>
                    QQ-A-430</td>
                  <td > </td>
                  <td >W.S. 3.4144<br>
                    EN 2689<br>
                    EN 3338 7050-T7451 Bar (with peripheral coarse grain control)<br>
                    EN 3982 7050-T7451 plate<br>
                    EN 3983 7050-T7651 plate<br>
                    EN 4449 7050-T76 sheet<br>
                    EN 4450F 7050-T762 sheet</td>
                  <td >ABS 5239<br>
                    AlZn6CuMgZr<br>
                    AIR 9048.740 7050-T7451 plate</td>
                </tr>
                <tr>
                  <th >7075<br>
                    A97075<br>
                    A87075</th>
                  <td >BS 2 L95 Alloy 7075-T651 Plate<br>
                    BS 2 L88 Alloy 7075-T6 Clad Sheet and Strip<br>
                    BS L160 Alloy 7075-T73511 Bars and Sections<br>
                    BS L161 Alloy 7075 Forging Stock and Forgings <br>
                    BS L162 Alloy 7075 Forging Stock and Forgings <br>
                    BS L170 Alloy 7075-T6511 Bars and Sections<br>
                    DTD 5110 7075 Clad Plate<br>
                    DTD 5124 7075 Bars and Sections<br></td>
                  <td >AMS 4038 7075-T651 Superseded by AMS 4045<br>
                    AMS 4039 7075-T651 Superseded by AMS 4049<br>
                    AMS 4044 7075 -0 Sheet and Plate<br>
                    AMS 4045 7075-T6 Sheet and T651 Plate<br>
                    AMS 4046 7075-T6 Alclad one side Sheet, T651 Plate<br>
                    AMS 4048 7075-T0 Alclad Sheet and Plate<br>
                    AMS 4049 7075 -T6 Alclad Sheet and T651 Plate<br>
                    AMS 4078 7075-T351 Plate <br>
                    AMS 4122 7075-T6 Cold finished rod, bar, wire<br>
                    AMS 4123 7075-T651 Cold finished bar, rod <br>
                    AMS 4124 7075-T7351 Cold finished bar, rod, wire<br>
                    AMS 4126 7075-T6 Forgings <br>
                    AMS 4131 7075-T74 Forgings<br>
                    AMS 4139 7075 Forgings (Non-Current)<br>
                    AMS 4141 7075-T73 Die Forgings <br>
                    AMS 4147 7075-T7352 Forgings<br>
                    AMS 4154 7075-T6 Extrusions <br>
                    AMS 4166 7075-T73 Extrusion<br>
                    AMS 4167 7075-T73511 Extrusions <br>
                    AMS 4168 7075-T6511 Extrusions Unstraightened<br>
                    AMS 4169 7075-T6511 Extrusions Straightened <br>
                    AMS 4174 7075-T73 Flash Welded Rings<br>
                    AMS 4186 7075-TF Cold finished bar, rod, wire<br>
                    AMS 4187 7075-0 Cold finished bar, rod, wire</td>
                  <td >QQ-A-250/13 7075-0 Alclad sheet and plate<br>
                    QQ-A-250/13 7075-T6 Alclad sheet and plate<br>
                    QQ-A-250/18 7075-0 Clad one side, sheet and plate<br>
                    QQ-A-250/18 7075-T6 Clad one side, sheet and plate<br>
                    QQ-A-250/24 7075-T7651 Plate<br>
                    QQ-A-250/25 7075 Sheet, clad with7072-T76<br>
                    QQ-A-250/26 7075 Sheet, clad with7011-T76<br>
                    QQ-A-367 Alloy 7075-T6 Forgings<br>
                    MIL-A-22771<br></td>
                  <td >EN 2127</td>
                  <td >AIR 9048.690 7075-T7351 Plate<br>
                    AIR 9048.700 7075-T7351 Plate<br>
                    AIR 9048.710 7075-T7351 Plate<br>
                    AIR 9049</td>
                </tr>
                <tr>
                  <th >7175</th>
                  <td > </td>
                  <td >AMS 4109 7175-T736 Superseded by AMS 4149<br>
                    AMS 4148 7175-T6 Die Forgings<br>
                    AMS 4149 7175-T74 Forgings <br>
                    AMS 4179 7175-T7452 Forgings <br>
                    AMS 4344 7175-T73511 Extrusion<br>
                    MIL-A-22771 7175 T74 / T7452</td>
                  <td > </td>
                  <td >WS 3.4364</td>
                  <td >ABS 5064<br>
                    IPS03-02-000/0008-03<br>
                    DAN 26/422<br>
                    LN 9073<br></td>
                </tr>
              </tbody>
            </table>
            </div>
       <br>
    
<h4>Others</h4>
 <div class="table-responsive">
            <table class="table-bordered" width="100%" cellpadding="5" cellspacing="0">
              <tbody>
                <tr>
                  <th>Alloy Designation</th>
                  <th>UK<br>
                    Specifications</th>
                  <th>US<br>
                    Specifications</th>
                  <th>US Federal<br>
                    Specifications</th>
                  <th>European<br>
                    Specifications</th>
                  <th>Other</th>
                </tr>
                <tr>
                  <th >1145</th>
                  <td > </td>
                  <td >AMS 4011 1145-0 Foil and Light Gauge Sheet</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >1199</th>
                  <td >BS 1 Alloy 1199</td>
                  <td > </td>
                  <td > </td>
                  <td >French A9</td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2004<br>
                    A92004</th>
                  <td > </td>
                  <td >AMS 4208 2004-F Sheet<br>
                    AMS 4209 2004-F Sheet, clad<br></td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2018</th>
                  <td > </td>
                  <td >AMS 4140 2018-T61 Die Forgings</td>
                  <td > </td>
                  <td >QQ-A-367</td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2025</th>
                  <td > </td>
                  <td >AMS 4130 2025-T6 Die Forgings</td>
                  <td > </td>
                  <td >QQ-A-367</td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2090<br>
                    A92090</th>
                  <td > </td>
                  <td >AMS 4232 2090-T86 Extrusion<br>
                    AMS 4251 2090-T83 Sheet<br>
                    AMS 4303 2090-T81 Plate</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2117</th>
                  <td >L86 2117 Rivet Stock</td>
                  <td >AMS 7222</td>
                  <td > </td>
                  <td >WS 3.1305</td>
                  <td >A-U2G - 2117</td>
                </tr>
                <tr>
                  <th >2124<br>
                    A92124</th>
                  <td > </td>
                  <td >AMS 4101 2124-T851 Plate<br>
                    AMS 4221 2124-T8151 Plate<br></td>
                  <td > </td>
                  <td >QQ-A-250/29 T851</td>
                  <td > </td>
                </tr>
                <tr>
                  <th >2319<br>
                    A92319</th>
                  <td > </td>
                  <td >AMS 4191 2319 Welding Wire</td>
                  <td > </td>
                  <td > </td>
                  <td >AWS 5.10 ER 2319</td>
                </tr>
                <tr>
                  <th >4032</th>
                  <td > </td>
                  <td >AMS 4145 4032-T6 Forging</td>
                  <td >QQ-A-367</td>
                  <td > </td>
                  <td >AlSi10Mg</td>
                </tr>
                <tr>
                  <th >4008</th>
                  <td > </td>
                  <td >AMS 4181 4008 Welding wire -<br>
                    AWS A5.10 Class R-A356.0<br></td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >4145</th>
                  <td > </td>
                  <td >AMS 4184 4145 Brazing filler</td>
                  <td >QQ-B-655 Class FS-BA1 Si3</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >4643</th>
                  <td > </td>
                  <td >AMS 4189 4643 Welding wire</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >4032</th>
                  <td > </td>
                  <td >AMS 4318 4032-T86 Bar, cold finished<br>
                    AMS 4319 4032-T651 Bar, cold finished</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >5004</th>
                  <td >DTD 5004 Forging Stock and Forgings</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >5086</th>
                  <td > </td>
                  <td > </td>
                  <td >QQ-A-250/7 5086 sheet and plate</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >5456</th>
                  <td > </td>
                  <td > </td>
                  <td >QQ-A-250/9 5456 Sheet and Plate</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >5754</th>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td >A-G3M</td>
                </tr>
                <tr>
                  <th >6013</th>
                  <td > </td>
                  <td >AMS 4216 6013-T6 Sheet<br>
                    AMS 4347 6013-T4 Sheet</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6056A</th>
                  <td >BS B6 Alloy 6056A</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6060</th>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td >WS 3.3535<br>
                    WS3.3206<br></td>
                  <td >AlMgSi0.5<br>
                    A-GS<br></td>
                </tr>
                <tr>
                  <th >6062</th>
                  <td > </td>
                  <td >AMS 4150 6062-T6 Extrusions<br>
                    AMS 4155 6062-T6 Superseded by AMS 4150</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6066</th>
                  <td >BS 2 L84 Alloy 6066-T4 Bars, Sections</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >6151</th>
                  <td > </td>
                  <td >AMS 4125 6151-T6 Die Forgings, Forged Rings</td>
                  <td >QQ-A-367 <br>
                    MIL-A-22771</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7014</th>
                  <td >BS L171 Alloy 7014 Forgings<br>
                    BS L172 Alloy 7014 Forging Stock<br>
                    DTD 5094A 7014 Forging Stock and Forgings<br>
                    DTD 5024 7014 Forging Stock and Forgings<br>
                    DTD 5044 7014 Bars and Sections<br>
                    DTD 5104A 7014 Forging Stock and Forgings<br>
                    DTD 5110 7014 Clad Plate</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7010</th>
                  <td > </td>
                  <td >AMS 4203 7010-T7351 Plate<br>
                    AMS 4204 7010-T7651 Plate<br>
                    AMS 4205 7010-T3651 /T7451 Plate</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7049</th>
                  <td > </td>
                  <td >AMS 4111 7049-T73 Forgings<br>
                    AMS 4157 7049-T73511 Extrusions<br>
                    AMS 4159 7049-T76511 Extrusions<br>
                    AMS 4200 7049-T7351 Plate</td>
                  <td >QQ-A-367 Alloy 7049 T73</td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7079</th>
                  <td > </td>
                  <td >AMS 4138 7079-T6 Forgings non-current</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7149</th>
                  <td > </td>
                  <td >AMS 4343 7149-T73511 Extrusion</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7150</th>
                  <td > </td>
                  <td >AMS 4252 7150-T7751 Plate<br>
                    AMS 4306 7150-T6151 Plate<br>
                    AMS 4307 7150-T61511 Extrusion<br>
                    AMS 4345 7150-T77511 Extrusion</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7178<br>
                    A95083</th>
                  <td > </td>
                  <td >AMS 4051 7178-0 Alclad Sheet and Plate</td>
                  <td >QQ-A-250/15 T0<br></td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >7475</th>
                  <td > </td>
                  <td >AMS 4084 7475-T61 Sheet<br>
                    AMS 4085 7475-T761 Sheet<br>
                    AMS 4089 7475-T7651 Plate<br>
                    AMS 4090 7475-T651 Plate<br>
                    AMS 4100 7475-T761 Alclad Sheet<br>
                    AMS 4202 7475-T7351 Plate<br>
                    AMS 4207 7475-T61 Sheet Alclad</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >8009</th>
                  <td > </td>
                  <td >AMS 4308 8009-H112 Sheet<br>
                    AMS 4309 8009-H112 Extrusion</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >8011</th>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td >A-FeS</td>
                </tr>
                <tr>
                  <th >8090</th>
                  <td > </td>
                  <td >AMS 4259 8090-T6 Sheet</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
                <tr>
                  <th >Miscellaneous</th>
                  <td >4 L35 Ingots and Casting (Obs)<br>
                    3 L51 Ingots and Castings (Obs)<br>
                    3 L52 Ingots and Castings (Obs)<br>
                    3 L53 Ingots and Castings (Obs)<br>
                    3 L78 Ingots and Castings (Obs)<br>
                    3 L78 Ingots and Castings (Obs)<br>
                    2 L91 Ingots and Castings (Obs)<br>
                    2 L92 Ingots and Castings (Obs)<br>
                    2 L99 Ingots and Castings (Obs)<br>
                    L119 Ingots and Castings<br>
                    L154 Ingots and Castings<br>
                    L155 Ingots and Castings<br>
                    2 L169 Ingots and Castings<br>
                    L173 Ingots and Castings<br>
                    L174 Ingots and Castings<br>
                    DTD 150A 7017M Forging Stock and Forgings<br>
                    DTD 246C Forging Stock and Forgings<br>
                    DTD 297A Forging Stock and Forgings<br>
                    DTD 342B Forging Stock and Forgings<br>
                    DTD 716B Ingots and Casting<br>
                    DTD 722 Ingots and Casting<br>
                    DTD 727 Ingots and Casting<br>
                    DTD 735B Ingots and Casting<br>
                    DTD 5008 Ingots and Casting<br>
                    DTD 5018 Ingots and Casting<br>
                    DTD 5114 Bars and Sections<br>
                    DTD 5120B Plate<br>
                    DTD 5130 Plate<br>
                    DTD 5636 Forgings BS 2L85 Forging Stock and Forgings</td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                  <td > </td>
                </tr>
              </tbody>
            </table>
            </div>
          </div>
        </div>
        <br>
        
        
        <br/>
        <br/>
       
        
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

export default AluminiumAlloysForgingManufacturerPage;
