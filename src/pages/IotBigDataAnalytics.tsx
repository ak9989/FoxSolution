import { useState, useCallback, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { TableOfContents } from '@/components/ui/TableOfContents';
import { CertificationsSection } from '@/components/ui/Certification';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import FAQ from '@/components/ui/faq';
import ReviewCarousel from '../components/ui/reviewCarousel';
import { FaDownload } from "react-icons/fa";

const HeroSection = () => {
    return (
      <>
        {/* Hero Section with integrated breadcrumb - taking full viewport height */}
        <section id="hero" className="min-h-screen mb-20 flex flex-col justify-center bg-gradient-to-br from-blue-950 via-blue-950 to-blue-900 text-white">
          <div className="container mx-auto px-6 py-24">
            {/* Breadcrumb Navigation */}
            <div className="max-w-4xl">
              <div className="flex items-center text-sm mb-8">
                <a href="/" className="text-gray-300 hover:text-white">Home</a>
                <span className="mx-2">›</span>
                <a href="/services" className="text-gray-300 hover:text-white">Services</a>
                <span className="mx-2">›</span>
                <span className="text-blue-300">BIg data & Iot solutions</span>
              </div>
  
              {/* Hero Content */}
              <h1 className="text-5xl md:text-6xl font-bold mb-8">
              Your premier partner in crafting <span className="text-blue-400">Big Data & IoT solutions</span> 
              </h1>
  
              <p className="text-lg md:text-xl mb-12 max-w-3xl">
              Elevate your business with SumatoSoft’s expertise in Big Data analytics & Internet of Things. Welcome to the forefront of innovation.
              </p>
  
              <div className="flex flex-wrap items-center gap-6">
                <button className="bg-red-500 hover:bg-red-600 text-white font-medium px-10 py-4 rounded transition duration-300">
                  Empower Data Now
                </button>
  
                <div className="flex flex-col">
                    <span className="text-sm text-white mb-1">Clients rate our services</span>
                    <div className="flex items-center">
                        <div className="flex text-[#f5a623] text-base">
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                        </div>
                    <span className="ml-2 font-semibold text-[#f5a623] text-base">5,0</span>
                    </div>
              </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  };

  //logos
  const Logos = () => {
    const logos = [
      {
        name: 'Toyota',
        svg: (
          <img
            src="https://sumatosoft.com/wp-content/uploads/2022/12/5c98e3297e3bc92bd580af14_toyota_l-1.svg"
            alt="Toyota Logo"
            className="w-24 h-20 object-contain transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110"
          />
        )
      },
      {
        name: 'Desai',
        svg: (
          <img src="https://sumatosoft.com/wp-content/uploads/2022/12/5ecce35506c123c4936b0303_dexai-logo-1.svg" alt="Desai logo"
            className="w-24 h-20 object-contain transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110" />
  
        )
      },
      {
        name: 'Beiersdorf',
        svg: (
          <img src="https://sumatosoft.com/wp-content/uploads/2022/12/5ecba50d2b50b63a7a1871ad_beiersdorf-logo-1.svg" alt="Beiersdorf logo"
            className="w-24 h-20 object-contain transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110" />
  
        )
      },
      {
        name: 'SMI',
        svg: (
          <img src="https://sumatosoft.com/wp-content/uploads/2024/10/SMI_Logo-1-2-2.svg" alt="SMI logo"
            className="w-24 h-20 object-contain transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110" />
  
  
        )
      },
      {
        name: 'ClimeCo',
        svg: (
          <img src="https://sumatosoft.com/wp-content/uploads/2025/01/ClimeCo.svg" alt="ClimeCo logo"
            className="w-24 h-20 object-contain transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110" />
  
        )
      },
      {
        name: 'Tartle',
        svg: (
          <img src="	https://sumatosoft.com/wp-content/uploads/2025/01/Tartle.svg" alt="Tartle logo"
            className="w-24 h-24 object-contain transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110" />
  
  
        )
      },
      {
        name: 'Nika Group',
        svg: (
          <img src="https://sumatosoft.com/wp-content/uploads/2025/01/TL-Nika.svg" alt="NikeGroup logo"
            className="w-24 h-20 object-contain transition-all duration-300 filter grayscale hover:grayscale-0 hover:scale-110" />
  
        )
      },
    ]
  
  
  
    return (
      <div className=' bg-white py-6 -mt-20'>
        <div className='mx-auto max-w-7xl px-4'>
          <div className='grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 items-center justify-center'>
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-2 transition-all duration-300 hover:bg-white rounded-lg"
              >
                <div className='relative group'>
                  {logo.svg}
                  {/* <div className="absolute -top-8 left-1/2 -translate-x-1/2 hidden group-hover:block 
                      bg-gray-800 text-white px-2 py-1 rounded text-xs whitespace-nowrap
                      before:absolute before:left-1/2 before:top-full before:-translate-x-1/2 before:border-4
                      before:border-transparent before:border-t-gray-800">
                  </div> */}
                </div>
              </div>
            ))}
          </div>
  
        </div>
      </div>
    )
  }
