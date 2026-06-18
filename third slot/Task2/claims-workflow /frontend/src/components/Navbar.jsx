function Navbar() {
    return (
      <div className="bg-white border-b px-8 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Insurance Agent Management System
          </h1>
  
          <p className="text-sm text-gray-500">
            Agent Status & Horizontal Scaling Dashboard
          </p>
        </div>
  
        <div className="bg-blue-600 text-white px-5 py-2 rounded-xl font-medium shadow">
          Admin
        </div>
      </div>
    );
  }
  
  export default Navbar;