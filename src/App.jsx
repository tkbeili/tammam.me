import './App.css'
import profilePhoto from './assets/profile-photo.png'
import { Mail, Phone, MapPin, Globe, Github, Linkedin, Calendar, Award, Code, Users, Briefcase, GraduationCap, Brain, Zap } from 'lucide-react'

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
              <p className="text-xl text-blue-100 mb-4">Engineering Leader & Educator | AI & Full-Stack Developer</p>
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
            {/* Professional Summary */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Professional Summary
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                Engineering leader and educator with a track record of shipping production web and AI-powered applications (LLMs, retrieval, workflow automation, document understanding). I've trained 1,000+ people—many went on to become tech leaders and entrepreneurs. Comfortable end-to-end: product discovery, UX, backend systems, data, and cloud.
              </p>
              <div className="bg-blue-100 p-3 rounded-lg">
                <p className="text-blue-800 text-xs font-semibold mb-2">Highlights:</p>
                <p className="text-blue-700 text-xs">
                  AI apps (copilots, RAG, automation, structured data extraction) • Stack: Elixir/Phoenix, Postgres, JS/TS, Python • Cloud/DevOps: Docker, CI/CD, AWS/GCP/Azure
                </p>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Code className="w-5 h-5 text-green-600" />
                Technical Skills
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Elixir', 'JavaScript/TypeScript', 'Python', 'Ruby'].map((skill) => (
                      <span key={skill} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Frameworks</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Phoenix', 'Node.js/Express', 'React', 'Rails'].map((skill) => (
                      <span key={skill} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Data & Infrastructure</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Postgres', 'Redis', 'Docker', 'CI/CD', 'AWS/GCP/Azure'].map((skill) => (
                      <span key={skill} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2 flex items-center gap-1">
                    <Brain className="w-4 h-4" />
                    AI/ML
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['LLMs', 'Embeddings/Vector Search', 'Prompt Design', 'Evaluation', 'Data Pipelines'].map((skill) => (
                      <span key={skill} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Leadership</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Hiring', 'Mentoring', 'Curriculum Design', 'Cross-functional Collaboration'].map((skill) => (
                      <span key={skill} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-xs font-medium">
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
                <h3 className="font-semibold text-gray-800">B.Eng., Computer Engineering</h3>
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
                    2020 – Present
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Introduced and scaled AI to automate internal workflows (document intake/routing, data extraction, lead triage), cutting manual effort and turnaround time</li>
                  <li>• Improved customer experience with LLM-powered recommendations and faster, context-aware responses</li>
                  <li>• Integrated AI safely: observability, rate-limits, evaluation harnesses, and fallbacks tied to business metrics</li>
                  <li>• Led product & engineering with Elixir/Phoenix and Postgres; partnered with Ops/Support to identify and deliver high-leverage AI use cases</li>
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
                    2018 – Present
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Built and launched a creator/education platform; full-stack in Elixir, Phoenix, and JavaScript</li>
                  <li>• Drove go-to-market, partnerships, and customer development; translated feedback into roadmap</li>
                  <li>• Implemented analytics, payments, and scalable media delivery with CI/CD and cloud infrastructure</li>
                </ul>
              </div>

              {/* CodeCore */}
              <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">Founder & Lead Instructor</h3>
                    <p className="text-blue-600 font-semibold">CodeCore</p>
                    <p className="text-gray-500 text-sm">Vancouver, BC</p>
                  </div>
                  <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <Award className="w-3 h-3" />
                    2013 – 2020
                  </span>
                </div>
                <ul className="text-gray-700 text-sm space-y-2">
                  <li>• Trained 1,000+ developers via bootcamps/workshops; many graduates became tech leaders and entrepreneurs</li>
                  <li>• Designed project-based curricula and capstones; coached on product thinking, code quality, and interviews</li>
                  <li>• Ran CodeCore Services (student agency) delivering real client projects with mentorship and reviews</li>
                </ul>
              </div>

              {/* Earlier Experience Section */}
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Earlier Experience</h3>
                <div className="space-y-4">
                  {/* PartnerPedia */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-800">Ruby on Rails Web Developer</h4>
                        <p className="text-blue-600 text-sm">PartnerPedia</p>
                      </div>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                        2011 – 2013
                      </span>
                    </div>
                    <p className="text-gray-700 text-xs">Delivered production features for enterprise marketplaces</p>
                  </div>

                  {/* TamTon */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-800">Co-founder & Rails Developer</h4>
                        <p className="text-blue-600 text-sm">TamTon Networking</p>
                      </div>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                        2008 – 2013
                      </span>
                    </div>
                    <p className="text-gray-700 text-xs">Built apps and provided technical training (Rails/JS)</p>
                  </div>

                  {/* TELUS */}
                  <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-semibold text-gray-800">Developer Analyst</h4>
                        <p className="text-blue-600 text-sm">TELUS</p>
                      </div>
                      <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded-full text-xs">
                        2007 – 2010
                      </span>
                    </div>
                    <p className="text-gray-700 text-xs">Built internal web apps; improved usability for Partner Solutions</p>
                  </div>
                </div>
              </div>

              {/* Selected AI Experience */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-orange-600" />
                  Selected AI Experience
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 text-sm mb-2">AI Product Design</h4>
                    <p className="text-gray-700 text-xs">Prompt & tool-use patterns, guardrails, evaluations aligned to KPIs</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 text-sm mb-2">RAG Systems</h4>
                    <p className="text-gray-700 text-xs">Retrieval-augmented generation with vector search to surface domain knowledge</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 text-sm mb-2">Document Understanding</h4>
                    <p className="text-gray-700 text-xs">Classification and structured data extraction from PDFs/forms</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-semibold text-gray-800 text-sm mb-2">Workflow Automation</h4>
                    <p className="text-gray-700 text-xs">Queue triage, summarization, assisted replies to accelerate human-in-the-loop ops</p>
                  </div>
                </div>
                <div className="mt-4 bg-orange-100 p-3 rounded-lg">
                  <p className="text-orange-800 text-xs font-semibold">Shipping practices:</p>
                  <p className="text-orange-700 text-xs">Telemetry, offline fallbacks, prompt versioning, and eval sets tied to business outcomes</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 text-center">
          <p className="text-gray-600 text-sm">
            Engineering leader passionate about AI-powered solutions and building high-performing teams
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
