function StatCard({ title, value }) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-md border hover:shadow-xl transition">
        <p className="text-gray-500 text-sm">
          {title}
        </p>
  
        <h2 className="text-4xl font-bold text-slate-800 mt-3">
          {value}
        </h2>
      </div>
    );
  }
  
  export default StatCard;