//----------------------------------------IOT & Big Data Section------------------------------------------------------------------
  const IotandBigdata = () => {
    return (
      <RevealOnScroll>
        {/* How does IoT contribute to Big Data?*/}
        <section id="a" className="py-16 px-4 max-w-6xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-2">
            How does {' '}
            <span className="text-blue-500 font-normal">  IoT </span>
            contribute to
            <span className="text-blue-500 font-normal">  Big Data?</span>
          </h1>
  
          <p className="text-lg mt-8 mb-16 max-w-4xl mx-auto text-gray-700">
            The Internet of Things (IoT) contributes to Big Data by constantly collecting vast amounts of information from various devices and sensors. This data, generated in real time, is then processed and analyzed to provide valuable insights, helping businesses make informed decisions and improve operations.
          </p>
  
          {/* Stats Section */}
          <div className="bg-[#f7faff] px-6 py-12 rounded-lg flex flex-col md:flex-row items-center justify-center gap-8 text-left max-w-5xl mx-auto">
            <h2 className="text-3xl font-semibold text-black min-w-max">Stats:</h2>
            <p className="text-lg italic text-gray-800 max-w-3xl">
              “Over 150 existing and potential IoT applications are projected to collectively contribute between <strong>$3.9 trillion</strong> and <strong>$11.1 trillion</strong> to the global economy annually by 2025.” <em>*McKinsey</em>
            </p>
          </div>
           {/* How is IoT connected to Big Dataa?*/}
           <div className="container mx-auto px-6">
              <h1 className="text-5xl font-bold mb-2">
                How is {' '}
                <span className="text-blue-500 font-normal">  IoT </span>
                connected to
                <span className="text-blue-500 font-normal">  Big Data?</span>
              </h1>
              <p className="text-lg mt-8 mb-16 max-w-4xl mx-auto text-gray-700">
              Think of IoT as collecting lots of data from things like sensors and devices (for example, temperature readings from a thermostat). This data is like puzzle pieces. Big Data is like the tool that helps us put these puzzle pieces together to see the whole picture. 
               </p>
               <h3 className=" text-2xl text-blue-500 font-bold mb-2">
                How is IoT connected to Big Data?{' '}
              </h3>
               <img
                      src="../bigdataanalyticsandiotdevelopment/iotconntobigdata.png" 
                      alt="Healthcare IoT"
                      className="rounded-lg   mx-auto"
                    />
            </div>

        </section>
      </RevealOnScroll>
    );
  };
  

    //----------------------------------------What benefits does your business get by using  IoT and Big Data together?------------------
    const IotandBigdatabenefits = () => {
      return (
        <RevealOnScroll>
        
         
<section id="b" className="bg-gray-50 py-16 px-4 mb-16">
  <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-5xl font-light font-mono mb-4">What benefits does your business get by using
                    <span className="text-blue-500 font-normal">  IoT and Big Data</span> together?
                  </h2>
                </div>

                <div className="text-center mb-16">
                <p className="text-lg text-gray-700 mb-16">
                Explained with 6 examples
                </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  {/*CARD 1*/}
                  <div className="bg-white p-8 rounded-lg flex items-start">
                  <div className="flex-1 pr-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Example 1: predictive maintenance</h3>
                    <p className="text-gray-600 mb-6 text-sm">
                    US companies can use IoT sensors to monitor the condition of machinery and equipment in real-time. Big Data analysis of this information allows businesses to predict when maintenance is needed, reducing downtime and maintenance costs.                    </p>
                  </div>
                  <img src="../bigdataanalyticsandiotdevelopment/image-1.png" alt="Remote Health Monitoring" className="w-28 h-auto object-contain" />
                </div>
                  {/*CARD 2*/}
                  <div className="bg-white p-8 rounded-lg flex items-start">
                  <div className="flex-1 pr-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Example 2: inventory optimization</h3>
                    <p className="text-gray-600 mb-6 text-sm">
                    IoT sensors can track inventory levels and product demand. Big Data analytics help companies optimize their inventory, ensuring that they have the right products in stock while minimizing excess stock or stockouts.                    </p>
                  </div>
                  <img src="../bigdataanalyticsandiotdevelopment/image-2.png"alt="Remote Health Monitoring" className="w-28 h-auto object-contain" />
                </div>
                  {/*CARD 3*/}
                  <div className="bg-white p-8 rounded-lg flex items-start">
                  <div className="flex-1 pr-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Example 3: energy efficiency</h3>
                    <p className="text-gray-600 mb-6 text-sm">
                    IoT systems can monitor energy usage in facilities and adjust settings for lighting, heating, and cooling. Big Data analysis allows companies to identify patterns and make data-driven decisions to reduce energy consumption, leading to cost savings and environmental benefits.                    </p>
                  </div>
                  <img src="../bigdataanalyticsandiotdevelopment/image-3.png" alt="Remote Health Monitoring" className="w-28 h-auto object-contain" />
                </div>
                  {/*CARD 4*/}
                  <div className="bg-white p-8 rounded-lg flex items-start">
                  <div className="flex-1 pr-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Example 4: supply chain optimization</h3>
                    <p className="text-gray-600 mb-6 text-sm">
                    IoT sensors can track the movement of goods throughout the supply chain. US companies can use Big Data to gain visibility into their supply chain operations, reduce inefficiencies, and make informed decisions to optimize the entire process.</p>
                    </div>
                  <img src="../bigdataanalyticsandiotdevelopment/image-4.png" alt="Remote Health Monitoring" className="w-28 h-auto object-contain" />
                </div>
                  {/*CARD 5*/}
                  <div className="bg-white p-8 rounded-lg flex items-start">
                  <div className="flex-1 pr-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Example 5: quality control</h3>
                    <p className="text-gray-600 mb-6 text-sm">
                    IoT devices can monitor product quality during manufacturing and in real-world use. Big Data analysis can help identify defects and patterns of product performance, enabling companies to improve product quality, reduce defects, and enhance customer satisfaction.                     </p>
                  </div>
                  <img src="../bigdataanalyticsandiotdevelopment/image-5.png" alt="Remote Health Monitoring" className="w-28 h-auto object-contain" />
                </div>
                  {/*CARD 6*/}
                  <div className="bg-white p-8 rounded-lg flex items-start">
                  <div className="flex-1 pr-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Example 6: enhanced customer insights</h3>
                    <p className="text-gray-600 mb-6 text-sm">
                    IoT devices can collect data on customer behavior and preferences. By analyzing this data, businesses can tailor their products and services to meet customer needs more effectively, leading to increased customer satisfaction and loyalty.                    </p>
                  </div>
                  <img src="../bigdataanalyticsandiotdevelopment/image-6.png" alt="Remote Health Monitoring" className="w-28 h-auto object-contain" />
                </div>


                </div>
    </div>
  </section>
        </RevealOnScroll>
      );
    };
 
    //----------------------------------------SumatoSoft Profile Section------------------------------------------------------------------
    const SumatoSoftProfile = () => {
      return (
        <RevealOnScroll>
          <section id= "c" className="bg-gradient-to-r from-blue-900 via-blue-800 to-purple-900 py-16 px-6">
                  <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    <div className="text-white mb-8 md:mb-0 max-w-2xl">
                      <h2 className="text-3xl font-semibold mb-4">
                      We at SumatoSoft develop custom Big Data analytics and IoT software for any business challenges.
                      </h2>
                      <p className="text-white-300">Get proof of our successfully completed IoT projects in the profile.</p>
                    </div>
                    <button className="flex items-center bg-[#FF4155] text-white px-6 py-3 border border-[#FF4155] hover:bg-transparent hover:text-[#FF4155] transition">
                      <FaDownload className="mr-2" />
                      Download
                    </button>

                  </div>
                </section>
        </RevealOnScroll>
      );
    };

