import Navbar from "../../components/Navbar";

const Pricing = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-12 text-center">
            Session Options & Costs
          </h1>

          <div className="space-y-8">
            {/* In-Person Coaching */}
            <section className="bg-white/50 rounded-lg p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                In-Person Coaching
              </h2>
              <div>
                <p className="text-xl md:text-2xl font-semibold text-black mb-2">
                  1-hour session – £60
                </p>
                <p className="text-lg text-black">
                  Sports Injury Clinic, Derby
                </p>
              </div>
            </section>

            {/* Video Call Coaching */}
            <section className="bg-white/50 rounded-lg p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                Video Call Coaching
              </h2>
              <div>
                <p className="text-xl md:text-2xl font-semibold text-black">
                  1-hour session – £45
                </p>
              </div>
            </section>

            {/* Text-Based Coaching */}
            <section className="bg-white/50 rounded-lg p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                Text-Based Coaching
              </h2>
              <div>
                <p className="text-xl md:text-2xl font-semibold text-black">
                  30-minute session – £30
                </p>
              </div>
            </section>

            {/* Workshops */}
            <section className="bg-white/50 rounded-lg p-6 md:p-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                Workshops
              </h2>
              <div>
                <p className="text-lg text-black">
                  Available for teams, clubs, or groups — please contact to discuss your needs.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pricing;

