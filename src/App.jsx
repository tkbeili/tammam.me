import './App.css'
import profilePhoto from './assets/profile-photo.png'
import { Mail, Phone, MapPin, Globe, Github, Linkedin, Calendar, Award, Code, Users, Briefcase, GraduationCap } from 'lucide-react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative">
              <img 
                src={profilePhoto} 
                alt="Tammam Kbeili" 
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover"
              />
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full border-4 border-white"></div>
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-4xl font-bold mb-2">Tammam Kbeili</h1>
              <p className="text-xl text-blue-100 mb-4">Founder & CTO | Full-Stack Developer | Tech Entrepreneur</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span>(778) 994-8775</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>tammam.kbeili@gmail.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Vancouver, BC</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 p-8">
          {/* Left Column */}
          <div className="md:col-span-1 space-y-6">
            {/* Professional Profile */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Professional Profile
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed">
                Experienced and results-oriented professional with a proven track record in web and mobile development, 
                and software architecture. Demonstrated expertise in building and scaling businesses from inception, 
                as evidenced by the successful growth of CodeCore to over $1 million in revenue.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-green-600" />
                Technical Skills
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Programming Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Ruby', 'JavaScript', 'Elixir'].map((skill) => (
                      <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Frameworks</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Rails', 'Express', 'Phoenix', 'React.js', 'React Native'].map((skill) => (
                      <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Databases & Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {['PostgreSQL', 'MySQL', 'Git'].map((skill) => (
                      <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-purple-600" />
                Education
              </h2>
              <div className="space-y-2">
                <h3 className="font-semibold text-gray-800">Bachelor of Computer Engineering</h3>
                <p className="text-gray-600 text-sm">Co-op Program</p>
                <p className="text-gray-600 text-sm">Dalhousie University, Halifax, NS</p>
                <p className="text-gray-500 text-xs flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Completed: December 2006
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Work Experience */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-blue-600" />
              Professional Experience
            </h2>
            
            <div className="space-y-6">
              {/* Aplicar */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Founder & CTO</h3>
                    <p className="text-blue-600 font-semibold">Aplicar</p>
                    <p className="text-gray-500 text-sm">Prince George, BC</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                    Feb 2020 – Present
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Led a dynamic startup team, driving vision, strategy, and execution to position Aplicar as a market leader</li>
                  <li>• Provided hands-on technical expertise in Elixir and Phoenix, guiding pivotal technical decisions</li>
                  <li>• Cultivated robust relationships with investors, clients, and partners, securing essential funding</li>
                  <li>• Championed Agile methodologies for scalable solutions and rapid iterations</li>
                </ul>
              </div>

              {/* CodeCast */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Founder & CEO</h3>
                    <p className="text-blue-600 font-semibold">CodeCast</p>
                    <p className="text-gray-500 text-sm">Vancouver, BC</p>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                    Apr 2018 – Present
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Performed full-stack web development using Elixir, Phoenix, and JavaScript</li>
                  <li>• Managed strategic planning, sales, and marketing efforts for product launch and growth</li>
                  <li>• Conducted comprehensive market research and analysis to identify opportunities</li>
                  <li>• Built key partnerships and engaged with customers to gather feedback</li>
                </ul>
              </div>

              {/* CodeCore */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Founder & Instructor</h3>
                    <p className="text-blue-600 font-semibold">CodeCore</p>
                    <p className="text-gray-500 text-sm">Vancouver, BC</p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    Aug 2013 – Present
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• <strong>Founded and scaled the business from minimal funding to $1M+ revenue in 3 years</strong></li>
                  <li>• Led the team to establish CodeCore as one of Canada's top bootcamps</li>
                  <li>• Acted as lead instructor, shaping and guiding curriculum development</li>
                  <li>• Managed software development projects through "CodeCore Services"</li>
                </ul>
              </div>

              {/* PartnerPedia */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Ruby on Rails Web Developer</h3>
                    <p className="text-blue-600 font-semibold">PartnerPedia</p>
                    <p className="text-gray-500 text-sm">Vancouver, BC</p>
                  </div>
                  <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                    Jun 2011 – Aug 2013
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Designed and implemented Ruby on Rails projects for major clients (Cisco, Citrix)</li>
                  <li>• Developed front-end features using JavaScript, HTML, and CSS</li>
                  <li>• Practiced quality software development with comprehensive testing and code reviews</li>
                </ul>
              </div>

              {/* TamTon */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Co-Founder / Ruby on Rails Developer</h3>
                    <p className="text-blue-600 font-semibold">TamTon Networking Inc.</p>
                    <p className="text-gray-500 text-sm">Burnaby, BC</p>
                  </div>
                  <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                    Nov 2008 – Aug 2013
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Developed web applications using Ruby on Rails, jQuery, HTML, and CSS</li>
                  <li>• Provided technical training in multiple technologies</li>
                  <li>• Contributed to web design and SEO initiatives</li>
                </ul>
              </div>

              {/* TELUS */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Developer Analyst</h3>
                    <p className="text-blue-600 font-semibold">TELUS Inc.</p>
                    <p className="text-gray-500 text-sm">Burnaby, BC</p>
                  </div>
                  <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-medium">
                    Jun 2007 – Jun 2010
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Designed and implemented internal web-based solutions using Struts Java</li>
                  <li>• Created highly appreciated tools for the Partner Solutions team</li>
                  <li>• Focused on ease of use and customizability in solution design</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 text-center">
          <p className="text-gray-600 text-sm">
            Passionate about building innovative solutions and leading high-performing teams
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
