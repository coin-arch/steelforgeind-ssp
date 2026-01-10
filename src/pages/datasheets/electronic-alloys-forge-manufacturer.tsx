import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const ElectronicAlloysForgeManufacturerPage = () => {
  const displayTitle = "Electronic alloys";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Electronic alloys</title>
        <meta name="description" content="Electronic alloys forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
  <br>
  <h4>
Low/Controlled Expansion Alloys</h4>
 <div class="table-responsive">

<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>German Spec</th>
      <th>French Spec</th>
    </tr>
    <tr>
      <td >Alloy K</td>
      <td>Kovar<br>
        Nilo K<br>
        Rodar</td>
      <td>UNS K94610</td>
      <td> </td>
      <td>ASTM F15<br>
        ASTM F26<br>
        AMS 7726<br>
        AMS 7727<br>
        MIL-I-23011C Class 1</td>
      <td>1.3981</td>
      <td>AFNOR NF A54-301</td>
    </tr>
    <tr>
      <td >Alloy 36</td>
      <td>Invar 36<br>
        Nilo 36<br>
        Super Invar 32-5</td>
      <td>K93600<br>
        K93601<br>
        K93603<br>
        K93050</td>
      <td> </td>
      <td>ASTM F1684<br>
        MIL-S-16598<br>
        Tooling Plate<br>
        ASTM B388 Sheet &amp; Strip<br>
        ASTM B753<br>
        K93050 Free-cut Invar</td>
      <td>1.3912</td>
      <td> </td>
    </tr>
    <tr>
      <td >Super Invar 32-5</td>
      <td>Super Invar 32-5</td>
      <td> </td>
      <td> </td>
      <td>ASTM F1684</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 42</td>
      <td>Nilo 42<br>
        Low expansion 42 Alloy</td>
      <td>UNS K94100</td>
      <td> </td>
      <td>ASTM F30<br>
        ASTM B753<br>
        AMS 5683</td>
      <td>1.3917</td>
      <td>DIN 17745<br>
        AFNOR NF A54-301</td>
    </tr>
    <tr>
      <td >Alloy 45</td>
      <td>Low expansion 45 Alloy</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 46</td>
      <td>Glass sealing 46 Alloy</td>
      <td>UNS K94600</td>
      <td> </td>
      <td>ASTM F30</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 4750<br>
        Alloy 49</td>
      <td>High Perm 49</td>
      <td>UNS K94840</td>
      <td> </td>
      <td>AMS 7718<br>
        Mil-N-14411 Comp 3</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 48</td>
      <td>Nilo 48</td>
      <td>UNS K94800</td>
      <td> </td>
      <td>ASTM F30</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 52</td>
      <td>Glass Sealing 52 Alloy</td>
      <td>UNS N14052</td>
      <td> </td>
      <td>ASTM F30</td>
      <td> </td>
      <td> </td>
    </tr>
   
  </tbody>
</table>
</div>
<br>
<h4>

Magnetic Shielding Alloys <br>

</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>German Spec</th>
      <th>French Spec</th>
    </tr>
    <tr>
      <td >Mu-Metal</td>
      <td>Hy-Mu 80<br>
        Permalloy</td>
      <td> </td>
      <td> </td>
      <td>MIL-N-14411C<br>
        ASTM A753</td>
      <td> </td>
      <td> </td>
    </tr>
   
  </tbody>
</table>
</div>
<br>
<h4>
Nickel Alloy<br>

</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>German Spec</th>
      <th>French Spec</th>
    </tr>
    <tr>
      <td >Alloy 200</td>
      <td>Nickel 200</td>
      <td>UNS N02200</td>
      <td>BS 3072, BS 3073, BS 3074, BS 3075, BS 3076<br>
        NA12</td>
      <td>ASTM B162, ASTM B163<br>
        ASTM B725, ASTM B730</td>
      <td>WS 2.4060<br>
        WS 2.4066</td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 201</td>
      <td>Nickel 201</td>
      <td>UNS N02201</td>
      <td>BS 3072, BS 3073, BS 3074, BS 3075, BS 3076<br>
        NA 11</td>
      <td>ASTM B162, ASTM B163, ASTM B725, ASTM B730, AMS 5553</td>
      <td>WS 2.4061<br>
        WS 2.4068</td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 400</td>
      <td>Monel 400</td>
      <td>UNS N04400</td>
      <td>BS 3072, BS 3073, BS 3074, BS 3075, BS 3076, NA13</td>
      <td>AMS 4574, AMS 4575 (Tube*)<br>
        AMS 4675<br>
        AMS 4730, AMS 4731<br>
        AMS 4544<br>
        QQ-N-281</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy K500</td>
      <td>Monel K-500</td>
      <td>UNS N05500</td>
      <td>BS 3072, BS 3073, BS 3074, BS 3075, BS 3076<br>
        NA18</td>
      <td>AMS 4676<br>
        QQ-N-286</td>
      <td>WS 2.4375</td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 600</td>
      <td>Inconel 600</td>
      <td>UNS N06600</td>
      <td>BS 3072, BS 3073, BS 3074, BS 3075, BS 3076<br>
        NA14</td>
      <td>AMS 5580 (Tube*)<br>
        AMS 5540<br>
        AMS 5665<br>
        AMS 5687</td>
      <td>WS 2.4816</td>
      <td>AFNOR NC15Fe</td>
    </tr>
    <tr>
      <td >Alloy 601</td>
      <td>Inconel 601</td>
      <td>UNS N06601</td>
      <td> </td>
      <td>ASTM B166, ASTM B167, ASTM B168<br>
        ASTM B751, ASTM B775, ASTM B829<br>
        AMS 5715<br>
        AMS 5870</td>
      <td>WS 2.4851</td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 625</td>
      <td>Inconel 625</td>
      <td>UNS N06625</td>
      <td>BS 3072, BS 3073, BS 3074, BS 3075<br>
        BS 3076<br>
        NA 21</td>
      <td>AMS 5581<br>
        AMS 5599<br>
        AMS 5666<br>
        AMS 5869<br>
        AMS 5879<br>
        AMS 5837</td>
      <td>WS 2.4856</td>
      <td>AFNOR NC22 DNb</td>
    </tr>
    <tr>
      <td >Alloy X-750</td>
      <td>Inconel X750</td>
      <td>UNS N07750<br>
        UNS N07752</td>
      <td> </td>
      <td>AMS 5542<br>
        AMS 5582<br>
        AMS 5583<br>
        AMS 5747<br>
        AMS 5779<br>
        AMS 5667, AMS 5668, AMS 5669<br>
        AMS 5670, AMS 5671<br>
        AMS 5698<br>
        AMS 5699 <br></td>
      <td>WS 2.4669</td>
      <td> </td>
    </tr>
    <tr>
      <td >Nichrome</td>
      <td>Nichrome 80/20</td>
      <td>UNS N06003</td>
      <td> </td>
      <td>AMS 5676</td>
      <td>WS 2.4869</td>
      <td> </td>
    </tr>
   
  </tbody>
</table>
</div>
<br>
<h4>
Refactory Metals <br>

</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>German Spec</th>
      <th>French Spec</th>
    </tr>
    <tr>
      <td >Tantalum</td>
      <td> </td>
      <td>UNS R05200</td>
      <td> </td>      <td>ASTM B708-05</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Tungsten</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>ASTM B777<br>
        MIL-T-21014D<br>
        AMS-T-21014D<br>
        AMS 7725</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Molybdenum</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>ASTM B387 Type 361</td>
      <td> </td>
      <td> </td>
    </tr>
    
  </tbody>
</table>
</div>
<br>
<h4>
Copper Alloys<br>

</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>German Spec</th>
      <th>French Spec</th>
    </tr>
    <tr>
      <td >CDA 101</td>
      <td>OFHC Copper</td>
      <td>UNS C10100</td>
      <td>C110<br>
        CW009A<br>
        BS 1433<br>
        BS 3839</td>
      <td>ASTM B152<br>
        QQ-C-576</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >CDA 102</td>
      <td> </td>
      <td>UNS C10200</td>
      <td> </td>
      <td>ASTM B152<br>
        QQ-C-576<br>
        SAE CA122</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >CDA 110</td>
      <td>ETP Copper</td>
      <td>UNS C11000</td>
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
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 706</td>
      <td>Cupro-Nickel 706</td>
      <td>UNS C70600</td>
      <td> </td>
      <td>ASTM B122<br>
        ASME SB171<br>
        ASME SB402<br>
        MIL-C-15726</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 715</td>
      <td>Cupro-Nickel 715<br>
        70/30</td>
      <td>UNS C71500</td>
      <td> </td>
      <td>ASTM B122<br>
        ASME SB171<br>
        ASME SB402<br>
        MIL-C-15726</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 725</td>
      <td>Copper Nickel-Tin Alloy 725</td>
      <td>UNS C72500</td>
      <td> </td>
      <td>ASTM B122</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 735</td>
      <td>Nickel Silver 72-18</td>
      <td>UNS C 73500</td>
      <td> </td>
      <td>ASTM B122<br>
        QQ-C-585</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 752</td>
      <td>Nickel Silver 65-18</td>
      <td>UNS C75200</td>
      <td> </td>
      <td>ASTM B122<br>
        QQ-C-585<br>
        SAE CA752</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 762</td>
      <td>Nicke Silver 59-12</td>
      <td>UNS C76200</td>
      <td> </td>
      <td>ASTM B122<br>
        QQ-C-585</td>
      <td> </td>
      <td> </td>
    </tr>
    <tr>
      <td >Alloy 770</td>
      <td>Nickel Silver 55-18</td>
      <td>UNS C77000</td>
      <td> </td>
      <td>ASTM B122<br>
        QQ-C-585<br>
        SAE CA770</td>
      <td> </td>
      <td> </td>
    </tr>
    
  </tbody>
</table>
</div>
<br>
<h4>
Titanium Alloy<br>

</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>British Specs</td>
      <th>US Specs</td>
      <th>ASTM Specs</td>
      <th>German Spec</th>
      <th>French Spec</th>
    </tr>
    <tr>
      <td >Grade 1</td>
      <td> </td>
      <td>AMS-T-9046B CP4<br>
        AMS 4940<br>
        <br>
        MIL-T-9046J CP4</td>
      <td>ASTM B265 Gr1 Sheet/plate<br>
        ASTM B337 Gr1 pipe (withdrawn)<br>
        ASTM B338 Gr1 heat exchange tube<br>
        ASTM B348 Gr1 bar<br>
        ASTM B367 Gr1 castings<br>
        ASTM B381 Gr1 forgings<br>
        ASTM F67 Gr1 Surgical Implant<br>
        ASTM F467 Gr1 nuts<br>
        ASTM F468 Gr 1 bolts<br></td>
      <td>WS 3.7024 CP Grade 1<br>
        WS 3.7025 CP Grade 1</td>
      <td>T35-CP Grade 1</td>
    </tr>
    <tr>
      <td >Grade 2</td>
      <td>TA1 Sheet/Strip<br>
        TA2 Sheet/ Strip<br>
        TA3 bar (ops)<br>
        TA4 forging (obs)<br>
        TA5 forging (obs)<br>
        <br>
        DTD 5073<br>
        IMI 125 <br></td>
      <td>AMS-T-9046B CP3<br>
        AMS 4902<br>
        <br>
        MIL-T-9046J CP3<br>
        AMS 4941<br>
        AMS 4942<br>
        AMS 4951 Welding Wire*</td>
      <td>ASTM B265 Gr2 Sheet/plate<br>
        ASTM B337 Gr2 Pipe (withdrawn)<br>
        ASTM B338 Gr2 heat exchange tube *<br>
        ASTM B348 Gr2 bar<br>
        ASTM B367 Gr2 casting<br>
        ASTM B381 Gr2 forgings<br>
        ASTM F67 Gr2 Surgical Implant<br>
        ASTM F467 Gr2 nuts<br>
        ASTM F468 Gr2 bolts</td>
      <td>WS 3.7034 CP Grade 2<br>
        WS 3.7035 CP Grade 2</td>
      <td>T-40 CP Grade 2<br>
        T40-AIR 9182</td>
    </tr>
    <tr>
      <td >Grade 3</td>
      <td>MSRR 8608<br>
        DTD 5003<br>
        DTD 5023</td>
      <td>AMS-T-9046B CP2<br>
        AMS 4900<br>
        MIL-T-9046J CP2</td>
      <td>ASTM B265 Gr3 Sheet/plate<br>
        ASTM B337 Gr3 Pipe (withdrawn)<br>
        ASTM B338 Gr3 heat exchange tube*<br>
        ASTM B348 Gr3 Bar<br>
        ASTM B367 Gr3 Castings<br>
        ASTM B381 Gr3 Forgings<br>
        ASTM F67 Gr3 Surgical Implant<br>
        ASTM F467 Gr3 Nuts<br>
        ASTM F468 Gr3 Bolts</td>
      <td>WS 3.7054 CP Grade3<br>
        WS 3.7055 CP Grade 3</td>
      <td>T50-CP Grade 3</td>
    </tr>
    <tr>
      <td >Grade 4</td>
      <td>TA6<br>
        TA7<br>
        TA8<br>
        TA9</td>
      <td>AMS-T-9046B CP1<br>
        AMS-T-9047A CP70<br>
        AMS 4901<br>
        AMS 4921<br>
        <br>
        MIL-T-9046J CP1<br>
        MIL-T-9047G CP70</td>
      <td>ASTM B265 Gr4 Sheet / Plate<br>
        ASTM B337 Gr4 Pipe (withdrawn)<br>
        ASTM B338 Gr4 Heat Exchange Tube<br>
        ASTM B348 Gr4 Bar<br>
        ASTM B367 Gr4 Castings<br>
        ASTM B381 Gr4 Forgings<br>
        ASTM F67 Gr4 Surgical Implant <br></td>
      <td>WS 3.7064 CP Grade 4<br>
        WS 3.7065 CP Grade 4</td>
      <td>T60-CP Grade 4</td>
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
        TA59<br>
        MSRR 8614<br>
        MSRR 8652<br>
        AIMS 03/18/001<br>
        DTD 5163<br>
        DTD 5363</td>
      <td>AMS 4907 ELI<br>
        AMS 4911<br>
        AMS 4928<br>
        AMS 4930 ELI<br>
        AMS 4931 ELI Duplex Ann<br>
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
        MIL-T-9047G 6Al-4v (ELI) <br>
        AMS-T-9047A 6Al-4v<br>
        AMS-T-9047A 6Al-4v (ELI) <br></td>
      <td>ASTM B265 Gr5 Sheet/ plate<br>
        ASTM B348 Gr5 Bar<br>
        ASTM B367 Gr Castings<br>
        ASTM B381 Gr5 Forgings<br>
        ASTM F136 Gr5 Implant Grade (*Ground)<br>
        ASTM F467 Gr5 Nuts<br>
        ASTM F468 Gr5 Bolts</td>
      <td>WS 3.7164 (aerospace)<br>
        WS 3.7165</td>
      <td>T-A6V<br>
        T-A6VE (6Al-4V ELI)</td>
    </tr>
    
  </tbody>
</table>
</div>
<br>
<h4>
Stainless Steel<br>

</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS #</th>
      <th>British Spec</th>
      <th>American Spec</th>
      <th>German Spec</th>
      <th>French Spec</th>
    </tr>
    <tr>
      <td >304<br>
        304L<br>
        304LVM (Vac Melt)</td>
      <td> </td>
      <td>UNS S30400<br>
        UNS S30403</td>
      <td>BS 970;304S31 / 304S12</td>
      <td>AMS 5501 Sheet / strip 125ksi<br>
        AMS 5511 Sheet /strip (ann)<br>
        AMS 5513 Sheet / strip (ann)<br>
        AMS 5560 Seamless tube<br>
        AMS 5563 1/4Hd seamless/welded <br>
        AMS 5564 1/8Hd seamless/welded <br>
        AMS 5565 Welded tube<br>
        AMS 5566 Seamless/welded tube<br>
        AMS 5567 Seamless/welded tube<br>
        AMS 5569 Seamless/ welded tube<br>
        AMS 5575 Welded tube<br>
        AMS 5639 Bar / Forgings (304)<br>
        AMS 5647 Bar / Forgings (304L)<br>
        MIL-T-8506 Seamless /welded tube<br>
        MIL-T-5695 Seamless / welded tube<br>
        MIL-T-6845 Seamless / welded<br>
        MIL-T-8504 Seamless/welded tube<br>
        MIL-T-6737 Welded tube<br>
        QQ-S-763<br>
        ASTM A276 / ASME SA276<br>
        ASTM A479 / ASME SA479<br>
        ASTM A484 / ASME SA484</td>
      <td>WS 1.4306</td>
      <td>AFNOR Z2CN18-10</td>
    </tr>
    <tr>
      <td >316<br>
        316L<br>
        316LVM (Vac Melt)<br>
        316Ti</td>
      <td> </td>
      <td>UNS S31600<br>
        UNS S31603</td>
      <td>BS 970; 316S31/ 316S12<br>
        EN 58J</td>
      <td>AMS 5507 Sheet / strip/ plate (316L)<br>
        AMS 5524 Sheet / strip / plate (316)<br>
        AMS 5573 Seamless tube<br>
        AMS 5584 Seamless/welded tube<br>
        AMS 5648 Bar / wire / forging (316)<br>
        AMS 5649 Bar / wire / forging (FM)<br>
        AMS 5653 Bar / wire / forging (316L)<br>
        QQ-S-763<br>
        AMS-S-7720<br>
        MIL-S-5059<br>
        MIL-S-7720<br>
        ASTM A240 / ASME SA240<br>
        ASTM A167 / ASME SA167<br>
        ASTM A666<br>
        ASTM A276 / ASME SA276<br>
        ASTM A479 / ASME A479<br>
        ASTM A484 / ASME SA484<br>
        ASTM F138<br>
        ASTM A320 Grd B8M<br>
        ASTM A193 Grd B8M Cl1</td>
      <td>WS 1.4401<br>
        WS 1.4404<br>
        WS 1.4427<br>
        WS 1.4435<br>
        WS 1.4441<br>
        WS 1.4571<br></td>
      <td>AFNOR Z6CND17-11<br>
        AFNOR Z2CND17-12</td>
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

export default ElectronicAlloysForgeManufacturerPage;
