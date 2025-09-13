import React, { useState } from "react";

const LoginForm = () => {
  const [rememberMe, setRememberMe] = useState(false);
  return (
    <>
     <div className="absolute inset-0 flex items-center justify-center p-4">
   
   {/* maincontainer */}

  <div className="w-full max-w-6xl bg-black/70 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-md border border-white/10">

    <div className="flex min-h-[600px]">
      
      {/* leftside:-image or background yet to be decided */}
      <div className="flex-1 bg-black/30 flex items-center justify-center p-12 relative backdrop-blur-sm gap-5">
       <div className="border-2 h-full w-full flex items-center justify-center">
       <div className="flex flex-col items-center space-y-4 bg-gray-900 p-6 rounded-2xl w-24">
  {/* Red Light */}
  <div className="w-16 h-16 rounded-full bg-red-600 shadow-[0_0_20px_rgba(239,68,68,0.6)]"></div>

  {/* Yellow Light */}
  <div className="w-16 h-16 rounded-full bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.6)]"></div>

  {/* Green Light */}
  <div className="w-16 h-16 rounded-full bg-green-600 shadow-[0_0_20px_rgba(34,197,94,0.6)]"></div>
</div>

       </div>

       <div className=" flex flex-col gap-4">
       <h1 className="uppercase text-6xl font-extrabold tracking-widest bg-[#00d4f5] bg-clip-text text-transparent">
          VAAU
        </h1>
        <h3 className="uppercase text-white font-medium text-2xl">Login to atms</h3>
       </div>
      </div>

      {/* rightside:- the mainform container */}
      <div className="flex-1 bg-black/30 flex items-center justify-center p-12 backdrop-blur-sm">
        <div className="w-full max-w-md">
          
          {/* Login Card */}
          <div className="bg-gray-900/70 rounded-2xl p-8 shadow-xl border border-gray-700 backdrop-blur-lg">
            
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Sign In</h2>
            </div>

            {/* Form */}
            <form className="space-y-5">
              
              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Username *
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                  placeholder="Enter your username"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-gray-800/60 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                  placeholder="Enter your password"
                />
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-purple-500 bg-gray-800/70 border-gray-600 rounded focus:ring-purple-500 focus:ring-2"
                  />
                  <span className="ml-2 text-sm text-gray-300">
                    Remember me
                  </span>
                </label>
                <a
                  href="#"
                  className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Forgot password?
                </a>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-[1.02] shadow-lg uppercase tracking-wide"
              >
                Sign In
              </button>
            </form>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-400 mt-6">
              Not registered yet?{" "}
              <a
                href="#"
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Create an Account
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>



      {/* <div className="absolute inset-0 bg-black/50 flex">
 
  <div className="group relative w-[500px] h-[600px] m-auto z-10 mx-auto p-8 backdrop-blur-md bg-black/50 rounded-2xl shadow-2xl hover:shadow-[0_35px_60px_-15px_rgba(0,0,0,0.8)] transition-all duration-500 transform hover:scale-[1.02] border border-white/20">
    
  
    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 rounded-2xl opacity-20 group-hover:opacity-60 blur transition-all duration-500"></div>
    

    <div className="relative bg-black/40 backdrop-blur-lg rounded-xl p-8 h-full flex flex-col justify-evenly border border-white/10">
      
    
      <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-purple-200 text-center drop-shadow-lg">VAAU</h1>
      
     
      <div className="border border-white/30 rounded-lg p-4 bg-white/10 backdrop-blur-sm shadow-inner">
        <h3 className="uppercase text-white text-center font-semibold tracking-wider drop-shadow">Welcome to ATMS</h3>
      </div>
      
 
      <form className="space-y-6">
 
        <div className="relative">
          <input 
            type="text" 
            placeholder="Enter Username" 
            className="w-full p-4 text-white bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl focus:bg-white/30 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/50 transition-all duration-300 placeholder-gray-300 shadow-lg hover:shadow-xl"
          />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
        
     
        <div className="relative">
          <input 
            type="password" 
            placeholder="Enter Password" 
            className="w-full p-4 text-white bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl focus:bg-white/30 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/50 transition-all duration-300 placeholder-gray-300 shadow-lg hover:shadow-xl"
          />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
        
        
        <button className="w-full mt-8 p-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-semibold rounded-xl shadow-xl hover:shadow-2xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 border border-white/20 backdrop-blur-sm">
          Login
        </button>
      </form>
    </div>
  </div>
</div> */}
    </>
  );
};

export default LoginForm;

{
  /* <div className="absolute inset-0 bg-black/50 flex">
      
<div className="relative w-[500px] h-[600px] m-auto z-10  mx-auto  p-8 backdrop-blur-md bg-black/50 rounded-2xl shadow-lg flex flex-col justify-evenly">
  <h1 className="text-3xl font-bold text-white text-center">VAAU</h1>
  <div className="border-2 border-white">
      <h3 className=" uppercase text-white text-center">Welcome to ATMS</h3>
  </div>
  <form>
      <input type="text" placeholder="Enter Username" className="text-white bg-white/25"/>
      <input type="password" placeholder="Enter Password" className="text-white bg-white/25"/>
  </form>
</div>
</div> */
}
