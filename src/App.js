import './App.css';

function App() {
  return (
      <div className="myapp">
        
        {/* Top Banner */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-32"/>

        {/* Profile */}
        <div className="px-10 pb-10">
          
          {/* Avatar */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white text-3xl font-bold -mt-10 mb-4 shadow-lg">
            M
          </div>

          {/* Name & Role */}
          <h1 className="text-3xl font-bold text-gray-800">Minahil Shahid</h1>
          <p className="text-purple-500 font-medium mt-1">Full Stack Developer & AI Enthusiast</p>

          <hr className="my-6 border-gray-100"/>

          {/* Info */}
          <div className="grid grid-cols-3 gap-6 mb-6">
            <p className="text-gray-600 text-sm">
               <span className="font-semibold text-gray-800">Education:</span> BS Computer Science — PUCIT Lahore
            </p>
            <p className="text-gray-600 text-sm">
               <span className="font-semibold text-gray-800">Email:</span> minahilsh3@gmail.com
            </p>
            <p className="text-gray-600 text-sm">
               <span className="font-semibold text-gray-800">Location:</span> Lahore, Pakistan
            </p>
          </div>

          <hr className="my-6 border-gray-100"/>

          {/* About */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2">About Me</h3>
            <p className="text-gray-500 leading-relaxed">
              I am a passionate developer who loves building real-world applications. 
              I have experience in full stack development and AI integration — 
              from MERN stack to RAG pipelines and Gemini AI.
            </p>
          </div>

          <hr className="my-6 border-gray-100"/>

          {/* Skills */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {["React.js", "Node.js", "MongoDB", "Python", "Next.js", "AI/ML", "TypeScript"].map((skill) => (
                <span key={skill} className="bg-gradient-to-r from-blue-50 to-purple-50 text-purple-600 border border-purple-200 px-4 py-1 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 w-64">
            <a href="https://github.com/Minahil-Shahid23"
               className="flex-1 bg-gray-800 text-white text-center py-2 rounded-xl text-sm font-medium hover:bg-gray-700 transition">
              GitHub
            </a>
            <a href="https://linkedin.com/in/minahil-shahid"
               className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-center py-2 rounded-xl text-sm font-medium hover:opacity-90 transition">
              LinkedIn
            </a>
          </div>

        </div>
      </div>
  )
}

export default App;