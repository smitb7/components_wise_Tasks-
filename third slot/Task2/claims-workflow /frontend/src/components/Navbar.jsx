function Navbar() {
  return (
    <div className="bg-white shadow px-8 py-5 flex justify-between">
      <h1 className="text-2xl font-bold">
        Claims Workflow Dashboard
      </h1>

      <div className="bg-blue-600 text-white px-4 py-2 rounded-lg">
        Admin Panel
      </div>
    </div>
  );
}

export default Navbar;