//----------------------------------------IoT, Big Data, and Cloud Computing Section------------------------------------------------------------------
const IotBigDataCloud = () => {
  return (
    <RevealOnScroll>
     <section id="d" className="py-20  text-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-light text-center mb-16">
          What is the relationship between <span className="text-blue-500 font-medium">IoT, Big Data, and Cloud Computing</span> ?
          </h2>
          <p className="text-lg text-center text-gray-700 mb-16">
          Learn how IoT, Big Data, and cloud computing work together
                </p>
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 text-center">
            
            {/* Feature 1 */}
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/IoT-as-the-Data-Source.svg" alt="" className="mx-auto h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">IoT as the data source</h3>
              <p className="text-sm text-gray-600">
              IoT devices generate a vast wellspring of data, collecting information from countless sources such as sensors, devices, and applications. This data is the lifeblood of the digital age, providing real-time insights into operations, user behavior, and more. </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/Big-Data-as-the-Analytical-Engine.svg" alt="" className="mx-auto h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Big data as the analytical engine</h3>
              <p className="text-sm text-gray-600">
              Big data serves as the analytical platform, processing and deciphering the deluge of data from IoT. Its powerful algorithms and data processing capabilities help uncover valuable insights, patterns, and trends. This transformative process turns raw data into actionable knowledge, offering businesses the competitive edge.  </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/Cloud-Computing-as-the-Storage-Hub.svg" alt="" className="mx-auto h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Cloud computing as the storage hub</h3>
              <p className="text-sm text-gray-600">
              Cloud Computing acts as the bedrock where IoT-generated data and big data analytics coexist. It offers scalable, secure storage and the capability for rapid data access, facilitating real-time decision-making. The cloud provides a robust infrastructure for businesses to store, manage, and retrieve their valuable data assets. </p>
            </div>
           
          </div>
        </div>
      </section>
       {/* Stats Section */}
       <div className="bg-[#f7faff] px-6 py-12 rounded-lg flex flex-col md:flex-row items-center justify-center gap-8 text-left max-w-5xl mx-auto">
            <h2 className="text-3xl font-semibold text-black min-w-max">Stats:</h2>
            <p className="text-lg italic text-gray-800 max-w-3xl">
              
“The latest IoT Analytics “State of IoT—Spring 2023” report shows that the number of global IoT connections grew by 18% in 2022 to 14.3 billion active IoT endpoints. In 2023, IoT Analytics expects the global number of connected IoT devices to grow another 16%, to 16.7 billion active endpoints.” *IoT Analytics
            </p>
          </div>
    </RevealOnScroll>
  );
};
//----------------------------------------Why our custom IoT solutions Section------------------------------------------------------------------
const WhyOurCustomIotSolutions = () => {
  return (
    <RevealOnScroll>
      <section id="e" className="py-20  text-gray-900">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-light text-center mb-16">
          What advantages can you get from
           <span className="text-blue-500 font-medium"> IoT and Big Data</span> 
          </h2>
          <p className="text-lg text-center text-gray-700 mb-16">
          Explore the pros of SumatoSoft custom IoT solutions.
                </p>
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 text-left">
            
            {/* Feature 1 */}
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/Get-Enhanced-Decision-Making.svg" alt="" className=" h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get enhanced decision-making</h3>
              <p className="text-sm text-gray-600">
              Access to real-time data enables informed, data-driven decisions. </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/Get-Improved-Efficiency.svg" alt="" className="h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get improved efficiency</h3>
              <p className="text-sm text-gray-600">
              Optimize processes, reduce downtime, and enhance resource allocation. </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/cost-savings.svg" alt="" className="h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get cost savings</h3>
              <p className="text-sm text-gray-600">
              Identify areas for cost reduction and resource optimization. </p>
            </div>
              
              {/* Feature 4 */} 
              <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/Predictive-Maintenance.svg" alt="" className="h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get predictive maintenance</h3>
              <p className="text-sm text-gray-600">
              Prevent equipment breakdowns and reduce maintenance costs.</p>
            </div>

            {/* Feature 5 */} 
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/Environmental-Sustainability.svg" alt="" className="h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get environmental sustainability</h3>
              <p className="text-sm text-gray-600">
              Monitor and reduce energy consumption and waste. </p>
            </div>

            {/* Feature 6 */} 
            <div>
              <div className="mb-4">
                <img src="../bigdataanalyticsandiotdevelopment/Get-New-Revenue-Streams.svg" alt="" className="h-12" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Get new revenue streams</h3>
              <p className="text-sm text-gray-600">
              Monetize data and create new business opportunities. </p>
            </div>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
//----------------------------------------Why SumatoSoft Section------------------------------------------------------------------

const WhyFoxSultions = () => {
  return (
    <RevealOnScroll>
      <section id= "f" className="py-16 px-4 bg-white">
  <div className="max-w-7xl mx-auto text-center">
    {/* Heading */}
    <h2 className="text-4xl md:text-5xl mb-12">
    Why do people choose <span className="text-blue-500">fox Solutions</span>
    </h2>

    {/* Facts Grid */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Fact Item */}
      <div className="border p-8 rounded-lg">
        <p className="text-4xl md:text-5xl text-blue-500 mb-2">98%</p>
        <p className="text-lg">User satisfaction rate</p>
      </div>

      <div className="border p-8 rounded-lg">
        <p className="text-4xl md:text-5xl text-blue-500 mb-2">200+</p>
        <p className="text-lg">Successful projects</p>
      </div>

      <div className="border p-8 rounded-lg">
        <p className="text-4xl md:text-5xl text-blue-500 mb-2">25+</p>
        <p className="text-lg">Countries</p>
      </div>

      <div className="border p-8 rounded-lg">
        <p className="text-4xl md:text-5xl text-blue-500 mb-2">70%</p>
        <p className="text-lg">Senior engineers</p>
      </div>

      <div className="border p-8 rounded-lg">
        <p className="text-4xl md:text-5xl text-blue-500 mb-2">3+</p>
        <p className="text-lg">Years of Clients’ engagement</p>
      </div>

      <div className="border p-8 rounded-lg">
        <p className="text-4xl md:text-5xl text-blue-500 mb-2">10+</p>
        <p className="text-lg">Years on the market</p>
      </div>
    </div>
  </div>
</section>
    </RevealOnScroll>
  );
};
              
//----------------------------------------Case Studies Section------------------------------------------------------------------

const Casestudies = () => {
  const recentWorks = [
      {
          title: "IoT apps for controlling an air conditioning system",
          description:
              "2 native IoT apps to create the perfect environmental conditions in your home",
          image: "../bigdataanalyticsandiotdevelopment/ac-system.jpg",
          bgColor: "bg-[#a4152a]",
      },
      {
          title: "Real-time blood glucose monitoring app for a healthcare technology firm",
          description: "A mobile application that provides real-time blood glucose data through graphical representation, alerts for timely insulin administration, and seamless user onboarding, elevating the Client’s sensor product for a more significant market impact.",
          image: "../bigdataanalyticsandiotdevelopment/bld-glcs.jpg",
          bgColor: "bg-[#061138]",
      },

      {
          title: " IoT application with sensors for industrial fridge monitoring",
          description:
              "An IoT solution for HoReCa venues with the option to monitor the work of industrial (commercial) refrigerators online, get instant alerts on urgent issues and manage historical data.",
          image: "../bigdataanalyticsandiotdevelopment/fridge-sensors.jpg",
          bgColor: "bg-[#652D90]",
      },
  ];

  return (
      <section id="g" className="p-8 mb-12">
          <h1 className="text-4xl md:text-5xl mb-8 text-center font-medium">
              Check<span className="text-blue-600 font-semibold">IoT projects </span>we successfully launched
          </h1>

          <div className="space-y-6 ">
              {recentWorks.map((work, index) => (
                  <RevealOnScroll key={index} delay={index * 0.2}>
                      <div
                          className={` overflow-hidden shadow-lg hover:bg-gradient-to-r from-[#652D90] from-[0%] via-[#a4152a] via-[49%] via-pink-500 via-[51%] to-blue-900 to-[100%] grid md:grid-cols-2  ${work.bgColor} text-white`}
                      >
                     <div className="flex items-end h-full">
                      <img
                        src={work.image}
                        alt={work.title}
                        loading="lazy"
                        className="w-full max-h-64 object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                          <div className="p-6 h-full flex flex-col justify-center">
                              <h3 className="text-3xl font-light mb-3">{work.title}</h3>
                              <p className="mb-4">{work.description}</p>
                          </div>
                      </div>
                  </RevealOnScroll>
              ))}
          </div>
      </section>
  );
};
//----------------------------------------Awards & Recognitions Section------------------------------------------------------------------
const AwardsAndRecognitions = () => {
  return (
    <RevealOnScroll>
      <section id= "h" >
      <CertificationsSection />
      </section>
    </RevealOnScroll>
  );
};

//----------------------------------------Technologies Section------------------------------------------------------------------
const Technologies = () => {
  return (
    <RevealOnScroll>
      <section id= "i" className="py-16 px-4 bg-white">
      <img
              src="../bigdataanalyticsandiotdevelopment/technologiess.png"
              alt="Technologies we work with "
              className="w-full h-auto rounded-lg shadow-md"
              loading="lazy" />
      </section>
    </RevealOnScroll>
  );
};
//----------------------------------------Testimonials Section------------------------------------------------------------------
const Testimonials = () => {
  return (
    <RevealOnScroll>
      <section id= "j" className="py-12 bg-gray-50">
      <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Our <span className="text-blue-500">Clients</span> talk about us
          </h2>
      </div>
      <div className="container mx-auto px-4">

                <ReviewCarousel />
      </div>
      </section>
    </RevealOnScroll>
  );
};

//----------------------------------------Get in touch Section------------------------------------------------------------------
const GetInTouch = () => {
  return (
    <RevealOnScroll>
      <section id="k" className="py-16 px-4 bg-[#f6f8fc]">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Side - Form */}
          <div>
            <h2 className="text-4xl font-light mb-10">Your IoT project starts here.</h2>

            {/* Info Icons */}
            <div className="flex flex-col md:flex-row gap-6 mb-10">
              <div className="flex items-start gap-2">
                <img src="../bigdataanalyticsandiotdevelopment/nda.svg" alt="NDA Icon" className="h-6 mt-1" />
                <p className="text-sm">We’re ready to sign NDA</p>
              </div>
              <div className="flex items-start gap-2">
                <img src="../bigdataanalyticsandiotdevelopment/rfp.svg" alt="RFP Icon" className="h-6 mt-1" />
                <p className="text-sm">RFP analysis is absolutely free</p>
              </div>
              <div className="flex items-start gap-2">
                <img src="../bigdataanalyticsandiotdevelopment/24hrs.svg" alt="24 Hours Icon" className="h-6 mt-1" />
                <p className="text-sm">We will respond to you within 24 hours</p>
              </div>
            </div>

            {/* Form */}
            <form className="space-y-6">
              <div>
                <label className="block mb-1 text-sm font-medium">My Name*</label>
                <input
                  type="text"
                  required
                  placeholder="John Smith"
                  className="w-full border-b border-gray-300 bg-transparent outline-none py-2"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium">Email Address*</label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  className="w-full border-b border-gray-300 bg-transparent outline-none py-2"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm font-medium">Message*</label>
                <textarea
                  required
                  placeholder="Tell us about your projects"
                  className="w-full border-b border-gray-300 bg-transparent outline-none py-2"
                />
              </div>

              {/* Checkbox and Submit Button Row */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" required className="accent-red-500" />
                  <label className="text-sm">
                    Agree with <span className="text-red-500 cursor-pointer">Privacy policy</span>
                  </label>
                </div>
                <button
                  type="submit"
                  className="bg-[#FF4155] hover:bg-red-600 text-white font-semibold px-8 py-3"
                >
                  Get in Touch
                </button>
              </div>
            </form>

            {/* Manager Info */}
            <div className="mt-10 border-t pt-6">
              <div className="flex items-center gap-3">
                <img src="../bigdataanalyticsandiotdevelopment/dummyperson.webp" alt="Manager" className="w-12 h-12 rounded-full" />
                <div>
                  <p className="font-medium">Elizabeth Khrushchynskaya</p>
                  <p className="text-sm text-gray-500">Account Manager</p>
                </div>
              </div>
              {/* Book Button below */}
              <button className="mt-6 border border-red-500 text-red-500 px-4 py-2 text-sm flex items-center gap-2">
                <span className="material-icons"></span> Book a consultation
              </button>
            </div>
          </div>

          {/* Right Side - Image & Address */}
          <div className="flex flex-col items-center">
            <img src="../bigdataanalyticsandiotdevelopment/buildings.png" alt="Office Building" className="w-full mb-6" />
            
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
};

//----------------------------------------FAQ Section------------------------------------------------------------------

const FAQSections = () => {
  const IotBigDataAnalyticsFaqs = [
    {
      question: "How can SumatoSoft assist in developing IoT projects?",
      answer: (
      
          <p>We offer end-to-end IoT Software Project development, including device integration, data analytics, and application development, tailored to your specific needs.</p>
            
      )
    },
    {
      question: "What’s the benefit of partnering with SumatoSoft for Big Data solutions?",
      answer: (
      
          <p>We can help you leverage Big Data to derive valuable insights from your data, enabling better decision-making and business growth.</p>
        
      )
    },
    {
      question: "What’s the process of custom IoT and Big Data solution development at SumatoSoft?",
      answer: (
        
          <p>We start with a detailed consultation, followed by solution design, development, testing, and ongoing support.</p>
         
      )
    },
    {
      question: "Can you assist in integrating IoT and Big Data with our existing systems and software?",
      answer: (
        
          <p>Yes, we specialize in seamless integration to ensure compatibility with your current infrastructure.</p>
         
      )
    },
    {
      question: "How can SumatoSoft help us derive valuable insights from our Big Data?",
      answer: (
        
          <p>We use advanced analytics to process and analyze your data, revealing patterns and trends to drive informed decisions.</p>
        
      )
    },
    {
      question: "What industries have you served with IoT and Big Data solutions?",
      answer: (
      
          <p>We have experience in various sectors, including healthcare, manufacturing, agriculture, logistics, and more.</p>
        
      )
    },
    {
      question: "What kind of post-launch support do you provide for Internet of Things and Big Data projects?",
      answer: (
        
          <p>We offer ongoing support, maintenance, and updates to ensure the continued success and performance of your projects.</p>
        
      )
    },
    {
      question: "How can we get started with SumatoSoft for our IoT and Big Data project?",
      answer: (
        
          <p>Simply reach out to us through our contact form, and we’ll initiate a consultation to discuss your project’s specifics and needs.</p>
        
      )
    }
  ];

  return (
    <section id="l" className="px-4 mb-16">
      <FAQ faqs={IotBigDataAnalyticsFaqs} />
    </section>
  )
};



// ----------------------------------------------------------------Main Component----------------------------------------------------
const IotBigDataAnalyticsPage = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState(null);

    const contentsMenu = [
        { title: 'IoT & Big Data', id: 'a' },
        { title: 'IoT & Big Data Benefits', id: 'b' },
        { title: 'SumatoSoft Profile', id: 'c' },
        { title: 'IoT, Big Data, and Cloud Computing', id: 'd' },
        { title: 'Why our custom IoT solutions', id: 'e' },
        { title: 'Why SumatoSoft', id: 'f' },
        { title: 'Case studies', id: 'g' },
        { title: 'Awards & Recognitions', id: 'h' },
        { title: 'Technologies', id: 'i' },
        { title: 'Testimonials', id: 'j' },
        { title: 'Get in touch', id: 'k' },
        { title: 'FAQ', id: 'l' }
    ];
    // Track active section for mobile menu highlighting
    useEffect(() => {
      const handleScroll = () => {
          const scrollPosition = window.scrollY + 100;

          for (const section of contentsMenu) {
              const element = document.getElementById(section.id);
              if (element) {
                  const offsetTop = element.offsetTop;
                  const offsetHeight = element.offsetHeight;

                  if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                      setActiveSection(section.id);
                      break;
                  }
              }
          }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
  });

  const scrollToSection = useCallback((id) => {
      const element = document.getElementById(id);
      if (element) {
          // Calculate offset considering mobile header height
          const offset = window.innerWidth < 1024 ? 80 : 100;
          const bodyRect = document.body.getBoundingClientRect().top;
          const elementRect = element.getBoundingClientRect().top;
          const elementPosition = elementRect - bodyRect;
          const offsetPosition = elementPosition - offset;

          window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
          });

          setActiveSection(id);
          setIsMobileMenuOpen(false);
      }
  }, []);
  return (
    <div className="min-h-screen flex flex-col bg-white">
    <Navbar />

    {/* Mobile Menu Toggle Button */}
    <button
        className="lg:hidden fixed bottom-6 right-6 z-50 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle mobile menu"
    >
        {isMobileMenuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
        )}
    </button>

    {/* Mobile Contents Menu */}
    {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white/95 backdrop-blur-sm p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-gray-800">Contents</h3>
                <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-gray-500 hover:text-gray-700 p-2"
                    aria-label="Close menu"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <ul className="space-y-3">
                {contentsMenu.map((item, index) => (
                    <li
                        key={index}
                        className={`text-lg p-3 rounded-lg transition-colors cursor-pointer ${activeSection === item.id
                            ? 'bg-blue-100 text-blue-600 font-medium'
                            : 'text-gray-700 hover:bg-gray-100'
                            }`}
                        onClick={() => scrollToSection(item.id)}
                    >
                        {item.title}
                    </li>
                ))}
            </ul>

            {/* Close button at bottom for easier access */}
            <div className="mt-8 pt-4 border-t border-gray-200">
                <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                >
                    Close Menu
                </button>
            </div>
        </div>
    )}

    <HeroSection />
    <Logos />
    {/* Start the flex container for main content and TOC */}
    <div className="container mx-auto flex flex-col lg:flex-row ">
        {/* Main content column - takes 3/4 width on desktop */}
        <div className="w-full lg:w-[200%] px-2">
            
        <IotandBigdata />
        <IotandBigdatabenefits />
        <SumatoSoftProfile />
        <IotBigDataCloud />
        <WhyOurCustomIotSolutions />
        <WhyFoxSultions />
        <Casestudies />
       <AwardsAndRecognitions />
        <Technologies />
        <Testimonials />
        <GetInTouch />
        <FAQSections />
        
        </div>

        {/* Table of Contents - improved sticky behavior */}
        <div className="hidden lg:block lg:w-[23%]">
            <div className="sticky top-24 ml-2 pr-1 max-h-[calc(100vh-100px)] overflow-y-auto pt-2">
                <TableOfContents
                    sections={contentsMenu}
                />
            </div>
        </div>
    </div>
    <Footer />
</div>
  );
};

export default IotBigDataAnalyticsPage;