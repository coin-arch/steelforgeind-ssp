import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const BmsSpecPage = () => {
  const displayTitle = "BMS SPEC";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>BMS SPEC</title>
        <meta name="description" content="BMS SPEC forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
        <th>BMS SPEC</th>
        <th>GRADE OR PROCESS</th>
        <th>DESCRIPTION</th>
      </tr>
      <tr>
        <td>AA0111-001 </td>
        <td>NICKEL BASED ALLOYS</td>
        <td>Heat Treatment of Nickel Based Alloys</td>
      </tr>
      <tr>
        <td>AA0111-003</td>
        <td>BERYLLIUM COPPER</td>
        <td>Thermal Treatment of Beryllium</td>
      </tr>
      <tr>
        <td>AA0111-022 </td>
        <td>COPPER FLAT BAR</td>
        <td>HT of Copper &amp; Copper Alloys</td>
      </tr>
      <tr>
        <td>AA0111-024 </td>
        <td>MAGNETIC ALLOYS</td>
        <td>Heat Treatment of Magnetic Alloys</td>
      </tr>
      <tr>
        <td>BAC 5423 </td>
        <td>NDT</td>
        <td>Penetrant Inspection</td>
      </tr>
      <tr>
        <td>BAC 5424 </td>
        <td>NDT</td>
        <td>Magnetic Particle Inspection</td>
      </tr>
      <tr>
        <td>BAC 5439 </td>
        <td>NDT</td>
        <td>Ultrasonic Inspection, Longitudinal Wave</td>
      </tr>
      <tr>
        <td>BAC 5602 </td>
        <td>HT</td>
        <td>Heat Treat of Aluminum Alloys</td>
      </tr>
      <tr>
        <td>BAC 5611 </td>
        <td>HT</td>
        <td>Heat Treat of Copper &amp; Copper Alloys</td>
      </tr>
      <tr>
        <td>BAC 5613 </td>
        <td>HT</td>
        <td>Heat Treat of Titanium and Ti. Alloys</td>
      </tr>
      <tr>
        <td>BAC 5616 </td>
        <td>HT</td>
        <td>Heat Treat of Nickel &amp; Cobalt Base Alloy</td>
      </tr>
      <tr>
        <td>BAC 5617 </td>
        <td>HT</td>
        <td>Heat Treat of Alloy Steels</td>
      </tr>
      <tr>
        <td>BAC 5619 </td>
        <td>HT</td>
        <td>Heat Treat of Corrosion Resistant Steel</td>
      </tr>
      <tr>
        <td>BAC 5753  </td>
        <td>CP</td>
        <td>Cleaning &amp; Descaling of Titanium - Class II Only</td>
      </tr>
      <tr>
        <td>BAC 5759  </td>
        <td>CP</td>
        <td>Chemical Milling of Steel, Nickel and Cobalt Alloys</td>
      </tr>
      <tr>
        <td>BAC 5772 </td>
        <td>CP</td>
        <td>Chemical Milling of Aluminum Type I</td>
      </tr>
      <tr>
        <td>BAC 5772 </td>
        <td>CP</td>
        <td>Chemical Milling of Aluminum Type I &amp; II</td>
      </tr>
      <tr>
        <td>BAC 5772 </td>
        <td>CP</td>
        <td>Chemical Milling of Aluminum Type III</td>
      </tr>
      <tr>
        <td>BAC 5842  </td>
        <td>CP</td>
        <td>Chemical Milling of Titanium Alloys</td>
      </tr>
      <tr>
        <td>BMS 7-122 </td>
        <td>4330M</td>
        <td>4330M Stock, Block, Bar, Die Forgings</td>
      </tr>
      <tr>
        <td>BMS 7-182 </td>
        <td>9Ni-4Co-.30C</td>
        <td>9Ni-4Co-.30C Stock, Block, Bar, Die Forgings</td>
      </tr>
      <tr>
        <td>BMS 7-186 </td>
        <td>DIE BLOCK</td>
        <td>2014 Alum Stock, Block or Die Forging</td>
      </tr>
      <tr>
        <td>BMS 7-186  </td>
        <td>7075</td>
        <td>Alum Stock: Block &amp; Die Forgings (7075 only)</td>
      </tr>
      <tr>
        <td>BMS 7-214 </td>
        <td>7049</td>
        <td>7049 Alum Stock; Block &amp; Die Forgings</td>
      </tr>
      <tr>
        <td>BMS 7-214  </td>
        <td>7050</td>
        <td>7050 Alum Stock, Block &amp; Die Forgings</td>
      </tr>
      <tr>
        <td>BMS 7-214  </td>
        <td>7175</td>
        <td>7175 Alum Stock, Block &amp; Die Forgings</td>
      </tr>
      <tr>
        <td>BMS 7-234  </td>
        <td>3AL-2.5V</td>
        <td>3AL-2.5V Ti. Tube, Seamless</td>
      </tr>
      <tr>
        <td>BMS 7-240  </td>
        <td>15-5 CRES</td>
        <td>15-5 CRES Steel Sheet/Plate</td>
      </tr>
      <tr>
        <td>BMS7-240 Ty I </td>
        <td>15-5PH</td>
        <td>15-5PH (UNS S15500) Sheet, Plate and Strip</td>
      </tr>
      <tr>
        <td>BMS7-240 Ty I </td>
        <td>15-5PH</td>
        <td>15-5PH (UNS S15500) Sheet, Plate and Strip</td>
      </tr>
      <tr>
        <td>BMS7-240 Ty II </td>
        <td>15-5PH</td>
        <td>15-5PH (UNS S15500) Sheet, Plate and Strip</td>
      </tr>
      <tr>
        <td>BMS 7-247  </td>
        <td>6AL/4V</td>
        <td>6AL-4V Ti. Forging, Premium Quality</td>
      </tr>
      <tr>
        <td>BMS 7-254  </td>
        <td>2324</td>
        <td>2324 Aluminum Plate</td>
      </tr>
      <tr>
        <td>BMS 7-255  </td>
        <td>2224</td>
        <td>2224 Alum Extruded Bar, Rod &amp; Shapes</td>
      </tr>
      <tr>
        <td>BMS 7-256 </td>
        <td>7150</td>
        <td>7150 Alum Plate</td>
      </tr>
      <tr>
        <td>BMS 7-257</td>
        <td>7150</td>
        <td>7150 Alum Extruded Bar, Rod &amp; Shapes</td>
      </tr>
      <tr>
        <td>BMS 7-26 </td>
        <td>4340AQ</td>
        <td>4340 Stock, Block, Bar &amp; Die Forgings</td>
      </tr>
      <tr>
        <td>BMS 7-260</td>
        <td>10V-2Fe-3AL</td>
        <td>10V2Fe3A1- Ti Forgings</td>
      </tr>
      <tr>
        <td>BMS 7-28 </td>
        <td>4340 AQ</td>
        <td>4340 Stock, Block, Bar &amp; Die Forgings (Steel)</td>
      </tr>
      <tr>
        <td>BMS 7-302  </td>
        <td>7075</td>
        <td>7075 Aluminum High Formability Bare and Alclad Sheet</td>
      </tr>
      <tr>
        <td>BMS 7-305  </td>
        <td>2024</td>
        <td>2024 Aluminum High Formability Alclad Sheet</td>
      </tr>
      <tr>
        <td>BMS 7-306  </td>
        <td>7150</td>
        <td>7150 Aluminum Extruded Bar Rod and Shapes (QPL)</td>
      </tr>
      <tr>
        <td>BMS 7-323 </td>
        <td>7050</td>
        <td>High Strength Alum Plate</td>
      </tr>
      <tr>
        <td>BMS 7-34 </td>
        <td>4330V</td>
        <td>4330 Steel Sheet, Steel Plate</td>
      </tr>
      <tr>
        <td>BMS 7-182 Ty. IV</td>
        <td>HP9-4-20</td>
        <td>BOEING ALLOY, BAR FORGINGS</td>
      </tr>
      <tr>
        <td>BMS 7-351 </td>
        <td>15-5PH</td>
        <td>BOEING STEEL, 15-5PH CONTROLLED FRACTURE TOUGHNESS</td>
      </tr>
      <tr>
        <td>BSS 7039 </td>
        <td>NDT</td>
        <td>Liquid Penetrant Inspection</td>
      </tr>
      <tr>
        <td>BSS 7040 </td>
        <td>NDT</td>
        <td>Magnetic Particle Inspection</td>
      </tr>
      <tr>
        <td>BSS 7052 </td>
        <td>NDT</td>
        <td>Ultrasonic Inspection, Longitudinal Wave</td>
      </tr>
      <tr>
        <td>BSS 7055 </td>
        <td>NDT</td>
        <td>Ultrasonic Inspection</td>
      </tr>
      <tr>
        <td>DPS4.519 </td>
        <td>ALUMINUM PLATE</td>
        <td>Roll Forming - Aluminum</td>
      </tr>
      <tr>
        <td>DPS4.601 </td>
        <td>GRINDING</td>
        <td>Blanchard Grinding</td>
      </tr>
      <tr>
        <td>DPS4.804 </td>
        <td>HSLA</td>
        <td>High Strength Low Alloy Steel</td>
      </tr>
      <tr>
        <td>DPS9.481 </td>
        <td>CP</td>
        <td>Chemical Milling - Aluminum</td>
      </tr>
      <tr>
        <td>DPS9.482 </td>
        <td>CP</td>
        <td>Chemical Milling Requirements - Low Alloy Steels</td>
      </tr>
      <tr>
        <td>DPS9.483 </td>
        <td>CP</td>
        <td>Chemical Milling - Titanium</td>
      </tr>
      <tr>
        <td>DPS9.484 </td>
        <td>CP</td>
        <td>Chemical Milling - Corrosion Resistant Steel</td>
      </tr>
      <tr>
        <td>DPS9.485 </td>
        <td>CP</td>
        <td>Chemical Milling - Nickel</td>
      </tr>
      <tr>
        <td>HP11-14 M250</td>
        <td>COPPER PLATE</td>
        <td>HT Furnace Brazing - Copper &amp; Nickel</td>
      </tr>
      <tr>
        <td>HP11-23 M253 </td>
        <td>ALUMINUM FLAT BAR</td>
        <td>Dip Brazing - Aluminum</td>
      </tr>
      <tr>
        <td>HP11-25 M271 </td>
        <td>AEROSPACE METALS</td>
        <td>Inertia Welding - Metals</td>
      </tr>
      <tr>
        <td>HP1-20 M181  </td>
        <td>MAGNESIUM PLATE</td>
        <td>HT Magnesium</td>
      </tr>
      <tr>
        <td>HP16-21 M708 </td>
        <td>STRUCTURAL METAL</td>
        <td>Structural Bonding - Metal / Metal</td>
      </tr>
      <tr>
        <td>HP16-30 M710 </td>
        <td>HIGH STRENGTH STEEL</td>
        <td>Structural Bonding - High Strength - Metals &amp; Nonmetallics</td>
      </tr>
      <tr>
        <td>HP18-10 M101E </td>
        <td>4340 STEEL</td>
        <td>HT Steel - 4340 </td>
      </tr>
      <tr>
        <td>HP18-11 M920 </td>
        <td>EDM MACHINING</td>
        <td>Electrochemical Machining</td>
      </tr>
      <tr>
        <td>HP18-12 M922 </td>
        <td>HIGH STRENGTH STEEL</td>
        <td>Low Stress Grinding - High Strength Steel (270 - 305 KSI)</td>
      </tr>
      <tr>
        <td>HP18-4 M531</td>
        <td>CP</td>
        <td>Chemical Milling of Steel, Nickel and Cobalt Alloys</td>
      </tr>
      <tr>
        <td>HP2-11 M161A </td>
        <td>STEEL GEARS</td>
        <td>Carburizing - Steel</td>
      </tr>
      <tr>
        <td>HP2-2 M161 </td>
        <td>STEEL BAR</td>
        <td>Carburizing - Steel</td>
      </tr>
      <tr>
        <td>HP2-3 M171 </td>
        <td>STEEL RINGS</td>
        <td>Nitriding - Steel</td>
      </tr>
      <tr>
        <td>HP2-4 M165 </td>
        <td>STEEL PLATE</td>
        <td>Induction Hardening - Steel</td>
      </tr>
      <tr>
        <td>HP2-8 M283A </td>
        <td>WEAR RESISTANT</td>
        <td>Metallic - Wear Resistant Plate</td>
      </tr>
      <tr>
        <td>HP2-9 M171A </td>
        <td>HIGH STRENGTH STEEL</td>
        <td>Nitriding - Steel</td>
      </tr>
      <tr>
        <td>HP30-4 M441 </td>
        <td>GRINDING</td>
        <td>Etching For Detection Of Grinding Burns</td>
      </tr>
      <tr>
        <td>HP4-120 M703A</td>
        <td>TITANIUM PLATE</td>
        <td>Bonding Preparation - Titanium</td>
      </tr>
      <tr>
        <td>HP4-121 M703B</td>
        <td>AM 355</td>
        <td>Bonding Preparation - AM 355 Stainless Steel</td>
      </tr>
      <tr>
        <td>HP4-36 M500 </td>
        <td>METAL PARTS</td>
        <td>Shot &amp; Glass Bead Peening Metal Parts</td>
      </tr>
      <tr>
        <td>HP4-49 M701 </td>
        <td>STAINLESS STEEL</td>
        <td>Adhesive Bonding - Nickel / Stainless Steel</td>
      </tr>
      <tr>
        <td>HP4-7 M332A </td>
        <td>FERROUS METALS</td>
        <td>Manganese &amp; Zinc Phosphate Coatings for Ferrous Metals</td>
      </tr>
      <tr>
        <td>HP4-9 M324 </td>
        <td>MAGNESIUM BAR</td>
        <td>Corrosion Protection - Magnesium</td>
      </tr>
      <tr>
        <td>HP6-22 M430 </td>
        <td>ULTRA SONIC</td>
        <td>NDT 7114/3 Ultrasonic Inspection - Metals</td>
      </tr>
      <tr>
        <td>HP6-46 M444 </td>
        <td>ULTRA SONIC</td>
        <td>NDT 7114/3 Ultrasonic Inspection - Composites</td>
      </tr>
      <tr>
        <td>HP6-53 M440 </td>
        <td>EDDY CURRENT</td>
        <td>Eddy Current Inspection</td>
      </tr>
      <tr>
        <td>HP9-20 M703C </td>
        <td>TUNGSTEN SUPPLIER</td>
        <td>Bonding Preparation - Tungsten</td>
      </tr>
      <tr>
        <td>HP9-24 M512C </td>
        <td>PENETRANT</td>
        <td>Cleaning of Aluminum for Penetrant Inspection</td>
      </tr>
      <tr>
        <td>HP9-26 M703D </td>
        <td>STAINLESS STEEL</td>
        <td>Bonding Preparation - Stainless Steel 300 series</td>
      </tr>
      <tr>
        <td>LA0111-011 </td>
        <td>COPPER ALLOYS</td>
        <td>Heat Treatment of Copper and Copper Alloys</td>
      </tr>
      <tr>
        <td>LB0160-180</td>
        <td>HP9-4-20</td>
        <td>(ROCKWELL) ALLOY, BAR FORGINGS</td>
      </tr>
      <tr>
        <td>MA0111-301 </td>
        <td>ALUMINUM BAR</td>
        <td>Heat Treat Aluminum Alloys SMPP Rqd</td>
      </tr>
      <tr>
        <td>MA0111-303 </td>
        <td>COBALT BASED ALLOYS</td>
        <td>Heat Treat NI &amp; Cobalt Base Alloys SMPP Rqd</td>
      </tr>
      <tr>
        <td>MA0111-304 </td>
        <td>Ti Alloys</td>
        <td>Heat Treat Ti &amp; Ti Alloys SMPP Rqd</td>
      </tr>
      <tr>
        <td>MA0111-307 </td>
        <td>PH ALLOYS</td>
        <td>Heat Treat Corrosion Resistant PH Alloys SMPP Rqd</td>
      </tr>
      <tr>
        <td>PR5-24 N131A </td>
        <td>4340 260-280 KSI</td>
        <td>Heat Treatment of 4340 Steel Parts to 260-280,00 PSI Tensile Strength</td>
      </tr>
      <tr>
        <td>PR605-11 N161</td>
        <td>LOW ALLOY STEEL</td>
        <td>Carburizing Carbon and Low Alloy Steels</td>
      </tr>
      <tr>
        <td>PR605-14 N131B </td>
        <td>440C</td>
        <td>Heat Treatment of 440C for Low Temperature Service</td>
      </tr>
      <tr>
        <td>PS15000.10</td>
        <td>180-200 KSI </td>
        <td>Hardening Martensitic Stainless Steels to 180-200 KSI</td>
      </tr>
      <tr>
        <td>PS15000.11 </td>
        <td>H1025 COND.</td>
        <td>Hardening PH Grade Stainless Steel to H Condition</td>
      </tr>
      <tr>
        <td>PS15000.12 </td>
        <td>H900 COND</td>
        <td>Hardening PH Grade Stainless Steel to CH900 </td>
      </tr>
      <tr>
        <td>PS15000.13 </td>
        <td>PH GRADE</td>
        <td>Hardening PH Grade Stainless Steel to RH Condition</td>
      </tr>
      <tr>
        <td>PS15000.14 </td>
        <td>PH STAINLESS STEEL</td>
        <td>Hardening PH Grade Stainless Steel to TH Condition</td>
      </tr>
      <tr>
        <td>PS15000.3 </td>
        <td>NORMALIZED ALLOYS</td>
        <td>HT Steel - Normalizing</td>
      </tr>
      <tr>
        <td>PS15000.4 </td>
        <td>NORMALIZED &amp; TEMPERED</td>
        <td>HT Steel - Normalizing &amp; Tempering</td>
      </tr>
      <tr>
        <td>PS15000.5 </td>
        <td>HT STEEL</td>
        <td>HT Steel - Hardening (&lt; 200 KSI)</td>
      </tr>
      <tr>
        <td>PS15000.6  </td>
        <td>HT STEEL</td>
        <td>HT Steel - Hardening (&gt; 200 KSI)</td>
      </tr>
      <tr>
        <td>PS15000.7 </td>
        <td>4340 F COND.</td>
        <td>HT Steel - Martempering 4340</td>
      </tr>
      <tr>
        <td>PS15000.8 </td>
        <td>4330V MOD</td>
        <td>HT Steel - Martempering 4330V</td>
      </tr>
      <tr>
        <td>PS15000.9 </td>
        <td>ANNEALED ALLOY STEEL</td>
        <td>HT Steel - Annealing Stainless &amp; 18% Ni</td>
      </tr>
      <tr>
        <td>PS15151  </td>
        <td>440C ROUND BAR</td>
        <td>Hardening &amp; Cold Stabilization 440C</td>
      </tr>
      <tr>
        <td>PS15154 </td>
        <td>AGE HARDENING</td>
        <td>Age Hardening 18% Ni</td>
      </tr>
      <tr>
        <td>PS15165 </td>
        <td>QUENCH &amp; TEMPER</td>
        <td> HP Quench &amp; Temper Hardenable</td>
      </tr>
      <tr>
        <td>PS15166 </td>
        <td>QUENCH &amp; TEMPER</td>
        <td>HP Quench &amp; Temper Hardenable</td>
      </tr>
      <tr>
        <td>PS15169 </td>
        <td>AERMET 100 FORGINGS</td>
        <td>Aermet 100</td>
      </tr>
      <tr>
        <td>PS15233 </td>
        <td>17-7PH SUPPLIER</td>
        <td>17-7PH to TH 1050 Condition</td>
      </tr>
      <tr>
        <td>PS15296 </td>
        <td>300M 280-300 KSI</td>
        <td>Hardening 300M to 280,000-300,000 PSI</td>
      </tr>
      <tr>
        <td>PS15300 </td>
        <td>4340 260-280 KSI</td>
        <td>Hardening 4340 to 260,000-280,000 PSI</td>
      </tr>
      <tr>
        <td>PS15301 </td>
        <td>H-11 TOOL STEEL</td>
        <td>Hardening H-11</td>
      </tr>
      <tr>
        <td>PS15305 </td>
        <td>300M NORM &amp; SUB CR ANN</td>
        <td>Subcritical Annealing 300M</td>
      </tr>
      <tr>
        <td>PS15500 </td>
        <td>ALUMINUM ALLOYS</td>
        <td>Al Alloys</td>
      </tr>
      <tr>
        <td>PS15600 </td>
        <td>SUPER ALLOYS</td>
        <td>Super Alloy</td>
      </tr>
      <tr>
        <td>PS15800 </td>
        <td>TITANIUM ALLOYS</td>
        <td>Titanium</td>
      </tr>
      <tr>
        <td>PS15935 </td>
        <td>BRASS ALLOYS</td>
        <td>Beryllium Copper / Brass</td>
      </tr>
      <tr>
        <td>ST0111AA0021 </td>
        <td>CORROSION RESISTANT</td>
        <td>Heat Treatment of Cast Corrosion Resistant Steels</td>
      </tr>
      <tr>
        <td>ST0111GA0005 </td>
        <td>COPPER ALLOYS</td>
        <td>Heat Treatment of Copper &amp; Copper Alloys</td>
      </tr>
      <tr>
        <td>ST0111LA0002  </td>
        <td>HP9NI-4CO-20</td>
        <td>Heat Treatment of 9NI-4CO Alloy Steel-SMPP Req'd</td>
      </tr>
      <tr>
        <td>ST0111LA0005 </td>
        <td>ALLOY STEEL SUPPLIER</td>
        <td>Heat Treatment Carbon and Alloy Steels</td>
      </tr>
      <tr>
        <td>ST0111LA0007 </td>
        <td>HIGH STRENGTH STEEL</td>
        <td>Heat Treat of Ultra High Strength Steel-SMPP Req'd</td>
      </tr>
      <tr>
        <td>ST0111LA0011 </td>
        <td>CARBON STEEL</td>
        <td>Surface Hardening of Carbon &amp; Alloy Steel</td>
      </tr>
      <tr>
        <td>ST0160LB0002</td>
        <td>HP9-4-20</td>
        <td>BOEING ALLOY, BAR FORGINGS</td>
      </tr>
      <tr>
        <td>ST0160LB0004</td>
        <td>HP9-4-30</td>
        <td>BOEING ALLOY, BAR FORGINGS</td>
      </tr>
      <tr>
        <td>ST0160LB0012</td>
        <td>HP9-4-30</td>
        <td>Steel Ingot  9Ni-4Co-.30C Forgings</td>
      </tr>
      <tr>
        <td>ST0160LB0012 </td>
        <td>HP9NI-4CO-30</td>
        <td>HP9-4-30 (Rockwell) Alloy, Bar, Forgings</td>
      </tr>
      <tr>
        <td>ST0160LB0013 </td>
        <td>13-8</td>
        <td>BOEING</td>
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

export default BmsSpecPage;
