import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const NickelAlloyForgeManufacturerPage = () => {
  const displayTitle = "Nickel Alloy Forging";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>Nickel Alloy Forging</title>
        <meta name="description" content="Nickel Alloy forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
                  __html: `<h4>Nickel and High Temperature Alloys</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS No.</th>
      <th>British Specs</th>
      <th>American Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr> <tr>
      <th>Alloy 200</th>
      <td>Nickel 200</td>
      <td>UNS N02200</td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA12</td>
      <td>ASTM B162<br>
        ASTM B163<br>
        ASTM B725<br>
        ASTM B730</td>
      <td>WS 2.4060<br>
        WS 2.4066</td>
      <td> </td>
    </tr>
    <tr>
      <th>Alloy 201</th>
      <td>Nickel 201</td>
      <td>UNS N02201</td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA11<br></td>
      <td>ASTM B162<br>
        ASTM B163<br>
        ASTM B725<br>
        ASTM B730<br>
        AMS 5553 Sheet and Strip<br></td>
      <td>WS 2.4061<br>
        WS 2.4068</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 205</th>
      <td>Nickel 205</td>
      <td>UNS N02205</td>
      <td> </td>
      <td>AMS 5555 Wire and Ribbon<br>
        MIL-N-46025</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 400</th>
      <td>Monel 400</td>
      <td>UNS N04400</td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA11<br></td>
      <td>AMS 4574 Tube<br>
        AMS 4575 (Tube *)<br>
        AMS 4675 Bar and Forgings<br>
        AMS 4730 Wire<br>
        AMS 4731 Wire and Ribbon<br>
        AMS 4544 Sheet, Strip and Plate<br>
        QQ-N-281<br>
        ASTM B164</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 405</th>
      <td>Monel 405</td>
      <td>UNS N04405</td>
      <td> </td>
      <td>AMS 4674 Bar and Forgings<br>
        AMS 7234 <br>
        QQ-N-281<br>
        MIL-N-894</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 455</th>
      <td>Custom 455</td>
      <td>UNS S45500</td>
      <td> </td>
      <td>AMS 5617 Bar and Forgings<br>
        AMS 5860 Sheet, Strip and Plate</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy K500</th>
      <td>Monel K500</td>
      <td>UNS N05500</td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA18</td>
      <td>AMS 4676 Bar and Forgings<br>
        QQ-N-286</td>
      <td>WS 2.4375</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 600</th>
      <td>Inconel 600</td>
      <td>UNS N06600</td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA14</td>
      <td>AMS 5580 (Tube *)<br>
        AMS 5540 Sheet, Strip and Plate<br>
        AMS 5665 Bar and Forgings<br>
        AMS 5687 Wire<br>
        QQ-W-390</td>
      <td>WS 2.4816</td>
      <td>AFNOR NC15Fe</td>
    </tr> <tr>
      <th>Alloy 601</th>
      <td>Inconel 601</td>
      <td>UNS N06601</td>
      <td> </td>
      <td>AMS 5715 Bar and Forgings<br>
        AMS 5870 Sheet, Strip and Plate<br>
        ASTM B166<br>
        ASTM B167<br>
        ASTM B168<br>
        ASTM B751<br>
        ASTM B775<br>
        ASTM B829</td>
      <td>WS 2.4851</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 617</th>
      <td>Inconel 617</td>
      <td>UNS N06617</td>
      <td> </td>
      <td>AMS 5887 Bar and Forgings<br>
        AMS 5888 Plate<br>
        AMS 5889 Sheet and Strip</td>
      <td>WS 2.4663a</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 625</th>
      <td>Inconel 625</td>
      <td>UNS N06625</td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA21</td>
      <td>AMS 5581 Tube<br>
        AMS 5599 Sheet, Strip and Plate<br>
        AMS 5666 Bar, Forgings<br>
        AMS 5869 Sheet, Strip and Plate<br>
        AMS 5879 Sheet, Strip and Foil<br>
        AMS 5837 Welding Wire</td>
      <td>WS 2.4856</td>
      <td>AFNOR NC22DNb</td>
    </tr> <tr>
      <th>Alloy 706</th>
      <td>Inconel 706</td>
      <td>UNS N09706</td>
      <td> </td>
      <td>AMS 5701 Bar and Forgings<br>
        AMS 5702 Bar and Forgings<br>
        AMS 5703 Bar and Forgings<br>
        AMS 5605 Sheet, Strip and Plate<br>
        AMS 5606 Sheet, Strip and Plate</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 718</th>
      <td>Inconel 718</td>
      <td>UNS N07718</td>
      <td> </td>
      <td>AMS 5662 Bar and Forgings<br>
        AMS 5663 Bar and Forgings<br>
        AMS 5664 Bar and Forgings<br>
        AMS 5589 Seamless Tube<br>
        AMS 5590 (Tube *)<br>
        AMS 5596 Sheet, Strip and Plate<br>
        AMS 5597 Sheet, Strip and Plate<br>
       AMS 5832 Welding Wire<br>
        AMS 5914 Sheet, Strip and Foil<br>
        AMS 5950 (718SPF) Sheet &amp; Strip<br></td>
      <td>WS 2.4668</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 722</th>
      <td>Inconel 722</td>
      <td>UNS N07722</td>
      <td> </td>
      <td>AMS 5541 Sheet and Strip<br>
        AMS 5714 Bar and Forgings</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 725</th>
      <td>Inconel 725</td>
      <td>UNS N07725</td>
      <td> </td>
      <td>ASTM B805</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy X750</th>
      <td>Inconel X750</td>
      <td>UNS N07750<br>
        UNS N07752</td>
      <td> </td>
      <td>AMS 5542 Sheet, Strip and Plate<br>
        AMS 5582 Seamless Tube<br>
        AMS 5583 Seamless Tube<br>
        AMS 5747 Bar and Forgings<br>
        AMS 5779 Welding Electrodes<br>
        AMS 5598 Sheet, Strip and Plate<br>
        AMS 5667 Bar and Forgings<br>
          AMS 5668 Bar and Forgings<br>
          AMS 5669 Bar<br>
          AMS 5670 Bar and Forgings<br>
          AMS 5671 Bar and Forgings<br>
        AMS 5698 Wire<br>
        AMS 5699 Wire</td>
      <td>WS 2.4669</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy X</th>
      <td>Inconel HX<br>
        Hastelloy X</td>
      <td>UNS N06002</td>
      <td> </td>
      <td>AMS 5536 Sheet, Strip and Plate<br>
        AMS 5754 Bar and Forgings<br>
        AMS 5798 Welding Wire<br>
        AMS 5587 Seamless Tube<br>
        AMS 5588 Welded Tube</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy W</th>
      <td>Hastelloy W</td>
      <td>UNS N10004</td>
      <td> </td>
      <td>AMS 5755 Bar and Forgings<br>
        AMS 5786 Welding Wire</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 800<br>
        Alloy 800H<br>
        Alloy 800HT<br>
        (Welding)</th>
      <td>Incoloy 800<br>
        Incoloy 800H<br>
        Incoloy 800HT</td>
      <td>N08800<br>
        N08810<br>
        N08811<br></td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA15</td>
      <td>AMS 5766 Bar and Forgings<br>
        AMS 5871 Sheet, Strip and Plate<br>
        ASTM B408<br>
        ASTM B564<br>
        ASTM A240<br>
        ASTM A480</td>
      <td>WS 1.4876<br>
        WS 1.4958<br>
        WS 1.4959</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 825</th>
      <td>Incoloy 825</td>
      <td>UNS N08825</td>
      <td>BS 3072<br>
        BS 3073<br>
        BS 3074<br>
        BS 3075<br>
        BS 3076<br>
        NA16</td>
      <td>ASTM B425<br>
        ASTM B424<br>
        ASTM B163 (Tube *)</td>
      <td>WS 2.4858</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 901</th>
      <td>Nimonic 901<br>
        Incoloy 901</td>
      <td>UNS N09901</td>
      <td> </td>
      <td>AMS 5830 Welding Wire<br>
        AMS 5660 Bar and Forgings<br>
        AMS 5661 Bar and Forgings</td>
      <td>WS 2.4662</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 907</th>
      <td>Incoloy 907</td>
      <td>UNS N19907</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 909</th>
      <td>Incoloy 909</td>
      <td>UNS N19909</td>
      <td> </td>
      <td>AMS 5884 Bars, Forgings, Rings<br>
        AMS 5892 Sheet, Strip<br>
        AMS 5893 Bars, Forgings, Rings<br></td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 925</th>
      <td>Incoloy 925</td>
      <td>UNS N09925</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy C276</th>
      <td>Inconel C276<br>
        Hastelloy C276</td>
      <td>UNS N10276</td>
      <td> </td>
      <td>AMS 5750<br>
        ASTM B462<br>
        ASTM B564<br>
        ASTM B574<br>
        ASTM B575<br>
        ASTM B622<br>
       ASTM B626 (Tube *)<br>
        ASTM B619<br>
        ASTM B775</td>
      <td>WS 2.4819</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 75</th>
      <td>Nimonic 75<br>
        Haynes 75</td>
      <td>UNS N06075</td>
      <td>BS HR5 Alloy 75 Bar<br>
        BS HR203 Alloy 75 sheet<br>
        BS HR403 Alloy 75 tube*<br>
        BS HR504 Alloy 75 Bar (rivet)</td>
      <td> </td>
      <td>WS 2.4630<br>
        WS 2.4951</td>
      <td>AFNOR NC 20T</td>
    </tr> <tr>
      <th>Alloy 80A</th>
      <td>Nimonic 80A</td>
      <td>UNS N07080</td>
      <td>BS 3072 NA20<br>
        BS HR1 Alloy 80A Bar<br>
        BS HR201 Alloy 80A sheet<br>
        BS HR401 Alloy 80A Tube<br>
        BS HR601 Alloy 80A Bar (rivet)</td>
      <td>ASTM B637</td>
      <td>WS 2.4631<br>
        WS 2.4952</td>
      <td>AFNOR NC 20TA</td>
    </tr> <tr>
      <th>Alloy 86</th>
      <td>Nimonic 86</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 90</th>
      <td>Nimonic 90</td>
      <td>UNS N07090</td>
      <td>BS HR2 Alloy 90 bar<br>
        BS HR202 Alloy 90 sheet<br>
        BS HR402 Alloy 90 tube<br>
        BS HR501 Alloy 90 wire (springs)<br>
        BS HR501 Alloy 90 wire (springs)</td>
      <td>AMS 5829 Welding Wire</td>
      <td>WS 2.4632</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 263</th>
      <td>Nimonic 263<br>
        Haynes 263</td>
      <td>UNS N07263</td>
      <td>BS HR10<br>
        BS HR206<br>
        BS HR404</td>
      <td>AMS 5872 Sheet Strip and Plate<br>
        AMS 5886 Bar and Forgings</td>
      <td>WS 2.4650</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 105</th>
      <td>Nimonic 105</td>
      <td> </td>
      <td>BS HR3</td>
      <td> </td>
      <td>WS 2.4634</td>
      <td>AFNOR NCKD 20ATv</td>
    </tr> <tr>
      <th>Alloy 115</th>
      <td>Nimonic 115</td>
      <td> </td>
      <td>BS HR4</td>
      <td> </td>
      <td>WS 2.4636</td>
      <td>AFNOR NCK 15ATD</td>
    </tr> <tr>
      <th>Alloy PE11</th>
      <td>Nimonic PE11</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td>WS 2.4662</td>
      <td>AFNOR Z8 NC D38</td>
    </tr> <tr>
      <th>Alloy PE16</th>
      <td>Nimonic PE16</td>
      <td> </td>
      <td>BS HR55<br>
        BS HR207</td>
      <td> </td>
      <td> </td>
      <td>AFNOR NW 11AC</td>
    </tr> <tr>
      <th>Alloy PK33</th>
      <td>Nimonic PK33</td>
      <td> </td>
      <td>DTD 5057</td>
      <td> </td>
      <td> </td>
      <td>AFNOR NC19 KDu/v</td>
    </tr>
    
  </tbody>
</table></div><br>

<h4>
Cobalt-Based Super Alloys</h4>
 <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS No.</th>
      <th>British Specs</th>
      <th>American Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr> <tr>
      <th>Alloy 25 / L605</th>
      <td>Haynes 25<br>
        Udimet L605</td>
      <td>UNS R30605<br>
        UNS W73605</td>
      <td> </td>
      <td >AMS 5537 Sheet<br>
        AMS 5759 Bar &amp; Rod<br>
        AMS 5796 Welding wire<br>
        AMS 5797 Covered welding rod</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 188</th>
      <td>Haynes 188<br>
        Udimet 188</td>
      <td>UNS R30188</td>
      <td> </td>
      <td>AMS 5608 Sheet, Strip and Plate<br>
        AMS 5801 Welding Wire</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 230</th>
      <td>Haynes 230</td>
      <td>UNS N06230<br></td>
      <td> </td>
      <td>AMS 5878 Sheet, Strip and Plate<br>
        AMS 5891 Bar and Forgings</td>
      <td>DIN 17744 No 2.4733</td>
      <td>NiCr22W14Mo</td>
    </tr> <tr>
      <th>MP159</th>
      <td>MP159</td>
      <td>UNS R30159</td>
      <td> </td>
      <td>AMS 5841 Bar<br>
        AMS 5845 Bar<br>
        AMS 5843 Bar</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>MP35N</th>
      <td>MP35N</td>
      <td>UNS R30035</td>
      <td> </td>
      <td>AMS 5844 VIM VAR Bar<br>
        AMS 5845 VIM VAR Bar<br>
        AMS 5758 VIM VAR Bar</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Multimet N155</th>
      <td>Multimet</td>
      <td>UNS R30155</td>
      <td> </td>
      <td>AMS 5532 Sheet, Plate and Strip<br>
        AMS 5769 Bars, Rings and Forgings<br>
        AMS 5794 Welding Wire<br>
        AMS 5795 Coated Electrodes</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Waspaloy</th>
      <td>Waspaloy</td>
      <td>UNS N07001</td>
      <td> </td>
      <td>AMS 5544 Sheet, Strip and Plate<br>
        AMS 5586 Welded Tube<br>
        AMS 5828 Welding Wire<br>
        AMS 5704 Bar and Forgings<br>
          AMS 5706 Bar and Forgings<br>
          AMS 5707 Bar and Forgings<br>
          AMS 5708 Bar and Forgings<br>
          AMS 5709 Bar and Forgings<br></td>
      <td>WS 2.4654</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy R41</th>
      <td>Rene 41<br>
        Udimet alloy R41</td>
      <td>UNS N07041</td>
      <td> </td>
      <td>AMS 5545 Sheet, Strip and Plate<br>
        AMS 5712 Bars and Forgings<br>
        AMS 5713 Bars and Forgings<br>
        AMS 5800 Welding Wire</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Cobalt Alloy 6b</th>
      <td>Stellite 6b</td>
      <td>UNS R30016</td>
      <td> </td>
      <td>AMS 5894 Bar, Sheet, Plate</td>
      <td> </td>
      <td> </td>
    </tr>
    
  </tbody>
</table></div><br>

<h4>
  Low Expansion Nickel-Iron Alloys</h4>
   <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS No.</th>
      <th>British Specs</th>
      <th>American Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr> <tr>
      <th>Kovar</th>
      <td>Alloy K<br>
        Nilo-K<br>
        Rodar</td>
      <td>UNS K94610</td>
      <td> </td>
      <td>ASTM F15<br>
        ASTM F26<br>
        AMS 7726 Wire<br>
        AMS 7727 Bar and Forgings<br>
        AMS 7728 Sheet, Strip and Plate<br>
        MIL-I-23011 Class 1</td>
      <td>WS 1.3981</td>
      <td>AFNOR NF A54-301</td>
    </tr> <tr>
      <th>Invar 36</th>
      <td>Alloy 36<br>
        Nilo 36<br>
        Super Invar 32-5</td>
      <td>UNS K93600<br>
        UNS K93601<br>
        UNS K93603<br>
        UNS K93050</td>
      <td> </td>
      <td>ASTM F1684<br>
        MIL-S-16598 Tooling plate<br>
        ASTM B388 Sheet &amp; strip<br>
        ASTM B753 <br>
        K93050 Free-cut Invar</td>
      <td>WS 1.3912<br></td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 42</th>
      <td>Nilo 42<br>
        Low expansion 42 Alloy</td>
      <td>UNS K94100</td>
      <td> </td>
      <td>ASTM F30<br>
        ASTM B 753<br>
        AMS 5683 Welding Wire</td>
      <td>WS 1.3917</td>
      <td>DIN 17745<br>
        AFNOR NF A54-301</td>
    </tr> <tr>
      <th>Alloy 45</th>
      <td>Low expansion 45 Alloy</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 46</th>
      <td>Glass sealing 46 Alloy</td>
      <td>UNS K94600</td>
      <td> </td>
      <td>ASTM F30</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 48</th>
      <td>Nilo 48</td>
      <td>UNS K94800</td>
      <td> </td>
      <td>ASTM F30</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 52</th>
      <td>Glass sealing 52 Alloy</td>
      <td>UNS N14052</td>
      <td> </td>
      <td>ASTM F30</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 475</th>
      <td>Nilo 475</td>
      <td>UNS K95000</td>
      <td> </td>
      <td>AMS 7718 Bar, Tube and Forgings<br>
        MIL-N-14411 Comp 3</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Mu-Metal</th>
      <td>Hy-Mu 80<br>
        Permalloy</td>
      <td> </td>
      <td> </td>
      <td>MIL-N-14411 C<br>
        ASTM A753</td>
      <td> </td>
      <td> </td>
    </tr>
    
  </tbody>
</table></div><br>

<h4>
  Special Steels</h4>
   <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS No.</th>
      <th>British Specs</th>
      <th>American Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr> <tr>
      <th>Aermet 100</th>
      <td> </td>
      <td>UNS K92580</td>
      <td> </td>
      <td>AMS 6532 Bar and Forgings</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Maraging 250</th>
      <td>Udimar 250<br>
        Maraging C250<br>
        Vascomax C250</td>
      <td>
        UNS K92890<br>
        UNS K92940</td>
      <td>BS S162<br></td>
      <td>AMS 6512 Bar, Tube, Forgings<br>
        AMS 6520 Sheet, Strip and Plate<br>
        ASTM A646<br>
        MIL-S-46850 Type 3</td>
      <td>WS 1.6359</td>
      <td> </td>
    </tr> <tr>
      <th>Maraging 300</th>
      <td>Udimar 300<br>
        Maraging C300</td>
      <td>UNS K93120<br>
        UNS K93160</td>
      <td> </td>
      <td>AMS 6514 Bar, Tube and Forgings<br>
        AMS 6521 Sheet, Strip and Plate<br>
        MIL-S-46850 TYPE 4</td>
      <td>WS 1.6354<br>
        WS 1.6358<br></td>
      <td> </td>
    </tr> <tr>
      <th>Maraging 350</th>
      <td>Maraging C350<br>
        Vascomax C350</td>
      <td> </td>
      <td> </td>
      <td>AMS 6515<br>
        MIL-S-46850</td>
      <td>WS 1.6356</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 20 / 020</th>
      <td>Carpenter 20Cb-3<br>
        Incoloy 020</td>
      <td>UNS N08020</td>
      <td> </td>
      <td> </td>
      <td>WS 2.4660</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 28<br>
        (Tube *)</th>
      <td>Incoloy 028</td>
      <td>UNS N08028</td>
      <td> </td>
      <td> </td>
      <td>WS 1.4563</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 330</th>
      <td>Incoloy 330</td>
      <td> </td>
      <td> </td>
      <td>AMS 5716 Sheet and Strip</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy A-286</th>
      <td>Incoloy A-286</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr>
    
  </tbody>
</table></div><br>

<h4>
  Other</h4>
   <div class="table-responsive">
<table width="100%" class="table-bordered">
  <tbody>
    <tr>
      <th>Alloy Name</th>
      <th>Trade Name</th>
      <th>UNS No.</th>
      <th>British Specs</th>
      <th>American Specs</th>
      <th>German Specs</th>
      <th>French Specs</th>
    </tr> <tr>
      <th>Alloy 22</th>
      <td>Hastelloy C-22</td>
      <td>UNS N06022</td>
      <td> </td>
      <td> </td>
      <td>WS 2.4602</td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 27</th>
      <td>Glass sealing 27 Alloy</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 39</th>
      <td>Low Expansion 39 Alloy</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 43ph</th>
      <td>Low expansion 43Ph Alloy</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 77</th>
      <td>Nilomag 77</td>
      <td> </td>
      <td> </td>
      <td>AMS 6519 Bar, Tube, Forging</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Nickel 211</th>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 260</th>
      <td> </td>
      <td>UNS N03260</td>
      <td> </td>
      <td>AMS 5890 Bar and Forgings</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy B</th>
      <td>Brightray B</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy C</th>
      <td>Brightray C</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy G-3</th>
      <td>INCO G-3</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy B-2</th>
      <td>Hastelloy B-2</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy N</th>
      <td>Hastelloy N</td>
      <td>UNS N10003</td>
      <td> </td>
      <td>AMS 5771 Bar and Forging<br>
        AMS 5607 Sheet, Strip and Plate</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy S</th>
      <td>Hastelloy S</td>
      <td>UNS N06635</td>
      <td> </td>
      <td>AMS 5711 Bar and Forging<br>
        AMS 5838 Welding Wire<br>
        AMS 5873 Sheet, Strip and Plate</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 301</th>
      <td>Duranickel 301</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 333</th>
      <td>RA-33</td>
      <td>UNS N06333</td>
      <td> </td>
      <td>AMS 5717 Bar and Forgings<br>
        AMS 5593 Sheet, Strip and Plate</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 401</th>
      <td>Monel 401</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 404</th>
      <td>Monel 404</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 450</th>
      <td>Monel 450</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 700</th>
      <td>Inconel 700</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 702</th>
      <td>Inconel 702</td>
      <td>UNS N07702</td>
      <td> </td>
      <td>AMS 5550 Sheet, Strip and Plate</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 713C</th>
      <td>Inconel 713C</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 801</th>
      <td>Incoloy 801</td>
      <td>UNS N08801</td>
      <td> </td>
      <td>AMS 5552 Sheet, Strip and Plate</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 903</th>
      <td>Incoloy 903</td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy 909</th>
      <td>Incoloy 909</td>
      <td>UNS N19909</td>
      <td> </td>
      <td>AMS 5884 Bar and Forgings<br>
        AMS 5892 Sheet and Strip<br>
        AMS 5893 Bar and Forgings</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th> </td>
      <td>FM-82</th>
      <td>UNS N06082</td>
      <td> </td>
      <td>AMS 5836 Welding Wire</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Nichrome V</th>
      <td>Nichrome V</td>
      <td>UNS N06003</td>
      <td> </td>
      <td>AMS 5676 Welding Wire<br>
        AMS 5677 Welding Electrodes<br>
        AMS 5682 Rods and Wire<br>
        MIL-R-5031 Cl 7<br>
        MIL-E-6844 Cl7<br></td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Alloy WE132</th>
      <td>Inconel we132</td>
      <td> </td>
      <td> </td>
      <td>MIL-E-6844 ClB</td>
      <td> </td>
      <td> </td>
    </tr> <tr>
      <th>Astroloy M</th>
      <td>Astroloy M</td>
      <td>UNS N13017</td>
      <td> </td>
      <td>AMS 5882 Forgings</td>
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

export default NickelAlloyForgeManufacturerPage;
