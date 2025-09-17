 import React from "react";
import { experiences } from "../../constants";

const Experience = () => (
  <section id="experience" className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
      <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
      <p className="text-gray-400 mt-4 text-lg font-semibold">
        A collection of my work experience and the roles I have taken in various organizations
      </p>
    </div>

    <div className="relative">

      <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-white h-full shadow-lg"></div>

      <div className="space-y-16 relative">
        {experiences.map((exp, idx) => (
          <div key={exp.id} className="relative flex flex-col sm:flex-row items-center">

            <div className={`w-full sm:w-1/2 p-4 sm:p-8 rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]
              ${idx % 2 === 0 ? "sm:ml-auto" : "sm:mr-auto"} hover:scale-105 transition-transform duration-300`}>
              
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white rounded-md overflow-hidden shadow-lg">
                  <img src={exp.img} alt={exp.company} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">{exp.role}</h3>
                  <h4 className="text-md sm:text-sm text-gray-300">{exp.company}</h4>
                  <p className="text-sm text-gray-500 mt-2">{exp.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400">{exp.desc}</p>
              <div className="mt-4">
                <h5 className="font-medium text-white">Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {exp.skills.map((skill, i) => (
                    <li key={i} className="bg-[#8245ec] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400 shadow-sm">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Timeline Icon with shadow */}
            <div className="absolute left-1/2 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10 shadow-xl">
              <img src={exp.img} alt={exp.company} className="w-full h-full object-cover rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
