
import neeraj from '../../assets/cirtificate/cirfiticate.jpg'

const CERTIFICATE = () => {
     
  return (
    <section
      id="education"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">CERTIFICATE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          sleek, responsive React component displays hackathon participation certificates with polished animations and styling, enhancing the UI's professionalism and visual appeal.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Left Side Card and Text */}
        <div className="bg-gray-900 backdrop-blur-md border-2 border-purple-500 rounded-2xl p-8 max-w-md hover:shadow-lg hover:scale-105 transition transform duration-300">
          <h3 className="text-2xl font-bold text-white mb-4">About This Certificate</h3>
          <p className="text-gray-300 text-base leading-relaxed">
            Certificate Showcase Component
Developed a dynamic React + Tailwind CSS component to elegantly display hackathon certificates—such as the one awarded for participation in the AKTU AI Tech Conference 2025
 (powered by HCL GUVI)—within a web application. This component features a sleek, responsive layout with customizable borders, shadows, and hover animations to enhance user interaction. It supports full-width rendering on desktops and scales seamlessly on mobile, 
integrating with the project’s overall design language and demonstrating polished UI craftsmanship.
          </p>
        </div>

        {/* Right Side Image with Animation */}
        <div className="overflow-hidden rounded-xl border-4 border-transparent hover:border-purple-400 transition-colors duration-300">
          <img
            src={neeraj}
            alt="certificate"
            className="rounded-xl transform transition-transform duration-300 hover:scale-105"
          />
        </div>
      </div> 
  
    </section>
  );
};

export default CERTIFICATE;
