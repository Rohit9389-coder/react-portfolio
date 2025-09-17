 import React from "react";
import { education } from "../../constants";

const Education = () => (
  <section
    id="education"
    className="py-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
  >
    {/* Section Header */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
      <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
      <p className="text-gray-400 mt-4 text-lg font-semibold">
        Academic milestones displayed in a vertical timeline layout.
      </p>
    </div>

    {/* Timeline Container */}
    <div className="relative space-y-16 before:absolute before:inset-0 before:mx-auto before:w-[2px] before:bg-white before:h-full before:shadow-lg">
      {education.map((edu, idx) => (
        <div
          key={edu.id}
          className="relative flex flex-col sm:flex-row items-center"
        >
          {/* Center Marker */}
          <div className="absolute left-1/2 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-16 h-16 rounded-full flex items-center justify-center z-10 shadow-xl">
            <img
              src={edu.img}
              alt={edu.school}
              className="w-full h-full object-cover rounded-full"
            />
          </div>

          {/* Card: Right for idx=0 and idx=2; Left for idx=1 */}
          <div
            className={`w-full sm:w-1/2 p-6 rounded-2xl bg-gray-900 backdrop-blur-md border border-white shadow-2xl hover:scale-105 transition-transform duration-300 ${
              idx % 2 === 0
                ? "sm:ml-auto sm:text-left"   // Right-aligned
                : "sm:mr-auto sm:text-right" // Left-aligned
            }`}
          >
            <div className="flex items-center space-x-4 sm:space-x-6">
              <div className="w-20 h-20 bg-white rounded-md overflow-hidden shadow-md">
                <img
                  src={edu.img}
                  alt={edu.school}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {edu.degree}
                </h3>
                <h4 className="text-md text-gray-300">{edu.school}</h4>
                <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
              </div>
            </div>
            <p className="mt-4 text-gray-400 font-semibold">
              Grade: {edu.grade}
            </p>
            <p className="mt-4 text-gray-400">{edu.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Education;
