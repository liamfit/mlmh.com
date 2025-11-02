import Navbar from "../../components/Navbar";

const Services = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* What to Expect */}
          <section className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
              Who is mental health coaching for?

            </h1>
            <p className="text-lg text-black leading-relaxed mb-6"> Whether you're active or work in sport, recoverying from injury, passionate about health or simply seeking more calm and confidence, coaching offers a space for growth and change.
            </p>
            <h1 className="text-3xl md:text-4xl font-bold text-black mb-6">
              What to expect
            </h1>
            <p className="text-lg text-black leading-relaxed mb-6">
              Confidential sessions focused entirely on you — your story, your goals and at your pace.
            </p>
            <p className="text-lg text-black leading-relaxed mb-6">
              We'll work together to:
            </p>
            <ul className="space-y-3 mb-8 text-lg text-black">
              <li>• Understand what's holding you back</li>
              <li>• Develop healthier habits and coping strategies</li>
              <li>• Build resilience for the future</li>
            </ul>
          </section>

          {/* Areas of Support */}
          <section className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Areas I can support you with
            </h2>
            <ul className="space-y-3 text-lg text-black">
              <li>• Anxiety</li>
              <li>• Stress, overwhelm or burnout</li>
              <li>• Low mood</li>
              <li>• Emotional resilence after set backs and injury</li>
              <li>• Managing or recovering from substance misuse</li>
              <li>• Building self-esteem and motivation</li>
              <li>• Finding balance and recovery in everyday life</li>
              <li>• Developing tools to help you reach your peak performance</li>
              <li>• Support for coaches, trainers who support others - preventing burnout, developing emotional intelligence and self care.</li>
            </ul>
          </section>

          {/* What You'll Experience */}
          <section>
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              You'll experience
            </h2>
            <div className="space-y-4 text-lg text-black">
              <p>• A warm, listening ear</p>
              <p>• Practical strategies for mental and emotional strength</p>
              <p>• A safe, non-judgmental space to explore challenges</p>
              <p>• Tools to help you reconnect with your goals and values</p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Services;

