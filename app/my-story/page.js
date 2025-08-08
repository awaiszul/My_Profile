'use client';

import ContactSection from '../components/ConatctSection';
import Navbar from '../components/Navbar';
import WhatsAppIcon from '../components/Whatsapp';
import { useTheme } from '../ThemeContext';

export default function MyStory() {
  const { darkMode } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-500 flex flex-col ${
        darkMode ? 'bg-gray-900 text-gray-200' : 'bg-white text-gray-900'
      } font-mono`}
      style={{ fontSize: '1.125rem', lineHeight: '1.75rem' }}
    >
      <Navbar />

      <main className="flex-grow max-w-4xl mx-auto px-6 py-16 sm:px-12 lg:px-16">
        {/* Title */}
        <div className="text-center my-8">
          <h2
            className={`text-3xl md:text-5xl inline-block font-bold mb-1 ${
              darkMode ? 'text-white' : 'text-gray-800'
            }`}
          >
            My Story
          </h2>
          {/* Half underline */}
          <div
            className={`mx-auto h-1 rounded-full ${
              darkMode ? 'bg-orange-400' : 'bg-orange-600'
            }`}
            style={{ width: '50px' }}
          ></div>

          {/* Paragraph below */}
          <p
            className={`max-w-xl mx-auto mt-6 text-lg leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}
          >
            This is where I will share my journey into the tech field, how I started, what I learned, and where I am headed.
          </p>
        </div>

        {/* Story paragraphs */}
        <section
          className="space-y-8 border border-gray-300 dark:border-gray-700 rounded-lg p-8 bg-gray-50 dark:bg-gray-800 shadow-md"
        >
          {[
            {
              prefix: '>',
              text: (
                <>
                  Hello, my name is{' '}
                  <strong className="text-orange-400">Muhammad Awais</strong>.  
                  My journey into the tech field began after I completed my matriculation. I enrolled at Punjab College for Intermediate in Computer Science, where my passion for technology first took root.
                </>
              ),
            },
            {
              prefix: '>',
              text: (
                <>
                  I started by learning{' '}
                  <code className="text-green-400 bg-gray-200 dark:bg-gray-700 px-1 rounded">C programming</code>, which laid a solid foundation for my programming concepts and logic.  
                  This early experience helped me build confidence to explore more complex technologies.
                </>
              ),
            },
            {
              prefix: '>',
              text: (
                <>
                  Over time, I faced many challenges, but I stayed determined.  
                  I enrolled in several online courses to improve my skills and began working on real-world projects to gain practical experience.
                </>
              ),
            },
            {
              prefix: '>',
              text: (
                <>
                  Step by step, I expanded my knowledge and skills.  
                  I have now accumulated more than 2.5 years of experience in front-end development and completed over 25 projects.
                </>
              ),
            },
            {
              prefix: '>',
              text: (
                <>
                  Alhamdulillah, I am now confident in building full-featured front-end applications.  
                  I can accurately convert any Figma design into clean, pixel-perfect code using modern tools and frameworks.
                </>
              ),
            },
            {
              prefix: '>',
              text: (
                <>
                  My journey has been one of continuous learning, growing my skills in React.js, Next.js, Tailwind CSS, and more.  
                  Each project I have built has sharpened my problem-solving abilities and deepened my understanding of frontend development.
                </>
              ),
            },
            {
              prefix: '>',
              text: (
                <>
                  I am passionate about delivering user-friendly digital experiences and am always eager to embrace new challenges and technologies.  
                  My goal is to keep improving and contributing to meaningful projects in the tech industry.
                </>
              ),
            },
          ].map(({ prefix, text }, i) => (
            <p
              key={i}
              className="flex space-x-2 text-lg leading-relaxed text-gray-900 dark:text-gray-200"
              style={{ wordBreak: 'break-word' }}
            >
              <span className="text-orange-500 select-none font-bold">{prefix}</span>
              <span>{text}</span>
            </p>
          ))}
        </section>
      </main>

      <ContactSection />
      <WhatsAppIcon/>
    </div>
  );
}
