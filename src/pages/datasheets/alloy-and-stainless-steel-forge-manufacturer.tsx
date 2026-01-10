import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const AlloyAndStainlessSteelForgeManufacturerPage = () => {
  const displayTitle = "Alloy Steel  Forging";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Alloy Steel  Forging</title>
        <meta name="description" content="Alloy And Stainless Steel forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
<h4>
  British Standards <br />
</h4><br />
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>British Aerospace<br />
        Standards</th>
      <th>Commercial<br />
        Standards</th>
      <th>US Aerospace/<br />
        Military</th>
      <th>US Commercial<br />
        AISI</th>
      <th>European</th>
      <th>UNS</th>
    </tr>
    <tr>
      <td>BS 7S1<br />
        MSRR 6049<br />
        Steel Non-Corrosion Resistant</td>
      <td> </td>
      <td>MIL-S-16974 E 1040</td>
      <td>AISI 1030<br />
        AISI 1035<br />
        AISI 1038</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 4 S14<br />
        MSRR 6064<br />
        Steel, Non-corrosion resistant</td>
      <td>045M10<br />
        060A15<br />
        080A15<br />
        080M15 <br />
        EN32A/ EN32C</td>
      <td>MIL-S-16974E-1 1015<br />
        MIL-S-16974E-2<br /></td>
      <td>AISI 1012<br />
        AISI 1016<br /></td>
      <td>AFNOR CC10<br />
        AFNOR CC12<br />
        WS 1.1144<br />
        WS 1.0301<br />
        WS 1.0401</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 5S15<br />
        MSRR 6004<br />
        Steel, Non-corrosion resistant</td>
      <td>EN33</td>
      <td> </td>
      <td> </td>
      <td>WS 1.5637</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 5S21<br />
        Steel, Non-corrosion resistant</td>
      <td>060A15<br />
        080A15<br />
        080M15 (EN 32C)<br />
        EN3 / EN3D</td>
      <td>AMS 5070</td>
      <td>AISI 1022<br />
        SIS 1450</td>
      <td>AFNOR XC18SN</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 4S28<br />
        Steel, Non-corrosion resistant</td>
      <td>835M30<br />
        EN30B</td>
      <td> </td>
      <td> </td>
      <td>AFNOR 30NCD16<br />
        AFNOR 35NCD16<br />
        WS 1.2766<br />
        NiCrMo16</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 3S61<br />
        Steel, Corrosion resistant</td>
      <td>403S17<br />
        410S21 (EN56A)<br />
        EN58<br /></td>
      <td>AMS 5613<br />
        MIL-L-24128<br />
        MIL-L-862B 403<br />
        MIL-S-862B 410</td>
      <td>AISI 410<br />
        SAE 51410</td>
      <td>AFNOR Z12C13<br />
        WS 1.4006<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 3S62<br />
        MSRR 6602<br />
        Steel, Corrosion resistant<br /></td>
      <td>420S37 (EN56C)<br />
        420S62 (EN56B)<br /></td>
      <td>MIL-S-862B 420</td>
      <td>AISI 420<br />
        SAE 51420</td>
      <td>AFNOR Z20C13<br />
        WS 1.4014<br />
        WS 1.4021<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 7S80<br />
        MSRR 6573<br />
        Steel, Corrosion resistant <br />        431 <br />
        </td>
      <td>431S29<br />
        EN 57<br /></td>
      <td>AMS 5628<br />
        MIL-S-86213 431<br />
        MIL-S-8967 (ASG)<br />
        MIL-S-187320</td>
      <td>AISI 431<br />
        SAE 51431</td>
      <td>Z15CN17-03<br />
        BACM 85<br />
        WS 1.4044<br />
        WS 1.4057<br />
        X22CrNi17<br />
        X16CrNi16</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 5S82<br />
        MSRR 6009<br />
        MSRR 6055<br />
        Steel, Non-corrosion resistant</td>
      <td>835A15 / 835M15 / 835H15<br />
        EN39 / EN39B</td>
      <td>AMS 6264</td>
      <td> </td>
      <td>AFNOR 16NCD17<br />
        WS 1.6723</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S92<br />
        Steel, Non-corrosion resistant</td>
      <td>150M19<br />
        EN14A</td>
      <td> </td>
      <td>AISI 1024 / SAE 1024<br />
        AISI 1027 / SAE 1027</td>
      <td>WS 1.5065</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S93<br />
        MSRR 6075<br />
        Steel, Non-corrosion resistant</td>
      <td>060A37<br />
        080M36<br />
        080S37 (EN8B)<br />
        080M40<br />
        2S113<br /></td>
      <td>AMS 5080E<br />
        MIL-S-16974E 1040-1<br />
        MIL-S-16974E 1040-2</td>
      <td>AISI 1035 / SAE 1035<br />
        AISI 1038 / SAE 1038<br />
        AISI 1040 / SAE 1040</td>
      <td>AFNOR CC45<br />
        WS 1.0503</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S97<br />
        MSRR 6084<br />
        Steel, Non-corrosion resistant</td>
      <td>826M31<br />
        EN25</td>
      <td> </td>
      <td> </td>
      <td>30NiCrMo12</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S98<br />
        Steel, Non-corrosion resistant<br /></td>
      <td>824M40<br />
        EN26</td>
      <td> </td>
      <td> </td>
      <td>WS 1.6745</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S99<br />
        Steel, Non-corrosion resistant</td>
      <td>826M40<br />
        EN26</td>
      <td>S99</td>
      <td> </td>
      <td>WS 1.6745<br />
        40NiMoCr10-5</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 4S106<br />
        MSRR 6001<br />
        Steel, Non-corrosion resistant</td>
      <td>722M24<br />
        EN40B<br /></td>
      <td>S98</td>
      <td> </td>
      <td>WS 1.7365<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S120<br />
        Steel, Non-corrosion resistant</td>
      <td>826M31<br />
        EN25<br /></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S124<br />
        Steel, Corrosion resistant</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S126<br />
        Steel, Corrosion resistant</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S129<br />
      Steel, Corrosion resistant<br />        321</td>
      <td>321S20<br />
        321S12<br />
        EN58B / EN58C</td>
      <td>AMS 5645<br />
        MIL-S-862B 321<br />
        MIL-S-27419 321<br /></td>
      <td>AISI 321 / SAE 30321</td>
      <td><p>AFNOR Z10CNT18-11<br />
        AFNOR Z6CNT18-11<br />
        WS 1.4541<br />
        X10CrNiTi18-9</p></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S130<br />
        MSRR 6522<br />
        Steel, Corrosion resistant<br /></td>
      <td>347S17<br />
        EN58F / EN58G<br />
        347</td>
      <td>AMS 5646<br />
        MIL-S-862B 347<br />
        MIL-S-27419 347</td>
      <td>AISI 347 / SAE 303047</td>
      <td>AFNOR Z26CrNb18-11<br />
        AFNOR Z6CNNb18-11<br />
        WS 1.4550<br />
        XCrNiNb18-9</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 3S132<br />
        Steel, suitable for nitriding</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S134<br />
        Steel, suitable for nitriding</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S135<br />
        MSRR 6040<br />
        Steel, Non-corrosion resistant</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S140<br />
        MSRR 6017<br />
        Steel, Non-corrosion resistant</td>
      <td>817M40<br />
        EN24<br /></td>
      <td> </td>
      <td> </td>
      <td>30NiCrMo12</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S141</td>
      <td>410S21<br />
        EN56A<br />
        410<br /></td>
      <td>AMS 5613<br />
        MIL-S-862B 403<br />
        MIL-L-24128</td>
      <td>AISI 410 / SAE 51410</td>
      <td>AFNOR Z10C13<br />
        AFNOR Z12C13<br />
        WS 1.4006<br />
        X10Cr13</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S142<br />
        Steel, Non-corrosion resistant</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>AFNOR 25CD4<br />
        WS 1.7218<br />
        25CrMo4<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S143<br />
        MSRR 6537<br />
        Steel, Corrosion resistant</td>
      <td>FV520B<br />
        DEF STAN 95-14<br /></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 2S144<br />
        Steel, Corrosion resistant</td>
      <td>FV520B<br />
        DEF STAN 95-14<br /></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS 3S145<br />
        Steel, Corrosion resistant</td>
      <td>FV520B<br />
        DEF STAN 95-14</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S150<br />
        Steel, Corrosion resistant<br /></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S151<br />
        Steel, Corrosion resistant<br />
        Aerospace Stainless Steel<br />
        MSRR 6503 <br /></td>
      <td>Jethete M152</td>
      <td>AMS 5719</td>
      <td> </td>
      <td>WS 1.4933<br />
        WS 1.4938<br />
        WS 1.4939<br />
        Z12CNDV12<br />
        AECMA FE-RM37<br />
        X11CrNiMo12</td>
      <td>UNS S64152</td>
    </tr>
    <tr>
      <td>BS S154<br />
        BS 2S96<br />
        MSRR 6043<br />
        Steel, Non-corrosion resistant<br /></td>
      <td>826M31<br />
        EN25<br /></td>
      <td> </td>
      <td> </td>
      <td>30NiCrMo12</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S155<br />
        Steel, Non-corrosion resistant</td>
      <td>300M</td>
      <td>AMS 6257</td>
      <td>SAE E4340M<br />
        AISI 300M</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S157<br />
        MSRR 6061<br />
        Steel, Non-corrosion resistant<br /></td>
      <td>832M13 / 832H13<br />
        EN36A / EN36C</td>
      <td> </td>
      <td> </td>
      <td><p>AFNOR 16NCD16<br />
        AFNOR 16NCD13<br />
        WS 1.6657<br />
        14NiCrMo13-4</p></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S159 <br />
        Aerospace Stainless Steel</td>
      <td>Jethete M152</td>
      <td>AMS 5719</td>
      <td> </td>
      <td>WS 1.4933<br />
        WS 1.4938<br />
        WS 1.4939<br />
        Z12CNDV12<br />
        AECMA FE-PM37<br />
        X11CrNiMo12</td>
      <td>UNS S64152</td>
    </tr>
    <tr>
      <td>BS S162<br />
        DTD 5212<br />
        MSRR 6551<br />
        Maraging Steel<br /></td>
      <td>Maraging 250</td>
      <td>AMS 6512</td>
      <td>MIL-S-1.6359<br />
        MIL-S-46850</td>
      <td>WS 1.6359<br />
        MAT 102<br />
        MIA 101<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S510<br />
        MSRR 6057<br />
        Steel, Non-corrosion resistant</td>
      <td>060A20<br />
        070M20<br />
        EN3A / EN3C</td>
      <td> </td>
      <td>AISI 1020 / SAE 1020</td>
      <td>AFNOR XC18<br />
        WS 1.0619</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S511<br />
        MSRR 6058<br /></td>
      <td>EN2A</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S514<br />
        BS S515<br />
        Steel, Non-corrosion resistant</td>
      <td>EN14A / EN14B<br />
        150M19</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S516<br />
        Steel, Non-corrosion resistant</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>WS 1.0912</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S518<br />
        Steel, Non-corrosion resistant</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S524 (Ti stabilised)<br />
        MSRR 6565<br />
        Steel, Corrosion resistant</td>
      <td>321</td>
      <td>AMS 5689</td>
      <td>SAE 30321<br /></td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S526 (Ti stabilised)<br />
        MSRR 6561<br />
        Steel, Corrosion resistant</td>
      <td>321S31<br />
        321</td>
      <td>AMS 5689</td>
      <td>SAE 30321<br /></td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S527 (Nb stabilised)<br />
        MSRR 6523<br />
        Steel, Corrosion resistant</td>
      <td>347S17<br />
        347</td>
      <td>AMS 5512</td>
      <td> </td>
      <td>WS 1.4546</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S534<br />
        Steel, Non-corrosion resistant</td>
      <td>4130</td>
      <td>AMS 6350</td>
      <td>AISI 4130</td>
      <td>WS 1.7214<br />
        25CD45</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS S535<br />
        Steel, Non-corrosion resistant</td>
      <td>4130</td>
      <td>AMS 6350</td>
      <td>AISI 4130</td>
      <td>WS 1.7214<br />
        25CD45</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS T45<br />
        Carbon Steel tube</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS T60<br />
        Alloy Steel tube</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS T64<br />
        Carbon Steel tube</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS T66<br />
        Stainless steel tube</td>
      <td>347</td>
      <td> </td>
      <td> </td>
      <td>Z10CNNb18-11<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td>BS T67<br />
        Stainless steel tube</td>
      <td>321</td>
      <td> </td>
      <td> </td>
      <td>WS 1.4541<br />
        Z10CNNb18-11</td>
      <td> </td>
    </tr>
    <tr>
      <td>BS T68<br />
        Stainless steel tube</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>BS T72<br />
        Stainless steel tube</td>
      <td>347</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>DTD 5082<br />
        Steel, Non-corrosion resistant</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>AFNOR 25C04<br />
        WS 1.7218</td>
      <td> </td>
    </tr>
    <tr>
      <td>FORTIWELD<br />
        MSRR 6078</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
  </tbody>
</table>
</div>
<h4>&nbsp;</h4>
<h4>300 Series<br />
</h4>
<br />
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>US Aerospace/Military</th>
      <th>US Commercial</th>
      <th>British Specification</th>
      <th>European Specification</th>
      <th>Other</th>
    </tr>
    <tr>
      <td>301 Annealed</td>
      <td>AMS 5901 Annealed sheet /strip<br />
        AMS 5902 3/4 Hard Sheet / Strip<br />
        MIL-S-5059<br /></td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A666 / ASME SA666</td>
      <td>BS 970; 301S21</td>
      <td>WS 1.4324<br />
        AFNOR Z21CN17-08</td>
      <td>UNS S30100</td>
    </tr>
    <tr>
      <td><p>301 1/4 Hard</p></td>
      <td>AMS 5517 1/4 Hard Sheet /Strip<br />
        MIL-S-5059</td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A666 / ASME SA666<br /></td>
      <td>BS 970; 301S21<br /></td>
      <td>WS 1.4324<br />
        AFNOR Z21CN17-08</td>
      <td>UNS S30100</td>
    </tr>
    <tr>
      <td>301 1/2 Hard</td>
      <td>AMS 5518 1/2 Hard Sheet / Strip<br />
        MIL-S-5059<br /></td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A666 / ASME SA666</td>
      <td>BS 970; 301S21</td>
      <td>WS 1.4324<br />
        AFNOR Z21CN17-08</td>
      <td>UNS S30100</td>
    </tr>
    <tr>
      <td>301 Full Hard</td>
      <td>AMS 5519 Full Hard Sheet / Strip<br />
        MIL-S-5059<br /></td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A666 / ASME SA666</td>
      <td>BS 970; 301S21</td>
      <td>WS 1.4324<br />
        AFNOR Z21CN17-08</td>
      <td>UNS S30100</td>
    </tr>
    <tr>
      <td>302</td>
      <td>AMS 5500 Laminated sheet<br />
        AMS 5515 Sheet / strip Hi Ductility<br />
        AMS 5516 Sheet / strip / plate<br />
        AMS 5600 Laminated sheet<br />
        AMS 5636 Bar Cold Drawn 100ksi<br />
        AMS 5637 Bar Cold Drawn 125ksi<br />
        MIL-S-5059<br />
        MIL-S-22499</td>
      <td>ASTM A240 / ASME SA240<br />
        AISI 302</td>
      <td>BS 970; 302S25 / 302S17<br />
        EN58A / EN58E<br /></td>
      <td>WS 1.4300<br />
        WS 1.4301<br />
        WS 1.4841<br />
        AFNOR Z10CN18-09<br />
        AFNOR Z6CN18-09</td>
      <td>UNS S30302</td>
    </tr>
    <tr>
      <td>303<br />
        303Se<br />
        303Sulf</td>
      <td>AMS 5635 303Pb Bar / forging<br />
        AMS 5638 Bar / wire / forging<br />
        AMS 5640 Type 1 303Sulf Bar<br />
        AMS 5640 Type 2 303Se Bar<br />
        AMS 5641 303Se Free machine Bar<br />
        ASM 5738 Free mach, High yield str<br />
        MIL-S-7720<br />
        MIL-W-52263<br />
        QQ-S-763<br />
        QQ-S-764</td>
      <td>ASTM A320 Grade B8F Cl1<br />
        ASTM A320 Grade B8F Cl2<br />
        ASTM A484 / ASME SA484<br />
        ASTM A582 /ASME SA582<br />
        AISI 303<br /></td>
      <td>BS 970; 303S21<br />
        BS 970; 303S41<br />
        EN58AM</td>
      <td>WS 1.4305<br />
        X8CrNiS18-9<br />
        AFNOR Z10CNF18-09<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td><p>304<br />
        304L<br />
        304LVM (Vac Melt)</p>
        <p>304 Tube</p></td>
      <td>AMS 5501 Sheet / strip 125ksi<br />
        AMS 5511 Sheet /strip (ann)<br />
        AMS 5513 Sheet / strip (ann)<br />
        AMS 5560 Seamless tube<br />
        AMS 5563 1/4Hd seamless/welded <br />
        AMS 5564 1/8Hd seamless/welded <br />
        AMS 5565 Welded tube<br />
        AMS 5566 Seamless/welded tube<br />
        AMS 5567 Seamless/welded tube<br />
        AMS 5569 Seamless/ welded tube<br />
       AMS 5575 Welded tube<br />
        AMS 5639 Bar / Forgings (304)<br />
       AMS 5647 Bar/Forgings (304L)<br />
        MIL-T-8506 Seamless /welded tube<br />
        MIL-T-5695 Seamless / welded tube<br />
        MIL-T-6845 Seamless / welded<br />
        MIL-T-8504 Seamless/welded tube<br />
        MIL-T-6737 Welded tube<br />
        QQ-S-763</td>
      <td>ASTM A276 / ASME SA276<br />
        ASTM A479 / ASME SA479<br />
        ASTM A484 / ASME SA484</td>
      <td>BS 970; 304S31 / 304S12<br /></td>
      <td>WS 1.4306<br />
        AFNOR Z2CN18-10</td>
      <td>UNS S30400<br />
        UNS S30403</td>
    </tr>
    <tr>
      <td>309</td>
      <td>AMS 5523 Sheet / strip / plate<br />
        AMS 5574 Seamless tube<br />
        AMS 5650 Bar / tube / forgings<br />
       AMS 5650 Bar Stock List <br />
        AMS QQ-A-793</td>
      <td>ASTM A276 / ASME SA276<br />
        ASTM A479 / ASME SA479<br />
        ASTM A484 / ASME SA484<br />
        ASTM A314 / ASME SA314<br />
        ASTM A580 / ASME SA580</td>
      <td>BS 970; 309S24</td>
      <td>WS 1.4828<br />
        AFNOR Z15CN24-13<br /></td>
      <td>UNS 30900 (309)<br />
        UNS 30908 (309S)</td>
    </tr>
    <tr>
      <td>310<br />
        310S<br />
       310S Tube</td>
      <td>AMS 5521 Sheet / strip / plate<br />
        AMS 5572 Seamless tube<br />
        AMS 5577 Welded tube<br />
        AMS 5651 Bar / wire / forging<br />
        QQ-S-763<br /></td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A167 / ASME SA167<br />
        ASTM A276 / ASME SA276<br />
        ASTM A479 / ASME SA479<br />
        ASTM A484 / ASME SA484<br />
        ASTM A176 / ASME SA176</td>
      <td>BS 970; 310S24</td>
      <td>WS 1.4842<br />
        WS 1.4845<br />
        AFNOR Z12CN25-20<br /></td>
      <td>UNS S31000 (310)<br />
        UNS S31008 (310S)<br /></td>
    </tr>
    <tr>
      <td>316<br />
        316L<br />
        316LVM (Vac Melt)<br />
        316Ti<br />
       316 Tube <br /></td>
      <td>AMS 5507 Sheet / strip/ plate (316L)<br />
        AMS 5524 Sheet / strip / plate (316)<br />
       AMS 5573 Seamless tube<br />
        AMS 5584 Seamless/welded tube<br />
        AMS 5648 Bar / wire / forging (316)<br />
        AMS 5649 Bar / wire / forging (FM)<br />
        AMS 5653 Bar / wire / forging (316L)<br />
        QQ-S-763<br />
        AMS-S-7720<br />
        MIL-S-5059<br />
        MIL-S-7720</td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A167 / ASME SA167<br />
        ASTM A666<br />
        ASTM A276 / ASME SA276<br />
        ASTM A479 / ASME A479<br />
        ASTM A484 / ASME SA484<br />
        ASTM F138<br />
        ASTM A320 Grd B8M<br />
        ASTM A193 Grd B8M Cl1</td>
      <td>BS 970; 316S31 / 316S12<br />
        EN 58J</td>
      <td>WS 1.4401<br />
        WS 1.4404<br />
        WS 1.4427<br />
        WS 1.4435<br />
        WS 1.4441<br />
        WS 1.4571<br />
        AFNOR Z6CND17-11<br />
        AFNOR Z2CND17-12<br /></td>
      <td>UNS S31600<br />
        UNS S31603</td>
    </tr>
    <tr>
      <td>317<br />
        317L<br /></td>
      <td>QQ-S-763</td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A249 / ASME SA249<br />
        ASTM A312 / ASME SA312<br />
        ASTM A409 / ASME A409<br />
        ASTM A276 / ASME SA276<br />
        ASTM A478 / ASME A478<br />
        ASTM A479 / ASME A479<br />
        ASTM A314 / ASME SA314<br />
        ASTM A473 / ASME SA473<br />
        ASTM A182 / ASME A182<br />
        ASTM A403 / ASME SA403</td>
      <td>BS 970; 317S16 / 317S12</td>
      <td>WS 1.4438<br />
        AFNOR Z8CND19-15</td>
      <td>UNS S31700 (317)<br />
        UNS S31703 (317L)<br /></td>
    </tr>
    <tr>
      <td>321<br />
        321 Tube</td>
      <td>AMS 5510 Sheet / strip / plate<br />
       AMS 5557 Welded/seamless tube<br />
        AMS 5559 Welded / thin wall tube<br />
       AMS 5570 Seamless tube<br />
       AMS 5576 Welded tube<br />
        AMS 5645 Bars / wire / forging<br />
        MIL-S-6721<br />
        MIL-T-8606 Seamless tube<br />
        MIL-T-8606 Welded tube <br />
        MIL-T-8808 Seamless tube<br />
        MIL-T-8808 Welded tube<br />
        QQ-S-766<br /></td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A167 / ASME SA167<br />
        ASTM A193 Grade B8T CL1<br />
        ASTM A276 / ASME SA276<br />
        ASTM A314 / ASME SA314<br />
        ASTM A320 Grade B8T<br />
        ASTM A479 / ASME A479<br />
        ASTM A484 / ASME SA484<br />
        AISI 321</td>
      <td>BS 2S129<br />
        BS T67 Tube<br />
        BS S524 Sheet<br />
        BS S526 Sheet<br />
        BS 970; 321S31<br />
        EN58B</td>
      <td>WS 1.4541<br />
        Z10CnNb18-11</td>
      <td>UNS S32100</td>
    </tr>
    <tr>
      <td>330<br />
        RA330</td>
      <td>AMS 5592 Sheet / strip/ plate<br />
        AMS 5716 Bars / wire / forging<br />
        AMS 5716 Bar Stock List <br /></td>
      <td>ASTM B511 / ASME SB511<br />
        ASTM B512 / ASME SB512<br />
        ASTM B535 / ASME SB535<br />
        ASTM B536 / ASME SB536<br />
        ASTM B710 / ASME SB710<br />
        ASTM B739 / ASME SB739</td>
      <td> </td>
      <td>WS 1.4886</td>
      <td>UNS N08330</td>
    </tr>
    <tr>
      <td>347<br />
        347H<br />
        347 Tube</td>
      <td>AMS 5512 Sheet / strip / plate<br />
        AMS 5556 Seamless/ welded tube<br />
        AMS 5558 Welded /thin wall tube<br />
        AMS 5571 Seamless tube<br />
        AMS 5575 Welded tube<br />
        AMS 5646 Bars / wire / forging<br />
        AMS 5654 Bars (aircraft quality)<br />
        AMS 5674 Wire<br />
        AMS 5680 Wire<br />
        QQ-S-763<br />
        MIL-T-6737<br />
        MIL-T-8606 Seamless tube<br />
        MIL-T-8606 Welded tube <br />
        MIL-T-8808 Seamless tube<br />
        MIL-T-8808 Welded tube<br />
        MIL-S-6721</td>
      <td>ASTM A240 / ASME SA240<br />
        ASTM A167 / ASME SA167<br />
        ASTM A276 / ASME SA276<br />
        ASTM A314 / ASME SA314<br />
        ASTM A479 / ASME A479</td>
      <td>BS 2S130<br />
        BS 2T66 Tube<br />
        BS T72 Tube<br />
        BS S527 Sheet<br />
        BS 970; 347S17<br />
        EN58F / EN58G<br />
        MSRR 6522<br />
        MSRR 6524</td>
      <td>WS 1.4544<br />
        WS 1.4546<br />
        WS 1.4550<br />
        WS 1.5446*<br />
        AFNOR Z6CNNb18-11</td>
      <td>UNS S30347</td>
    </tr>
  </tbody>
</table>
</div>
<h4>&nbsp;</h4>
<h4>400 Series<br />
</h4>
<br />
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>US Aerospace/Military</th>
      <th>US Commercial</th>
      <th>British Specification</th>
      <th>European Specification</th>
      <th>Other</th>
    </tr>
    <tr>
      <td>410<br />
        410Mod<br /></td>
      <td>AMS 5504 Sheet / strip / plate<br />
        AMS 5505 Sheet / strip / plate (Mod)<br />
        AMS 5591 Seamless tube<br />
        AMS 5609 Bars / wire<br />
        AMS 5611 Bars / wire / forging<br />
        AMS 5612 Bars / wire / forging<br />
        AMS 5613 Bars / wire / forging<br />
        AMS 5614 Bars / wire / forging<br />
        QQ-S-763<br />
        QQ-S-766</td>
      <td>ASTM A176 / ASME SA176<br />
        ASTM A240 / ASME SA240<br />
        ASTM A276 / ASME SA276<br />
        ASTM A479 / ASME A479<br />
        ASTM A493 / ASME SA493<br />
        ASTM A580 / ASME SA580<br />
        ASTM F899<br /></td>
      <td> </td>
      <td> </td>
      <td>UNS S41000</td>
    </tr>
    <tr>
      <td>416<br />
        416Se<br /></td>
      <td>AMS 5610 T2 Bar (free machining)<br />
        QQ-S-763<br />
        QQ-S-764<br />
        MIL-W-52263<br />
      AMS 5610 Bar Stock List</td>
      <td>ASTM A484 / ASME SA484<br />
        ASTM A582 /ASME SA582<br />
        AISI 416</td>
      <td>BS 970; 416S29 / 416S37 / 416S41<br />
        BS 970; 416S21<br />
        EN56AM/ EN56BM / EN56CM</td>
      <td>WS 1.4005<br />
        AFNOR Z12CF13</td>
      <td>UNS S41600<br />
        EMS 537<br /></td>
    </tr>
    <tr>
      <td>420<br /></td>
      <td>AMS 5506 Sheet / strip / plate<br />
        AMS 5620 Bars / forging (free mach)<br />
        AMS 5621 Bars / wire / forgings<br />
        QQ-S-763<br />
       AMS 5620/ 5621 Bar Stock List</td>
      <td>ASTM A276 / ASME SA276<br />
        ASTM A314 / ASME SA314<br />
        ASTM A484 / ASME SA484<br />
        ASTM A580 / ASME SA580</td>
      <td>BS 970; 420S37 / 420S29 / 420S45<br />
        EN56B / EN56C / EN56D</td>
      <td>WS 1.3541<br />
        WS 1.4024<br />
        WS 1.4028<br />
        AFNOR Z20C13</td>
      <td>UNS S42000</td>
    </tr>
    <tr>
      <td>420F</td>
      <td>AMS 5620 Bars (free machining)<br />
        QQ-S-764<br />
        AMS 5620 Bar Stock List</td>
      <td>ASTM A582 /ASME SA582<br />
        ASTM A484 / ASME SA484</td>
      <td> </td>
      <td> </td>
      <td>UNS 42020</td>
    </tr>
    <tr>
      <td>422</td>
      <td>AMS 5655 Bars / wire/ forging H&amp;T<br />
        MIL-S-861<br />
        AMS 5655 Bar Stock List</td>
      <td>ASTM A565 Grade 616<br />
        AISI 616</td>
      <td>BS 970; 442S19<br />
        EN61</td>
      <td> </td>
      <td>UNS S42200<br /></td>
    </tr>
    <tr>
      <td>430<br />
        430F<br />
        430FR</td>
      <td>AMS 5627 Bars / wire / forgings<br />
        AMS 5503 Sheet / strip / plate<br />
        QQ-S-763<br />
        QQ-S-764<br />
        QQ-S-766<br />
        MIL-W-52263<br />
        AMS 5627 Bar Stock List</td>
      <td><p>ASTM A276 / ASME SA276<br />
        ASTM A479 / ASME A479<br />
        ASTM A484 / ASME SA484</p></td>
      <td>BS 970; 430S17 / 430S15<br />
        EN60</td>
      <td>WS 1.4016<br />
        WS 1.4104<br />
        AFNOR Z8C17<br />
        AFNOR Z10CF17 (430F)</td>
      <td>UNS S43000<br /></td>
    </tr>
    <tr>
      <td>431<br />
      S80</td>
      <td>AMS 5628 Bars / wire / forgings<br />
        AMS-S-18732<br />
        MIL-S-18732<br />
        QQ-S-763<br />
       AMS 5628 Bar Stock List</td>
      <td>STM A276 / ASME SA276<br />
        ASTM A478 / ASME A478<br />
        ASTM A314 / ASME SA314<br />
        ASTM A484 / ASME SA484<br />
        ASTM A580 / ASME SA580</td>
      <td><p>BS 7S80<br />
        BS 970; 431S29<br />
        EN57<br />
      </p></td>
      <td> </td>
      <td>UNS S43100<br />
        DMS-1565</td>
    </tr>
    <tr>
      <td>440A</td>
      <td>AMS 5631 Bars / wire / forgings<br />
        AMS 5632 440F Bars / forging<br />
        QQ-S-763</td>
      <td>ASTM A276 / ASME SA276<br />
        ASTM A473 / ASME SA473<br />
        ASTM A314 / ASME SA314<br />
        ASTM A484 / ASME SA484<br />
        ASTM A580 / ASME SA580<br /></td>
      <td> </td>
      <td> </td>
      <td>UNS S44002</td>
    </tr>
    <tr>
      <td>440B</td>
      <td> </td>
      <td>AISI 440B</td>
      <td> </td>
      <td>WS 1.4112<br />
        X90CrMoV18<br /></td>
      <td>UNS S44003</td>
    </tr>
    <tr>
      <td>440C<br />
        440C Vac Melt</td>
      <td>AMS 5618 Bars / wire / forging (VM)<br />
        AMS 5630 Bars / wire / forging<br />
        AMS 5880 Bars / wire (bearing apps)<br />
        QQ-S-763</td>
      <td>ASTM A276 / ASME SA276<br />
        ASTM A314 / ASME SA314<br />
        ASTM A473 / ASME SA473<br />
        ASTM A484 / ASME SA484<br />
        ASTM A493 / ASME SA493<br />
        ASTM A756 / ASME SA756<br />
        ASTM A580 / ASME SA580<br />
        AISI 440C</td>
      <td> </td>
      <td>WS 1.4125<br />
        AFNOR Z100CD17<br />
        X105CrMo17</td>
      <td>UNS S44004<br />
        RBO 160-064</td>
    </tr>
    <tr>
      <td>446</td>
      <td>QQ-S-763</td>
      <td>ASTM A276 / ASME SA276<br />
        ASTM 446-1<br />
        AISI 446</td>
      <td> </td>
      <td><p>WS 1.4749<br />
        DIN X18CrN28<br />
        SS 2322<br />
      </p></td>
      <td>UNS S44600</td>
    </tr>
    <tr>
      <td>455<br />
        Custom 455</td>
      <td>AMS 5578 Welded tube<br />
        AMS 5617 Gr 1 Bar<br />
        AMS 5617 Gr 2 Bar<br />
        AMS 5860 Sheet / strip / plate<br />
        MIL-S-83311<br />
        AMS 5617 Bar Stock List</td>
      <td>ASTM A564 / ASME SB564<br />
        ASTM A693 Grade XM16<br />
        HMS 6 1093 Rev G</td>
      <td> </td>
      <td> </td>
      <td>UNS 45500</td>
    </tr>
    <tr>
      <td>465<br />
        Custom 465</td>
      <td>AMS 5936 Bar / wire / forging</td>
      <td>ASTM A693<br />
        ASTM A564<br />
        ASTM F899<br />
        MMPDS-01</td>
      <td> </td>
      <td> </td>
      <td>UNS S46500<br /></td>
    </tr>
  </tbody>
</table>
</div>
<h4>&nbsp;</h4>
<h4>PH Grades<br />
</h4>
<br />
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>US Aerospace/Military</th>
      <th>US Commercial</th>
      <th>British Specification</th>
      <th>European Specification</th>
      <th>Other</th>
    </tr>
    <tr>
      <td>13-8Mo<br /></td>
      <td>AMS 5629 Bar Type 1 Vac Melt<br />
        AMS 5629 Bar Stock List <br />
        AMS 5864 Plate<br /></td>
      <td>ASTM A 564 Grade XM13<br />
        ASME SA564 Grade XM13<br />
        ASTM A693 / ASME SA693<br />
        ASTM A705 / ASME SA705</td>
      <td> </td>
      <td> </td>
      <td>UNS S13800<br />
        DMS 2100<br />
        HMS 5 1105</td>
    </tr>
    <tr>
      <td><p>15-5Ph</p></td>
      <td>AMS 5659 Bars / Forgings<br />
        AMS 5826 Welding wire<br />
        AMS 5862 sheet / strip / plate<br />
        AMS-H-6875</td>
      <td>ASTM A484 / ASME SA484<br />
        ASTM A564 Grade XM12<br /></td>
      <td> </td>
      <td>WS 1.4545</td>
      <td>UNS S15500<br />
        BAC-5619</td>
    </tr>
    <tr>
      <td>15-7Mo</td>
      <td>AMS 5520 Sheet / strip / plate<br />
        AMS 5657 Bars / forgings</td>
      <td><br />
        ASTM A693 Grade 632<br />
        ASTM A564</td>
      <td> </td>
      <td> </td>
      <td>UNS S15700</td>
    </tr>
    <tr>
      <td>17-4Ph</td>
      <td>AMS 5604 Sheet / Strip / Plate<br />
        AMS 5622 (Vac Melt) Bar<br />
        AMS 5642 Bar<br />
       AMS 5643 Bar<br />
        MIL-S-25043<br />
        17-4 Tube</td>
      <td><p>ASTM A564 Grade 630<br />
        ASTM A484 / ASME SA484<br />
        ASTM A564 / ASME SA564<br />
        ASTM A693 / ASME SA693</p></td>
      <td> </td>
      <td>WS 1.4542<br />
        X5CrNiCuNb16-4<br />
        AFNOR Z6CNU1704</td>
      <td>UNS S17400</td>
    </tr>
    <tr>
      <td>17-7Ph</td>
      <td>AMS 5528 Sheet / Strip / Plate<br />
        AMS 5529 Sheet/ Strip- Cond C<br />
        AMS 5568 Welded Tubing<br />
        AMS 5644 Bars / Forgings<br />
        AMS 5678 Wire<br />
        AMS 5824 Welding wire<br />
        MIL-S-25043</td>
      <td>ASTM A313 / ASME SA313<br />
        ASTM A564 / ASME SA564<br />
        ASTM A579 / ASME SA579<br />
        ASTM A693 / ASME SA693<br />
        ASTM A705 / ASME SA705</td>
      <td>BS S528<br />
        BS S529</td>
      <td> </td>
      <td>UNS S17700</td>
    </tr>
  </tbody>
</table>
</div>
<h4>&nbsp;</h4>
<h4>Special Steels<br />
</h4>
<br />
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>US Aerospace/Military</th>
      <th>US Commercial</th>
      <th>British Specification</th>
      <th>European Specification</th>
      <th>Other</th>
    </tr>
    <tr>
      <td>Jethete M152<br /></td>
      <td>AMS 5719 Bars / wire</td>
      <td> </td>
      <td>BS S151<br />
        BS S159<br />
        BS S538<br />
        MSRR 6503<br />
        MSRR 6504</td>
      <td>WS 1.4933<br />
        WS 1.4938<br />
        WS 1.4939<br />
        Z15CNDV-12<br />
        AECMA FE-PM37</td>
      <td>UNS S64152</td>
    </tr>
    <tr>
      <td>AM 350</td>
      <td>AMS 5546 Sheet /strip (cold rolled)<br />
        AMS 5548 Sheet / strip (annealed)<br /></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>AM 355</td>
      <td>AMS 5547 Sheet / Strip<br />
        AMS 5549 Plate<br />
        AMS 5743 Bars / Forgings<br />
        AMS 5744 Bars / Forgings<br />
        MIL-S-8840</td>
      <td>ASTM A484 / ASME SA484<br />
        ASTM A564 Type 634<br />
        ASTM A579<br />
        ASTM A705<br />
        AISI 634</td>
      <td> </td>
      <td> </td>
      <td>UNS S35500</td>
    </tr>
    <tr>
      <td>Greek Ascoloy</td>
      <td>AMS 5616 Bar / Forgings / Wire<br />
        AMS 5508 Sheet / Strip / Plate</td>
      <td>AISI 615<br />
        AISI 418</td>
      <td> </td>
      <td> </td>
      <td>UNS S41800</td>
    </tr>
    <tr>
      <td>A286</td>
      <td>AMS 5525 Sheet / Stirp / Plate<br />
        AMS 5723 (cancelled)<br />
        AMS 5726 Bar Work Str 200ksi min<br />
        AMS 5731 Bar 1800°F Sol Trtd<br />
        AMS 5732 Bar 1800°F Sol Trtd /Aged<br />
        AMS 5734 Bar 1650°F Sol Trtd<br />
        AMS 5737 Bar 1650°F Sol Trtd /Aged<br />
        AMS 5853 Bar Cold Red 160ksi min<br />
        AMS 5858 Sheet / Strip (welding gr)<br />
        AMS 5895 Bar</td>
      <td>ASTM A638 660 Type 1<br />
        ASTM A638 660 Type 2<br />
        ASTM A453 660 Class A<br />
        ASTM A453 660 Class B</td>
      <td>BS HR51 Bar 1800°F Sol Trtd /Aged<br />
        BS HR52 Bar 1800°F Sol Trtd<br />
        BS HR560</td>
      <td>AECMA PrEN 2171<br />
        AECMA PrEN 2119<br />
        AECMA PrEN 2172<br />
        AECMA PrEN 2173<br />
        AECMA PrEN 2303<br />
        AECMA PrEN 2304<br />
        AECMA PrEN 2398<br />
        AECMA PrEN 2399<br />
        AECMA PrEN 3510<br />
        AECMA PrEN 2175<br />
        AECMA PrEN 2417<br />
        ws 1.4980</td>
      <td>UNS S66286</td>
    </tr>
    <tr>
      <td>Nitronic 40<br />
        21-6-9</td>
      <td>AMS 5656 Bar / Wire<br />
        AMS 5595 Sheet / Plate / Strip<br />
        AMS 5561 Welded tube<br />
        AMS 5562 Seamless Tube<br />
        AMS 5656 Rings / Extrusions<br />
        MIL-T-9821</td>
      <td>ASTM A276 / ASME SA276<br />
        ASTM A412 / ASME SA412<br />
        ASTM A580 / ASME SA580<br /></td>
      <td> </td>
      <td> </td>
      <td>UNS S21906</td>
    </tr>
    <tr>
      <td>Nitronic 50</td>
      <td>AMS 5764 Bar / Forgings / Rings</td>
      <td>ASTM A314 / ASME SA314<br />
        ASTM A479 XM19<br />
        ASTM A276 XM19<br />
        ASTM A240 / ASME SA240<br />
        ASTM A412 / ASME SA412<br />
        ASTM A193 Grade B8R<br />
        ASTM A194 Grade B8<br />
        AWS A5.9- ER209 Weld wire</td>
      <td> </td>
      <td> </td>
      <td>UNS S20910</td>
    </tr>
    <tr>
      <td>Nitronic 60</td>
      <td>AMS 5848 Bar / Forgings/ Wire</td>
      <td>ASTM A193 Grade B8S<br />
        ASTM A194 / ASME SA194<br />
        ASTM A276 / ASME SA276<br />
        ASTM A479 / ASME A479<br />
        ASME SA194<br />
        ASME SA479 Grade B8S<br /></td>
      <td> </td>
      <td> </td>
      <td>UNS S21800</td>
    </tr>
    <tr>
      <td>Duplex F51</td>
      <td> </td>
      <td>ASTM A182 F51 / F60<br />
        ASTM A276 F51 / F60<br />
        ASTM A479 F51<br />
        AISI F51</td>
      <td><p>BS 318S13 (Wrought)<br />
        BS 332C15 (Cast)<br />
      </p></td>
      <td>WS 1.4462<br />
        WS 1.4470<br />
        X2CrNiMoN22.5.3<br />
        AFNOR Z2CND22.05Az</td>
      <td>UNS S31803<br />
        UNS S32205<br />
        SAF2205 - SANMAC<br />
        URANUS 45N<br />
        FALC223</td>
    </tr>
    <tr>
      <td>Super Duplex F53</td>
      <td> </td>
      <td>ASTM A182 F53<br />
        ASTM A276 F53<br />
        ASTM A479 F53<br />
        AISI F53</td>
      <td> </td>
      <td>WS 1.4410<br />
        X2CrNiMoN25.7.4<br />
        AFNOR Z3CND25.07Az</td>
      <td>UNS S32750<br />
        URANUS 47N(+)</td>
    </tr>
    <tr>
      <td>Super Duplex F55</td>
      <td> </td>
      <td>ASTM A182 F55<br />
        ASTM A276 F55<br />
        ASTM A479 F55<br />
        AISI F55</td>
      <td> </td>
      <td>WS 1.4501<br />
        X2CrNiMoCuWN25.7.4<br />
        AFNOR Z3CND25.06Az<br />
        EN10088-3</td>
      <td>UNS S32760<br />
        ZERON 100<br />
        NACE MR01-75<br />
        PED 97/23/EC</td>
    </tr>
    <tr>
      <td>254SMO<br />
        Alloy 254</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>WS 1.4547</td>
      <td>UNS S31254<br />
        6 Mo</td>
    </tr>
    <tr>
      <td>904L</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>WS 1.4539<br />
        AFNOR Z2CNDU 25-20</td>
      <td>UNS N08904</td>
    </tr>
    <tr>
      <td>Maraging 250</td>
      <td>AMS 6512 Bars / Forgings<br />
        AMS 6520 Sheet / strip / plate</td>
      <td>ASTM A646</td>
      <td>BS S162</td>
      <td>WS 1.6359</td>
      <td>UNS K92890<br />
        UNS K92940<br />
        UDIMAR 250<br />
        Maraging C250<br />
        Vascomax C250</td>
    </tr>
    <tr>
      <td>Maraging 300</td>
      <td>AMS 6514 Bars / Forgings<br />
        AMS 6521 Sheet / strip/ plate<br />
        MIL-S-46850 TYPE 4<br /></td>
      <td> </td>
      <td> </td>
      <td>WS 1.6354<br />
        WS 1.6358</td>
      <td>K93120<br />
        K93160<br />
        Udimar 300<br />
        Maraging C300</td>
    </tr>
    <tr>
      <td>Maraging 350</td>
      <td>AMS 6515<br />
        MIL-S-46850</td>
      <td> </td>
      <td> </td>
      <td>WS 1.6356</td>
      <td>Maraging C350<br />
        Vascomax C350<br /></td>
    </tr>
    
  </tbody>
</table>
</div>

<h4>&nbsp;</h4>
<h4>Alloy Steel / Aircraft Steel<br />
</h4>
<br />

<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>US Aerospace/Military</th>
      <th>US Commercial</th>
      <th>British Specification</th>
      <th>European Specification</th>
      <th>Other</th>
    </tr>
    <tr>
      <td><br />
      4130<br /></td>
      <td>AMS 6345 Sheet / Plate, Normalised<br />
        AMS 6346 Bar Hardened &amp; Tempered<br />
        AMS 6350 Sheet / Plate<br />
        AMS 6351 Sheet / Plate, spheroidised<br />
        AMS 6370 Bar<br />
        AMS 6371 Tube<br />
        MIL-S-6758<br />
        MIL-S-18729<br />
        MIL-T-67366<br />
        AMS 6370/6346 Bar Stock List <br /></td>
      <td>AISI 4130<br />
        ASTM A322<br />
        ASTM A331</td>
      <td>S534<br />
        S535</td>
      <td> </td>
      <td>UNS G41300</td>
    </tr>
    <tr>
      <td>4140 Ann</td>
      <td>AMS 6349 Bar<br />
        AMS 6382 Bar<br />
        AMS S 5626<br />
        MIL-S- 5626<br />
       AMS 6349/ 6382 Bar Stock List</td>
      <td>ASTM S331</td>
      <td> </td>
      <td> </td>
      <td>UNS G41400</td>
    </tr>
    <tr>
      <td>4140 Normalised</td>
      <td>AMS 6349<br />
        AMS 6382<br />
        AMS 6529<br />
        AMS S 5626<br />
        MIL-S-5626</td>
      <td>ASTM A322</td>
      <td>708M40<br />
        709M40<br /></td>
      <td>1.7225<br />
        42CrMo4<br />
        EN10083-1</td>
      <td>UNS G41400<br />
        SCM 440</td>
    </tr>
    <tr>
      <td>4330 Mod VM N&amp;T</td>
      <td>AMS 6411<br />
        AMS 6427<br />
        MIL-S-8699<br />
        AMS 2300<br />
        AMS 6411 Bar Stock List</td>
      <td>ASTM A646</td>
      <td> </td>
      <td> </td>
      <td>UNS K23080<br />
        BMS 7-122<br />
        BMS 7-27<br />
        CE-0906<br />
        EMS-96242<br />
        FMS-1012<br />
        GM-1010</td>
    </tr>
    <tr>
      <td>4340<br />
        E4340</td>
      <td>AMS 6359 Sheet / strip / plate<br />
        AMS 6409 Bars / Forgings N&amp;T<br />
        AMS 6414 Vac Melt Bars / Forgings<br />
        AMS 6415 Bars / Forgings<br />
        AMS 6484 Bars / Forgings N&amp;T<br />
        AMS-S-5000<br />
        MIL-S-8844 Cl1</td>
      <td>ASTM A322<br />
        ASTM A331<br />
        AISI E4340<br /></td>
      <td> </td>
      <td> </td>
      <td>BMS-7-28<br />
        BPS-299-947-055<br />
        BPS-299-949-055</td>
    </tr>
    <tr>
      <td>4620 Vac Melt</td>
      <td>AMS 6294<br />
        MIL-S-7493<br />
        AMS 2300</td>
      <td>ASTM A331</td>
      <td> </td>
      <td> </td>
      <td>UNS G46200</td>
    </tr>
    <tr>
      <td>52100</td>
      <td>AMS 6440<br />
        AMS 6444<br />
        AMS 2300<br />
        AMS-S-7420<br />
        MIL-S-7420 <br /></td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>UNS G52986</td>
    </tr>
    <tr>
      <td>6150 Vac Melt Ann</td>
      <td>AMS 6448<br />
        AMS 2300<br />
        AMS-S-8503<br />
        MIL-S-8503</td>
      <td>ASTM A322<br />
        ASTM A331</td>
      <td> </td>
      <td> </td>
      <td>UNS G61500</td>
    </tr>
    <tr>
      <td>8740</td>
      <td>AMS 6322<br />
        AMS 2301<br />
        AMS 2304<br />
        AMS-S-6049<br />
        MIL-S-6049</td>
      <td>ASTM A331</td>
      <td> </td>
      <td> </td>
      <td>UNS G87400</td>
    </tr>
    <tr>
      <td>9-4-30 Vac Melt N&amp;T</td>
      <td>AMS 6526<br />
        MIL-STD-2154 Cl A</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>UNS K91283<br />
        BMS-7-182 Type 2<br />
        MM-S-2102<br />
        STO-160-LBO-012</td>
    </tr>
    <tr>
      <td>9310<br />
        E9310</td>
      <td>AMS 6260<br />
        AMS 6265 (Vac Melt)<br />
        AMS 6267 (Vac Melt)<br />
        AMS 2300<br />
        AMS 2301<br />
        AMS 2304<br />
        MIL-S-7393 Comp 3<br />
        MIL-S-93030 Comp 3</td>
      <td>ASTM A322</td>
      <td> </td>
      <td> </td>
      <td>UNS G93106<br />
        HT-5042<br />
        EMS-56280<br />
        BPS-299-947-032AF</td>
    </tr>
    <tr>
      <td>D-6AC Vac Melt N&amp;T<br /></td>
      <td>AMS 6431<br />
        AMS 2300<br />
        AMS-S-8949<br />
        MIL-S-8949</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>UNS K24728<br />
        FMS-1011<br />
        GM-1013<br />
        LCM-05-2190<br />
        STM-05-500</td>
    </tr>
    <tr>
      <td>H-11 Vac Melt N&amp;T</td>
      <td>AMS 6485<br />
        AMS 6487<br />
        AMS 6488</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>T20811<br />
        EMS-642</td>
    </tr>
    <tr>
      <td>HY-TUF N&amp;T</td>
      <td>AMS 6418<br />
        AMS 6425 (Vac Melt)<br />
        AMS 2300<br />
        AMS 2301<br />
        AMS 2304<br />
        AMS-S-7108<br />
        MIL-S-7108</td>
      <td>ASTM A322</td>
      <td> </td>
      <td> </td>
      <td>K32550<br />
        DMS-1841 Grd B<br />
        DMS-1841 Grd A</td>
    </tr>
    <tr>
      <td>Nitriding N&amp;T 135 Mod</td>
      <td>AMS 6470<br />
        AMS 6471 (Vac Melt)<br />
        AMS 6472<br />
        AMS 2301<br />
        AMS 2304<br />
        AMS-S-6709<br />
        MIL-S-6709A</td>
      <td>ASTM A322</td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td>300M VAR<br />
        E4340 Mod<br /></td>
      <td>AMS 6257 Bars / Forgings N&amp;T<br />
        AMS 6417 Vac Melt Bars / tubes<br />
        AMS 6419 Bars / tubes<br />
        MIL-S-8844 Cl3<br />
        MIL-S-83135</td>
      <td>ASTM A604</td>
      <td>S155 <br />
        BS 2S149 <br />
        </td>
      <td> </td>
      <td>BMS-7-26-Cl1<br />
        CE-0896<br />
        DMS-1935<br />
        GM-1012<br />
        LC-05-1190<br />
        DMS 1555<br />
        Grade B H<br />
        Boeing BMS 7-28G<br />
        NCT 10-123-21MD Ed 1<br />
        P&amp;W Vol IV F-17<br />
        SES QP78 Rev 6</td>
    </tr>
    <tr>
      <td  >15CDV6</td>
      <td  > </td>
      <td  > </td>
      <td  > </td>
      <td  >WS 1.7734.2<br />
        WS 1.7734.4<br />
        WS 1.7734.5<br />
        WS 1.7734.6</td>
      <td>15CrMoV6<br />
        FE-PL63 S (AECMA)<br />
        FE-PL1505 (AECMA)<br />
        AIR 9160C</td>
    </tr>
    <tr>
      <td  >35NCD16</td>
      <td  > </td>
      <td  > </td>
      <td  > </td>
      <td>WS 1.6773<br />
        AIR 9160<br />
        36NiCrMo16<br /></td>
      <td>NCT10-123-11MD<br />
        NCT10-123-19MD<br />
        NCT16-131-03E<br />
        iGC 04.24.111<br />
        IGC 04.31.100<br />
        IGC 04.25.115<br />
        ASNA 3133</td>
    </tr>
    
  </tbody>
</table>
</div>
<h4><br />
  Miscellaneous Grade</h4><br />
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Grade</th>
      <th>US Aerospace/Military</th>
      <th>US Commercial</th>
      <th>British Specification</th>
      <th>European Specification</th>
      <th>Other</th>
    </tr>
    <tr>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>AFNOR Z10CNW17<br />
        AFNOR Z10CNWT17-13B<br /></td>
      <td> </td>
    </tr>
    <tr>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>BS 4S28<br />
        835M30 / EN30B</td>
      <td>WS 1.2766<br />

        AFNOR 30NCD16 (FDMA)<br />
        AFNOR 35NCD16 (819B)<br />
        NiCrMo16</td>
      <td> </td>
    </tr>
    <tr>
      <td >25CrMo4</td>
      <td>708M25<br />
        708A25<br /></td>
      <td>AISI 4130</td>
      <td> </td>
      <td>WS 1.7218<br />
        AFNOR 25CD4</td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 20</td>
      <td><br />
        <br /></td>
      <td>ASTM B473<br />
        20Cb-3<br /></td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
  </tbody>
</table>
</div>
<h4>&nbsp;</h4>
<h4>Miscellaneous Grade (not cross references)</h4>
<br />
<div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>British Specifications</th>
      <th>U.S. Specifications</th>
      <th>European Specifications</th>
    </tr>
    
    <tr>
      <td>BS 3S95 / MSRR 6017<br />
        BS S107 / MSRR 6061<br />
        BS 2S133<br />
        BS 315S16 / EN58H<br />
        BS 325S21 / EN58M<br />
        BS 326S36<br />
        EN42 / 070A72 Spring Steel<br />
        EN43 / 080M50 Spring Steel<br />
        EN45 / 250A50 SiMn Steel<br />
        EN47 / 735A50 CrV Steel<br />
        EN9 / 070M55 Carbon Steel<br />
        EN3b / 070M20 / MSRR 6049<br />
        EN8D / 080M42<br />
        EN43A / 080M50<br />
        EN1A / 230M07 Carbon Steel<br />
        EN31 / 535A99 Alloy Steel<br />
        EN16HT / 605M36 Alloy Steel<br />
        EN35 AR / 635M15 Alloy Steel<br />
        EN36BAR / 655M13 Alloy Steel<br />
        EN34 AR / 665M17 Alloy Steel<br />
        EN19HT / 709M40 Alloy Steel<br />
        BS CS80 Spring Steel<br />
        Tool Steel D2, D3, O1, S1, H13<br />
        BS 305S19<br />
        BS 403S17<br />
        BS 405S17<br />
        BS 320S17 / 320S31 / EN58J<br />
        BS 434S19<br /></td>
      <td >AMS 5514 305 Sheet / strip / plate<br />
        AMS 5652 314 Bar / wire / forging<br />
        AMS 5585 N-155 Welded tubing<br />
        AMS 5603 PH14-8Mo Sheet / strip<br />
        AISI 305<br />
        AISI 403<br />
        AISI 405</td>
      <td >AFNOR Z12CN25-20; BS 312S24<br />
        WS 1.3956 / AFNOR Z8CN18-12<br />
        WS 1.4000 / AFNOR Z6C13<br />
        WS 1.4002 / AFNOR Z6CA13<br />
        WS 1.4371 / BS 284S16 / AISI 284<br />
        WS 1.4528<br />
        WS 1.4571 / AFNOR Z6CNDT17-12<br />
        WS 1.4573 / AFNOR Z8CNDT17-13<br />
        WS 1.4078 / AFNOR Z8CD17-01<br />
        WS 1.4122</td>
    </tr>
    
  </tbody>
</table>
</div>
<br>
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

export default AlloyAndStainlessSteelForgeManufacturerPage;
