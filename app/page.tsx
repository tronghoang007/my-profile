export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md dark:bg-gray-900/80 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-gray-800 dark:text-white">
              Hoang Dinh Trong
            </div>
            <div className="hidden md:flex space-x-8">
              <a
                href="#about"
                className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                About
              </a>
              <a
                href="#experience"
                className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                Experience
              </a>
              <a
                href="#skills"
                className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                Skills
              </a>
              <a
                href="#contact"
                className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors"
              >
                Contact
              </a>
            </div>
            <button className="md:hidden text-gray-600 dark:text-gray-300">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 dark:text-white mb-6">
                Senior ReactJS
                <span className="text-blue-600 dark:text-blue-400">
                  {" "}
                  & Mobile Developer
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                With 9 years of experience building web and mobile apps, I
                specialize in ReactJS, React Native, Flutter, JavaScript, and
                modern frontend technologies. Experienced as a Project Manager
                and team lead.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors text-center"
                >
                  Contact me
                </a>
                <a
                  href="#experience"
                  className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 px-8 py-3 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-center"
                >
                  View experience
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl">
                <img
                  src="/avatar.jpg"
                  alt="Hoang Dinh Trong"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
            About
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                About me
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                I am Hoang Dinh Trong, a Senior ReactJS Developer with 9 years
                of experience in web and mobile application development. I am
                passionate about technology and always keep up with the latest
                trends in frontend development.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Having worked on large projects such as Poems Mobile 3 (Phase
                0/1/2/3) – a stock and forex market tracking app, CQ Station – a
                social network for trader training, Medlink – an e-commerce
                platform for pharmacies, Toyota Vietnam Mobile App – booking
                warranty and service, Ecomedic – appointment booking and health
                record management, Langoo – an English learning app, ZEN-SPA –
                SPA scheduling management, and Web3 projects like Ewallet and
                PixFi, I have extensive knowledge of ReactJS, Flutter,
                JavaScript, HTML/CSS, and the modern frontend ecosystem.
                Experienced as a Project Manager and team lead in complex
                projects.
              </p>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg card-hover">
              <h4 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Personal info
              </h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-300 w-24">
                    Age:
                  </span>
                  <span className="text-gray-800 dark:text-white">33</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-300 w-24">
                    Gender:
                  </span>
                  <span className="text-gray-800 dark:text-white">Male</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-300 w-24">
                    Birthday:
                  </span>
                  <span className="text-gray-800 dark:text-white">
                    07/07/1992
                  </span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-300 w-24">
                    Experience:
                  </span>
                  <span className="text-gray-800 dark:text-white">9 years</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-300 w-24">
                    Languages:
                  </span>
                  <span className="text-gray-800 dark:text-white">
                    English (Normal)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
            Work experience
          </h2>
          <div className="space-y-8">
            {/* EMR (present) */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    EMR (Electronic Medical Record)
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: Start-Up
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    07/2025 - present
                  </p>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 10
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Electronic medical record system for hospitals/clinics:
                  patient records, prescriptions, lab orders, appointments,
                  e-signature, and reporting. Compliant with HL7 FHIR R4 for
                  healthcare data interoperability.
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Develop EMR features, optimize performance, fix bugs</li>
                  <li>Frontend developer</li>
                  <li>Project management</li>
                  <li>Front-end Technical Leader</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-3 py-1 rounded-full text-sm">
                    Next.js
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* GCDee */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    GCDee
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: VMO
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    08/2024 - 06/2025
                  </p>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 10
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Engineering platform for searching, designing, and sourcing
                  cable and connector components. Provides cross-reference,
                  collaborative design, and auto-generated BOM.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://gcdee.com/en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://gcdee.com/en
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis, coding, and bug fixing</li>
                  <li>Front-end Technical Leader</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">
                    Canvas
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* PixFi */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    PixFi
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: VMO
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    04/2024 - 07/2024
                  </p>
                </div>
                <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 10
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Blockchain/Web3.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://www.pixfi.io/#nfts"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://www.pixfi.io/#nfts
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis, coding, and bug fixing</li>
                  <li>Front-end Technical Leader</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">
                    Web3
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Medlink */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Medlink
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2023 - 04/2024
                  </p>
                </div>
                <span className="bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 30
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  E-commerce platform for pharmacies.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://chothuoctot.vn/home"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://chothuoctot.vn/home
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis and design</li>
                  <li>Build layout and convert designs to code</li>
                  <li>Task management and assignment</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-violet-100 dark:bg-violet-900 text-violet-800 dark:text-violet-200 px-3 py-1 rounded-full text-sm">
                    React Native
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Poems Mobile 3 Phase 3 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Poems Mobile 3 Phase 3
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2022 - 12/2022
                  </p>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 30
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Stock and forex market tracking application.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis and design</li>
                  <li>Build layout and convert designs to code</li>
                  <li>Manage and assign tasks</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                    HTML/CSS
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">
                    Android-kotlin
                  </span>
                  <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    iOS-SwiftUI
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Poems Mobile 3 Phase 2 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Poems Mobile 3 Phase 2
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2022 - 12/2022
                  </p>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 30
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Stock and forex market tracking application.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis and design</li>
                  <li>Build layout and convert designs to code</li>
                  <li>Manage and assign tasks</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                    HTML/CSS
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">
                    Android-kotlin
                  </span>
                  <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    iOS-SwiftUI
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Ewallet */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Ewallet
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2022 - 05/2022
                  </p>
                </div>
                <span className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 60
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  A crypto wallet to access blockchain and Web3 applications.
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis and design</li>
                  <li>Build layout and convert designs to code</li>
                  <li>Manage and assign tasks</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200 px-3 py-1 rounded-full text-sm">
                    Flutter
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Poems Mobile 3 Phase 1 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Poems Mobile 3 Phase 1
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2021 - 12/2021
                  </p>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 60
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Stock and forex market tracking application.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis and design</li>
                  <li>Build layout and convert designs to code</li>
                  <li>Manage and assign tasks</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                    HTML/CSS
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">
                    Android-kotlin
                  </span>
                  <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    iOS-SwiftUI
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Poems Mobile 3 Phase 0 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Poems Mobile 3 Phase 0
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    05/2020 - 12/2020
                  </p>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 40
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Stock and forex tracking application (mobile & web).
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://play.google.com/store/apps/details?id=sg.com.poems.mobile3&hl=vi
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis and design</li>
                  <li>Build layout and convert designs to code</li>
                  <li>Develop UI with ReactJS</li>
                  <li>Manage and assign tasks</li>
                  <li>Publish apps to Google/Apple Store</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm">
                    HTML/CSS
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-3 py-1 rounded-full text-sm">
                    Android-kotlin
                  </span>
                  <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm">
                    iOS-SwiftUI
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* CQ Station Phase 1 */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    CQ Station Phase 1
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2020 - 05/2020
                  </p>
                </div>
                <span className="bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 10
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  A social network for trader training.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mt-2">
                  Link:{" "}
                  <a
                    href="https://cqstation-web.cyberquote.com/auth/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    https://cqstation-web.cyberquote.com/auth/login
                  </a>
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement analysis and design</li>
                  <li>Build layout and convert designs to code</li>
                  <li>Manage and assign tasks</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200 px-3 py-1 rounded-full text-sm">
                    Flutter
                  </span>
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    NodeJS
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Toyota Vietnam Mobile App */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Toyota Vietnam Mobile App
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2019 - 12/2019
                  </p>
                </div>
                <span className="bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 10
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Book car warranty and choose service locations.
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement research and mockups</li>
                  <li>Layout building and database research</li>
                  <li>Convert designs to HTML/CSS</li>
                  <li>Application design, team management and assignment</li>
                  <li>Publish apps to store</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-violet-100 dark:bg-violet-900 text-violet-800 dark:text-violet-200 px-3 py-1 rounded-full text-sm">
                    React Native
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Ecomedic */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Ecomedic
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    01/2019 - 12/2019
                  </p>
                </div>
                <span className="bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 20
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Application for doctors and patients: appointment booking,
                  record management, medication reminders.
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Requirement research and mockups</li>
                  <li>Build layout and database research</li>
                  <li>Convert designs to HTML/CSS</li>
                  <li>Application design, task management and assignment</li>
                  <li>Publish apps to store</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-violet-100 dark:bg-violet-900 text-violet-800 dark:text-violet-200 px-3 py-1 rounded-full text-sm">
                    React Native
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* Langoo */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    Langoo
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    2018 - 2019
                  </p>
                </div>
                <span className="bg-lime-100 dark:bg-lime-900 text-lime-800 dark:text-lime-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 10
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  English learning application for Japanese users.
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Build layout and convert designs to HTML/CSS</li>
                  <li>Contribute to application design</li>
                  <li>Integrate In-App Purchase</li>
                  <li>Publish apps to store</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-violet-100 dark:bg-violet-900 text-violet-800 dark:text-violet-200 px-3 py-1 rounded-full text-sm">
                    React Native
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>

            {/* ZEN-SPA */}
            <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg card-hover">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">
                    ZEN-SPA
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Company: TDT ASIA
                  </p>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">
                    2016 - 2018
                  </p>
                </div>
                <span className="bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 px-3 py-1 rounded-full text-sm font-medium mt-2 md:mt-0">
                  Team size: 3
                </span>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Project description:
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  SPA schedules management.
                </p>
              </div>
              <div className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">
                  <li>Build page layout</li>
                  <li>Convert designs to HTML/CSS</li>
                  <li>Contribute to application design</li>
                  <li>Publish apps to Google/Apple Store</li>
                  <li>Frontend development</li>
                  <li>Project management</li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-1 rounded-full text-sm">
                    ReactJS
                  </span>
                  <span className="bg-violet-100 dark:bg-violet-900 text-violet-800 dark:text-violet-200 px-3 py-1 rounded-full text-sm">
                    React Native
                  </span>
                  <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-3 py-1 rounded-full text-sm">
                    JavaScript
                  </span>
                  <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 px-3 py-1 rounded-full text-sm">
                    Figma
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
            Technical skills
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg card-hover">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Frontend Development
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    ReactJS
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    JavaScript
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    HTML/CSS
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    jQuery
                  </span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    Pre-Senior
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg card-hover">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Mobile Development
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Android Kotlin
                  </span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    Mid-Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    iOS SwiftUI
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    React Native
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Flutter
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg card-hover">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Others
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">Git</span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Agile/Scrum
                  </span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    Pre-Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Team Leadership
                  </span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    Pre-Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    UI/UX Design
                  </span>
                  <span className="text-green-600 dark:text-green-400 font-semibold">
                    Pre-Senior
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-300">
                    Figma
                  </span>
                  <span className="text-blue-600 dark:text-blue-400 font-semibold">
                    Senior
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
            Education
          </h2>
          <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-lg max-w-2xl mx-auto card-hover">
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  H
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-white">
                  HACTECH
                </h3>
                <p className="text-gray-600 dark:text-gray-300">2010 - 2013</p>
              </div>
            </div>
            <div className="ml-20">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                Electronics and Telecommunication
              </h4>
              <p className="text-gray-600 dark:text-gray-300">
                Graduated in Electronics and Telecommunications with a solid
                foundation in information technology and telecommunications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-12">
            Contact
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                Contact information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-600 dark:text-blue-400">📱</span>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-300">Phone</p>
                    <p className="text-gray-800 dark:text-white font-semibold">
                      0358679782
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mr-4">
                    <span className="text-green-600 dark:text-green-400">
                      📧
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-600 dark:text-gray-300">Email</p>
                    <p className="text-gray-800 dark:text-white font-semibold">
                      hoangdinhtrong007@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg card-hover">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                Why choose me?
              </h3>
              <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>9 years of
                  ReactJS experience
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>Experience
                  working with large teams (40 people)
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>Proficient in
                  both web and mobile development
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>Strong task
                  management and delegation skills
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>Experience
                  deploying apps to stores
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-300">
            © 2025 Hoang Dinh Trong. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
