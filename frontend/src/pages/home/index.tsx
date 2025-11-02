import Navbar from "../../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-sage">
            Mindlift Mental Health Coaching
          </h1>
        </div>
      </div>
    </>
  );
};

export default Home;

