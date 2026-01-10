import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const AmsSpecPage = () => {
  const displayTitle = "AMS SPEC";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>AMS SPEC</title>
        <meta name="description" content="Material And Standard Specification forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
      <th>AMS SPEC</th>
      <th>GRADE OR PROCESS</th>
      <th>DESCRIPTION</th>
    </tr>
    <tr>
      <td>AMS 2300</td>
      <td>MAM</td>
      <td>Premium Aircraft Quality Steel Cleanliness Magnetic Particle Inspection Procedure, Metric (SI) Measurement</td>
    </tr>
    <tr>
      <td>AMS 2303</td>
      <td>MAM</td>
      <td>Aircraft Quality Steel Cleanliness, Martenistic Corrosion-Resistant Steels, Magnetic Particle Inspection Procedure</td>
    </tr>
    <tr>
      <td>AMS 2432 </td>
      <td>STEEL </td>
      <td>Shot Peening of steel rounds &amp; flats</td>
    </tr>
    <tr>
      <td>AMS 2631 </td>
      <td>NDT</td>
      <td>Ultrasonic Insepction</td>
    </tr>
    <tr>
      <td>AMS 2759</td>
      <td>HT</td>
      <td>Heat Treat of Alloy Steels</td>
    </tr>
    <tr>
      <td>AMS 2759/2</td>
      <td>HT</td>
      <td>Heat Treat of Corrosion Resistant Steel</td>
    </tr>
    <tr>
      <td>AMS 2759/3</td>
      <td>HT</td>
      <td>Heat Treatment of Wrought, Precipitation Hardening (PH) Corrosion Resistant Steels</td>
    </tr>
    <tr>
      <td>AMS 2770 </td>
      <td>HT</td>
      <td>Heat Treat of Wrought Aluminum Alloys</td>
    </tr>
    <tr>
      <td>AMS 2772</td>
      <td>HT</td>
      <td>Heat Treatment of All Alloy Raw Materials</td>
    </tr>
    <tr>
      <td>AMS 2774</td>
      <td>HT</td>
      <td>Heat Treatment Wrought Nickel Alloy &amp; Cobalt Alloy Parts</td>
    </tr>
    <tr>
      <td>AMS 2801</td>
      <td>HT</td>
      <td>Heat Treat of Titanium and Ti. Alloys</td>
    </tr>
    <tr>
      <td>AMS 4050 </td>
      <td>7050</td>
      <td>7050 Aluminum Plate</td>
    </tr>
    <tr>
      <td>AMS 4201  </td>
      <td>7050</td>
      <td>7050 Aluminum Alloy Plate -T7651</td>
    </tr>
    <tr>
      <td>AMS 4340  </td>
      <td>7050</td>
      <td>7050 Aluminum Extruded Bar &amp; Shapes</td>
    </tr>
    <tr>
      <td>AMS 4342  </td>
      <td>7050</td>
      <td>7050 Alum Sheet/Plate Extruded Bar/Shape</td>
    </tr>
    <tr>
      <td>AMS 4344  </td>
      <td>7175</td>
      <td>7175 T73511 Extruded Bar, Rods &amp; Shapes</td>
    </tr>
    <tr>
      <td>AMS 4911 </td>
      <td>6AL-4V</td>
      <td>6AL-4V Titanium Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>AMS 4928  </td>
      <td>6AL-4V</td>
      <td>6AL-4V Ti. Stock, Block, Gar &amp; Die Forgings</td>
    </tr>
    <tr>
      <td>AMS 4935  </td>
      <td>6AL/4V</td>
      <td>6AL-4V Titanium Extruded Bar &amp; Shapes</td>
    </tr>
    <tr>
      <td>AMS 4971 </td>
      <td>6AL-6V-2SN</td>
      <td>6AL-6V-2Sn Ti. Stock, Block, Bar &amp; Die Forgings</td>
    </tr>
    <tr>
      <td>AMS 4976 </td>
      <td>6AL-2Sn-4Zr-2Mo</td>
      <td>6A1-2Sn-4Zr-2Mo Titanium Forgings</td>
    </tr>
    <tr>
      <td>AMS 4979  </td>
      <td>6AL-6V-2SN</td>
      <td>6AL-6V-2Sn Ti. Stock, Block, Bar &amp; Die Forgings</td>
    </tr>
    <tr>
      <td>AMS 5504</td>
      <td>410</td>
      <td>Steel Sheet, Strip, and Plate, Corrosion and Heat Resistant 12.5Cr Annealed</td>
    </tr>
    <tr>
      <td>AMS 5507</td>
      <td>316</td>
      <td>Steel Sheet, Strip, and Plate, Corrosion and Heat Resistant 17Cr 13Ni 2.5Mo, Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5512</td>
      <td>347</td>
      <td>Steel, Corrosion and Heat Resistant, Sheet, Strip, and Plate 18Cr 10.5Ni 0.80Cb Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5524</td>
      <td>316</td>
      <td>Steel, Corrosion and Heat Resistant, Sheet, Strip, and Plate 18Cr 13Ni 2.5Mo, Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5556</td>
      <td>347</td>
      <td>Steel, Corrosion and Heat-Resistant, Seamless or Welded Hydraulic Tubing 18Cr - 11Ni - 0.70Cb Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5557</td>
      <td>321</td>
      <td>Steel, Corrosion and Heat Resistant, Seamless or Welded Hydraulic Tubing 18.5Cr 10.5Ni 0.40Ti Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5558</td>
      <td>347</td>
      <td>Steel, Corrosion and Heat Resistant, Welded Tubing 18Cr 10.5Ni 0.70Cb Thin Wall, Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5559</td>
      <td>321</td>
      <td>Steel, Corrosion and Heat Resistant, Welded Tubing 18Cr 10.5Ni 0.40Ti Thin Wall, Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5560</td>
      <td>304</td>
      <td>Steel, Corrosion Resistant, Seamless Tubing 19Cr 10Ni Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5566</td>
      <td>304</td>
      <td>Steel, Corrosion Resistant, Seamless or Welded Hydraulic Tubing 19Cr 10Ni High Pressure, Cold Drawn</td>
    </tr>
    <tr>
      <td>AMS 5570</td>
      <td>321</td>
      <td>Steel, Corrosion and Heat Resistant, Seamless Tubing 18Cr 11Ni 0.40Ti Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5571</td>
      <td>347</td>
      <td>Steel, Corrosion and Heat Resistant, Seamless Tubing 17Cr 12.5Ni 2.5Mo, Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5573</td>
      <td>316</td>
      <td>Steel, Corrosion and Heat Resistant, Seamless Tubing 18Cr 10.5Ni 0.70(Cb+Ta) Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5589  </td>
      <td>718 NICKEL</td>
      <td>Inconel 718 Tube</td>
    </tr>
    <tr>
      <td>AMS 5596  </td>
      <td>718 INCO</td>
      <td>Inconel 718 Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>AMS 5599  </td>
      <td>625 INCO</td>
      <td>Inconnel 625 Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>AMS 5610</td>
      <td>416</td>
      <td>Steel Bars and Forgings, Corrosion and Moderate Heat Resistant, 12.5Cr, Low Carbon Free Machining</td>
    </tr>
    <tr>
      <td>AMS 5616</td>
      <td>Greek Ascaloy</td>
      <td>Steel, Corrosion and Heat Resistant, Bars, Wire, Forgings, Tubing, and Rings 13Cr, 2.0Ni, 3.0W Annealed</td>
    </tr>
    <tr>
      <td>AMS 5621</td>
      <td>420</td>
      <td>Steel Corrosion Heat Resistant, Bars, Wire, and Forgings 13Cr (0.30-0.40C) Annealed</td>
    </tr>
    <tr>
      <td>AMS 5622</td>
      <td>17-4PH</td>
      <td>Steel Bars, Wire, Forgings, Tubing, and Rings, Corrosion Resistant, 16Cr 4.0Ni 0.30(Cb+Ta) 4.0Cu, Precipitation Hardenable, Consumable Electrode Melted, Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5646</td>
      <td>347</td>
      <td>Steel, Corrosion and Heat Resistant, Bars, Wire, Forgings, Tubing, and Rings 17Cr 12Ni 2.5Mo, Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5653</td>
      <td>316L</td>
      <td>Steel, Corrosion and Heat Resistant, Bars, Wire, Forgings, Tubing, and Rings 18Cr 11Ni 0.60Cb Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 5655</td>
      <td>422</td>
      <td>Steel, Corrosion and Heat Resistant, Bars, Wire, and Forgings 12.5Cr 0.75Ni 1.0Mo 1.0W 0.24V (0.20-0.25C), Hardened and Tempered</td>
    </tr>
    <tr>
      <td>AMS 5864 </td>
      <td>13-8MO </td>
      <td>Corrosion resistant steel, steel plate, 13Cr 8.0Ni 2.2Mo 1.1Al, Vim/Var Melted, solution heat treated, Precipitation hardenable</td>
    </tr>
    <tr>
      <td>AMS 6346</td>
      <td>4130</td>
      <td>Steel Bars 0.95Cr 0.20Mo (0.28 to 0.33C) (SAE 4130) Hardened and Tempered, 125 Ksi (862 Mpa) Tensile Strength</td>
    </tr>
    <tr>
      <td>AMS 6359</td>
      <td>4340</td>
      <td>Steel Sheet, Strip, and Plate, 0.80Cr 1.8Ni 0.25Mo (0.38-0.43C)</td>
    </tr>
    <tr>
      <td>AMS 6360</td>
      <td>4130 TUBE</td>
      <td>Steel Tubing, Seamless 0.95 Cr 0.20Mo (0.28-0.33C) Normalized or Stress Relieved</td>
    </tr>
    <tr>
      <td>AMS 6361</td>
      <td>4130</td>
      <td>Steel Tubing, Seamless Round, 0.95Cr 0.20Mo (0.28-0.33C) 125,000 psi (862 Mpa) Tensile Strength</td>
    </tr>
    <tr>
      <td>AMS 6362</td>
      <td>4130</td>
      <td>Steel Tubing, Seamless, 0.95Cr 0.20Mo (0.28-0.33C) 150,000 psi (1034 Mpa) Tensile Strength</td>
    </tr>
    <tr>
      <td>AMS 6381</td>
      <td>4140</td>
      <td>Steel, Mechanical Tubing, 0.95Cr - 0.20Mo (0.38 - 0.43C)</td>
    </tr>
    <tr>
      <td>AMS 6382</td>
      <td>4140</td>
      <td>Steel Bars, Forgings and Rings, 0.95Cr 0.20Mo (0.38-0.43C), Annealed</td>
    </tr>
    <tr>
      <td>AMS 6390</td>
      <td>4140</td>
      <td>Steel Tubing, Mechanical, 0.95Cr 0.20Mo (0.38-0.43C)</td>
    </tr>
    <tr>
      <td>AMS 6395</td>
      <td>4140</td>
      <td>Steel Sheet, Strip, and Plate, 0.95Cr - 0.20Mo (0.38 - 0.43C)</td>
    </tr>
    <tr>
      <td>AMS 6409</td>
      <td>4340</td>
      <td>Steel Bars, Forgings and Tubing 0.80Cr 1.8Ni 0.25Mo (0.38-0.43C) Special Aircraft Quality Cleanliness, Normalized and Tempered</td>
    </tr>
    <tr>
      <td>AMS 6411</td>
      <td>4330M</td>
      <td>Steel Bars, Forgings and Tubing 0.88Cr 1.8Ni 0.42Mo 0.08V (0.28-0.33C) Consumable Electrode Remelted</td>
    </tr>
    <tr>
      <td>AMS 6414</td>
      <td>4340</td>
      <td>Steel Bars, Forgings and Tubing 0.80Cr 1.8Ni 0.25Mo (0.38-0.43C) Consumable Electrode Remelted</td>
    </tr>
    <tr>
      <td>AMS 6415</td>
      <td>4340</td>
      <td>Steel Bars, Forgings and Tubing 0.80Cr 1.8Ni 0.25Mo (0.38-0.43C)</td>
    </tr>
    <tr>
      <td>AMS 6427</td>
      <td>4330M</td>
      <td>Steel Bars, Forgings and Tubing 0.88Cr 1.8Ni 0.42Mo (0.28-0.33C)</td>
    </tr>
    <tr>
      <td>AMS 6454</td>
      <td>4340</td>
      <td>Steel Sheet, Strip and Plate 1.8Ni 0.80Cr 0.25Mo (0.38-0.43C) Consumable Electrode Melted</td>
    </tr>
    <tr>
      <td>AMS 6484</td>
      <td>4340</td>
      <td>Steel Bars, Forgings and Tubing 0.80Cr 1.8Ni 0.25Mo (0.38-0.43C) Normalized and Tempered</td>
    </tr>
    <tr>
      <td>AMS 6520</td>
      <td>Marvac 250 (maraging) </td>
      <td>Steel Sheet, Steel Plate and strip 18Ni 7.8Co 4.9Mo 0.40Ti 0.10Al Consumable electrode Melted Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 6521</td>
      <td>Marvac 350 (maraging) </td>
      <td>Steel Sheet, Steel Plate and strip 18.5Ni 9.0Co 4.9Mo 0.65Ti 0.10Al Consumable electrode Melted Solution Heat Treated</td>
    </tr>
    <tr>
      <td>AMS 6525</td>
      <td>HP9-4-20</td>
      <td>Alloy steel forgings, steel bars, steel tubing and rings 0.75Cr 9.0Ni 4.5Co 1.0Mo 0.09V (0.17-0.23C), Consumable Electrode Vacuum Melted (CEVM)</td>
    </tr>
    <tr>
      <td>AMS 6526</td>
      <td>HP9-4-30</td>
      <td>Steel Bars, Forgings, Tubings and Rings 1.0Cr 7.5Ni 4.5Co 1.0Mo 0.09V (0.29-0.34C), Consumable Electrode Vacuum Melted, Annealed</td>
    </tr>
    <tr>
      <td>AMS 6529</td>
      <td>4140</td>
      <td>Steel, Bars, 0.95Cr - 0.20Mo (0.38 - 0.43C) (SAE 4140), Special Aircraft-Quality Cleanliness, Normalized</td>
    </tr>
    <tr>
      <td>AMS 6930</td>
      <td>6AL/4V</td>
      <td>Titanium Ingot 6A1-4V Ingot</td>
    </tr>
    <tr>
      <td>AMS-S-5000</td>
      <td>4340</td>
      <td>Supersedes MIL-S-5000</td>
    </tr>
    <tr>
      <td>AMS-S-6758</td>
      <td>4130</td>
      <td>Steel, Chrome-Molybdenum (4130) Bars and Reforging Stock (Aircraft Quality); S/S MIL-S-6758</td>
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

export default AmsSpecPage;
