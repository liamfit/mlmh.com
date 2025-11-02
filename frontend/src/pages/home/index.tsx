import Navbar from "../../components/Navbar";

const Home = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream flex flex-col items-center justify-center pt-20">
        <div className="text-center px-4 mb-8">
          <img
            src="/mlmh-logo.jpeg"
            alt="Mindlift Mental Health Coaching Logo"
            className="h-48 md:h-96 w-auto mx-auto mb-8 rounded-lg"
          />
        </div>
      </div>
    </>
  );
};

export default Home;

