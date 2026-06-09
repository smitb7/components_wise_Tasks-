const Home = () => {
    return (
      <div className="p-6">
  
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">
            Learn Anytime, Anywhere 
          </h1>
          <p className="text-gray-600">
            Upgrade your skills with top courses
          </p>
        </div>
  
        {/* Testimonials */}
        <h2 className="text-2xl font-semibold mb-4">
          What Students Say
        </h2>
  
        <div className="grid md:grid-cols-3 gap-4">
          {["Amazing!", "Loved it!", "Best LMS"].map((t, i) => (
            <div key={i} className="p-4 border rounded-xl shadow-sm">
              ⭐⭐⭐⭐⭐
              <p className="mt-2 text-gray-600">{t}</p>
            </div>
          ))}
        </div>
  
      </div>
    );
  };
  
  export default Home;