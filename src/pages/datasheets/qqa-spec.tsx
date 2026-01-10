import React from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';


const QqaSpecPage = () => {
  const displayTitle = "(QQ-A) FEDERAL SPECIFICATIONS";
  const bannerImage = '/img/page_hd.jpg';

  return (
    <div className="font-sans antialiased text-[#333] bg-white">
      <Head>
        <title>(QQ-A) FEDERAL SPECIFICATIONS</title>
        <meta name="description" content="(QQ-A) FEDERAL SPECIFICATIONS forged products such as forged bars & flanges, forged valves, tubes, & fittings, forged fasteners, forged rings & others are manufactured at Metal Ministry Inc." />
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
      <th>QQA SPEC</th>
      <th>GRADE OR PROCESS</th>
      <th>DESCRIPTION</th>
    </tr>
    <tr>
      <td>QQ-A-250/4E</td>
      <td>Aluminium Alloy 2024</td>
      <td>Aluminium 2024 Bare Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>QQ-A-250/5F </td>
      <td>Aluminium Alloy 2024</td>
      <td>Aluminium 2024 Bare Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>QQ-A-200/3F </td>
      <td>Aluminium Alloy 2024</td>
      <td>Aluminium 2024 Extruded Bar/Shapes</td>
    </tr>
    <tr>
      <td>QQ-A-225/6E  </td>
      <td>Aluminium Alloy 2024</td>
      <td>Aluminium 2024 Bar</td>
    </tr>
    <tr>
      <td>QQ-A-250/12F  </td>
      <td>Aluminium Alloy 7075</td>
      <td>Aluminium 7075 Bare Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>QQ-A-250/13E </td>
      <td>Aluminium Alloy 7075</td>
      <td>Aluminium 7075 Alclad Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>QQ-A-200/11E  </td>
      <td>Aluminium Alloy 7075</td>
      <td>Aluminium 7075 Extruded Bar/Shapes</td>
    </tr>
    <tr>
      <td>QQ-A-200/15B  </td>
      <td>Aluminium Alloy 7075</td>
      <td>Aluminium 7075 Exfol. Res. Extr. Bar/Shapes</td>
    </tr>
    <tr>
      <td>QQ-A-225/9E  </td>
      <td>Aluminium Alloy 7075</td>
      <td>Aluminium 7075 Bar</td>
    </tr>
    <tr>
      <td>QQ-A-250/24B </td>
      <td>Aluminium Alloy 7075</td>
      <td>Aluminium 7075 Exfol. Res. Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>QQ-A-250/14E  </td>
      <td>Aluminium Alloy 7178</td>
      <td>Aluminium 7178 Sheet &amp; Plate</td>
    </tr>
    <tr>
      <td>QQ-A-200/13C  </td>
      <td>Aluminium Alloy 7178</td>
      <td>Aluminium 7178 Extruded Bar/Shapes</td>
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

export default QqaSpecPage;
