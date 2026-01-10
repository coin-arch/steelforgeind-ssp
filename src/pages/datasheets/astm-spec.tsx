import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const AstmSpecPage = () => {
  const displayTitle = "American Society for Testing and Materials SPEC";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>American Society for Testing and Materials SPEC</title>
        <meta name="description" content="American Society for Testing and Materials Specification forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
      <th>ASTM SPEC</th>
      <th>GRADE OR PROCESS</th>
      <th>DESCRIPTION</th>
    </tr>
    <tr>
      <td>ASTM-E-1444</td>
      <td>  </td>
      <td>Magnetic Particle Inspection</td>
    </tr>
    <tr>
      <td>ASTM-E-1417</td>
      <td>  </td>
      <td>Penetrant Inspection</td>
    </tr>
    <tr>
      <td>ASTM-E-1742 </td>
      <td>  </td>
      <td>Radiographic Inspection</td>
    </tr>
    <tr>
      <td>ASTM 2631</td>
      <td>  </td>
      <td>Ultrasonic Inspection</td>
    </tr>
    <tr>
      <td>29 / A29M</td>
      <td>  </td>
      <td>Steel Bars, Carbon and Alloy, Hot-Wrought, General Requirements for</td>
    </tr>
    <tr>
      <td>A108</td>
      <td>  </td>
      <td>Steel Bar, Carbon and Alloy, Cold-Finished</td>
    </tr>
    <tr>
      <td>A125</td>
      <td>  </td>
      <td>Steel Springs, Helical, Heat-Treated</td>
    </tr>
    <tr>
      <td>A193</td>
      <td> </td>
      <td>Alloy-Steel and Stainless Steel Bolting Materials for High-Temperature Service</td>
    </tr>
    <tr>
      <td>A213</td>
      <td> </td>
      <td>Seamless Ferritic and Austenitic Alloy-Steel Boiler, Superheater, and Heat-Exchanger Tubes</td>
    </tr>
    <tr>
      <td>A255</td>
      <td>  </td>
      <td>Standard Test Methods for Determining Hardenability of Steel</td>
    </tr>
    <tr>
      <td>A269</td>
      <td> </td>
      <td>Seamless and Welded Austenitic Stainless Steel Tubing for General Service</td>
    </tr>
    <tr>
      <td>A304</td>
      <td>  </td>
      <td>Carbon and Alloy Steel Bars Subject to End-Quench Hardenability Requirements</td>
    </tr>
    <tr>
      <td>A311 / A311M</td>
      <td>  </td>
      <td>Cold-Drawn, Stress-Relieved Carbon Steel Bars Subject to Mechanical Property Requirements</td>
    </tr>
    <tr>
      <td>A322</td>
      <td>  </td>
      <td>Steel Bars, Alloy, Standard Grades</td>
    </tr>
    <tr>
      <td>A355</td>
      <td>  </td>
      <td>Steel Bars, Alloys, for Nitriding</td>
    </tr>
    <tr>
      <td>A400</td>
      <td>  </td>
      <td>Steel Bars, Selection Guide, Composition, and Mechanical Properties</td>
    </tr>
    <tr>
      <td>A434</td>
      <td>  </td>
      <td>Steel Bars, Alloy, Hot-Wrought or Cold-Finished, Quenched and Tempered</td>
    </tr>
    <tr>
      <td>A499</td>
      <td>  </td>
      <td>Steel Bars and Shapes, Carbon Rolled from &ldquo;T&rdquo; Rails</td>
    </tr>
    <tr>
      <td>A519</td>
      <td> </td>
      <td>Seamless Carbon and Alloy Steel Mechanical Tubing</td>
    </tr>
    <tr>
      <td>A575</td>
      <td>  </td>
      <td>Steel Bars, Carbon, Merchant Quality, M-Grades</td>
    </tr>
    <tr>
      <td>A576</td>
      <td>  </td>
      <td>Steel Bars, Carbon, Hot-Wrought, Special Quality</td>
    </tr>
    <tr>
      <td>A663 / A663M</td>
      <td>  </td>
      <td>Steel Bars, Carbon, Merchant Quality, Mechanical Properties</td>
    </tr>
    <tr>
      <td>A675 / A675M</td>
      <td>  </td>
      <td>Steel Bars, Carbon, Hot-Wrought, Special Quality, Mechanical Properties</td>
    </tr>
    <tr>
      <td>A689</td>
      <td>  </td>
      <td>Carbon and Alloy Steel Bars for Springs</td>
    </tr>
    <tr>
      <td>A696</td>
      <td>  </td>
      <td>Steel Bars, Carbon, Hot-Wrought or Cold-Finished, Special Quality, for Pressure Piping Components</td>
    </tr>
    <tr>
      <td>A702</td>
      <td>  </td>
      <td>Steel Fence Posts and Assemblies, Hot Wrought</td>
    </tr>
    <tr>
      <td>A739</td>
      <td>  </td>
      <td>Steel Bars, Alloy, Hot-Wrought, for Elevated Temperature or Pressure-Containing Parts, or Both</td>
    </tr>
    <tr>
      <td>A829</td>
      <td> </td>
      <td>Alloy Structural Steel Plates</td>
    </tr>
    <tr>
      <td>A914 / A914M</td>
      <td>  </td>
      <td>Steel Bars Subject to Restricted End-Quench Hardenability Requirements</td>
    </tr>
    <tr>
      <td>A920 / A920M</td>
      <td>  </td>
      <td>Steel Bars, Microalloy, Hot-Wrought, Special Quality, Mechanical Properties</td>
    </tr>
    <tr>
      <td>A921 / A921M</td>
      <td>  </td>
      <td>Steel Bars, Microalloy, Hot-Wrought, Special Quality, for Subsequent Hot Forging</td>
    </tr>
    <tr>
      <td>A1040</td>
      <td>  </td>
      <td>Guide for Specifying Harmonized Standard Grade Compositions for Wrought Carbon, Low-Alloy, and Alloy Steels</td>
    </tr>
    <tr>
      <td>A1075</td>
      <td>  </td>
      <td>Flanged Steel U-Channel Posts</td>
    </tr>
    <tr>
      <td>E618</td>
      <td>  </td>
      <td>Test Method for Evaluating Machining Performance of Ferrous Metals Using an Automatic Screw/Bar Machine</td>
    </tr>
    <tr>
      <td>A295 / A295M</td>
      <td>  </td>
      <td>High-Carbon Anti-Friction Bearing Steel</td>
    </tr>
    <tr>
      <td>A485</td>
      <td>  </td>
      <td>High Hardenability Antifriction Bearing Steel</td>
    </tr>
    <tr>
      <td>A534</td>
      <td>  </td>
      <td>Carburizing Steels for Anti-Friction Bearings</td>
    </tr>
    <tr>
      <td>A756</td>
      <td>  </td>
      <td>Stainless Anti-Friction Bearing Steel</td>
    </tr>
    <tr>
      <td>A866</td>
      <td>  </td>
      <td>Medium Carbon Anti-Friction Bearing Steel</td>
    </tr>
    <tr>
      <td>A892</td>
      <td>  </td>
      <td>Defining and Rating the Microstructure of High Carbon Bearing Steels</td>
    </tr>
    <tr>
      <td>E588</td>
      <td>  </td>
      <td>Detection of Large Inclusions in Bearing Quality Steel by the Ultrasonic Method</td>
    </tr>
    <tr>
      <td>A167</td>
      <td>  </td>
      <td>Stainless and Heat-Resisting Chromium-Nickel Steel Plate, Sheet, and Strip</td>
    </tr>
    <tr>
      <td>A176</td>
      <td>  </td>
      <td>Stainless and Heat-Resisting Chromium Steel Plate, Sheet, and Strip</td>
    </tr>
    <tr>
      <td>A240 / A240M</td>
      <td>  </td>
      <td>Chromium and Chromium-Nickel Stainless Steel Plate, Sheet, and Strip for Pressure Vessels and for General Applications</td>
    </tr>
    <tr>
      <td>A276</td>
      <td>  </td>
      <td>Stainless Steel Bars and Shapes</td>
    </tr>
    <tr>
      <td>A313 / A313M</td>
      <td>  </td>
      <td>Stainless Steel Spring Wire</td>
    </tr>
    <tr>
      <td>A314</td>
      <td>  </td>
      <td>Stainless Steel Billets and Bars for Forging</td>
    </tr>
    <tr>
      <td>A368</td>
      <td>  </td>
      <td>Stainless Steel Wire Strand</td>
    </tr>
    <tr>
      <td>A473</td>
      <td>  </td>
      <td>Stainless Steel Forgings</td>
    </tr>
    <tr>
      <td>A478</td>
      <td>  </td>
      <td>Chromium-Nickel Stainless Steel Weaving and Knitting Wire</td>
    </tr>
    <tr>
      <td>A479 / A479M</td>
      <td>  </td>
      <td>Stainless Steel Bars and Shapes for Use in Boilers and Other Pressure Vessels</td>
    </tr>
    <tr>
      <td>A480 / A480M</td>
      <td>  </td>
      <td>General Requirements for Flat-Rolled Stainless and Heat-Resisting Steel Plate, Sheet, and Strip</td>
    </tr>
    <tr>
      <td>A484 / A484M</td>
      <td>  </td>
      <td>General Requirements for Stainless Steel Bars, Billets, and Forgings</td>
    </tr>
    <tr>
      <td>A492</td>
      <td>  </td>
      <td>Stainless Steel Rope Wire</td>
    </tr>
    <tr>
      <td>A493</td>
      <td>  </td>
      <td>Stainless Steel Wire and Wire Rods for Cold Heading and Cold Forging</td>
    </tr>
    <tr>
      <td>A555 / A555M</td>
      <td>  </td>
      <td>General Requirements for Stainless Steel Wire and Wire Rods</td>
    </tr>
    <tr>
      <td>A564 / A564M</td>
      <td>  </td>
      <td>Hot-Rolled and Cold-Finished Age-Hardening Stainless Steel Bars and Shapes</td>
    </tr>
    <tr>
      <td>A565 / A565M</td>
      <td>  </td>
      <td>Martensitic Stainless Steel Bars for High-Temperature Service</td>
    </tr>
    <tr>
      <td>A580 / A580M</td>
      <td>  </td>
      <td>Stainless Steel Wire</td>
    </tr>
    <tr>
      <td>A581 / A581M</td>
      <td>  </td>
      <td>Free-Machining Stainless Steel Wire and Wire Rods</td>
    </tr>
    <tr>
      <td>A582 / A582M</td>
      <td>  </td>
      <td>Free-Machining Stainless Steel Bars</td>
    </tr>
    <tr>
      <td>A638 / A638M</td>
      <td>  </td>
      <td>Precipitation Hardening Iron Base Superalloy Bars, Forgings, and Forging Stock for High-Temperature Service</td>
    </tr>
    <tr>
      <td>A666</td>
      <td>  </td>
      <td>Annealed or Cold-Worked Austenitic Stainless Steel Sheet, Strip, Plate, and Flat Bar</td>
    </tr>
    <tr>
      <td>A693</td>
      <td>  </td>
      <td>Precipitation-Hardening Stainless and Heat-Resisting Steel Plate, Sheet, and Strip</td>
    </tr>
    <tr>
      <td>A705 / A705M</td>
      <td>  </td>
      <td>Age-Hardening Stainless Steel Forgings</td>
    </tr>
    <tr>
      <td>A793</td>
      <td>  </td>
      <td>Rolled Floor Plate, Stainless Steel</td>
    </tr>
    <tr>
      <td>A887</td>
      <td>  </td>
      <td>Borated Stainless Steel Plate, Sheet, and Strip for Nuclear Application</td>
    </tr>
    <tr>
      <td>A895</td>
      <td>  </td>
      <td>Free-Machining Stainless Steel Plate, Sheet, and Strip</td>
    </tr>
    <tr>
      <td>A959</td>
      <td>  </td>
      <td>Guide for Specifying Harmonized Standard Grade Compositions for Wrought Stainless Steels</td>
    </tr>
    <tr>
      <td>A968 / A968M</td>
      <td>  </td>
      <td>Chromium, Chromium-Nickel, and Silicon Alloy Steel Bars and Shapes for Corrosion and Heat-Resisting Service</td>
    </tr>
    <tr>
      <td>A1010 / A1010M</td>
      <td>  </td>
      <td>Higher-Strength Martensitic Stainless Steel Plate, Sheet , and Strip</td>
    </tr>
    <tr>
      <td>A1028</td>
      <td>  </td>
      <td>Stainless Steel Bars for Compressor and Turbine Airfoils</td>
    </tr>
    <tr>
      <td>A1069 / A1069M</td>
      <td>  </td>
      <td>Standard Specification for Laser-Fused Stainless Steel Bars, Plates, and Shapes</td>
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

export default AstmSpecPage;
