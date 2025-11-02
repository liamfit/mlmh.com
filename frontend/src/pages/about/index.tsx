import Navbar from "../../components/Navbar";

const About = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Introduction */}
          <section className="mb-12">
            <div className="flex flex-col items-center mb-6">
              <img
                src="/lesley.jpeg"
                alt="Lesley"
                className="rounded-full w-48 h-48 md:w-64 md:h-64 object-cover mb-6"
              />
            </div>
            <p className="text-lg text-black leading-relaxed mb-4">
              Hi, I'm Lesley. I'm passionate about helping people strengthen their mental health — just as much as their physical health.
            </p>
            <p className="text-lg text-black leading-relaxed mb-4">
              With over 23 years of experience as an Advanced Practitioner and Registered Mental Health Nurse (RMN), I've supported individuals through a wide range of mental health challenges, including stress, burnout, low confidence, and the pressures of performance.
            </p>
            <p className="text-lg text-black leading-relaxed mb-4">
              Now, as a Mental Health Coach, I combine my clinical understanding with practical, forward-focused coaching to help you build resilience, balance, and clarity in everyday life — whether you're training, competing, or simply taking better care of yourself.
            </p>
            <p className="text-lg text-black leading-relaxed">
              Outside of coaching, you'll usually find me lifting in the gym, spending time with my family or chasing my next ski holiday.
            </p>
          </section>

          {/* Philosophy */}
          <section className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              My Philosophy
            </h2>
            <p className="text-lg text-black leading-relaxed mb-6">
              I believe that mental health and physical health aren't separate — they're deeply connected.
            </p>
            <p className="text-lg text-black leading-relaxed mb-6">
              When your mind is calm, confident, and focused, your body follows.
            </p>
            <div className="space-y-4 mb-6">
              <div>
                <p className="text-lg font-semibold text-black mb-1">Supportive</p>
                <p className="text-lg text-black">– a safe space for reflection, growth, and learning.</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-black mb-1">Collaborative</p>
                <p className="text-lg text-black">– we work together, focusing on your goals and values.</p>
              </div>
              <div>
                <p className="text-lg font-semibold text-black mb-1">Practical</p>
                <p className="text-lg text-black">– every session offers tools and strategies you can apply right away.</p>
              </div>
            </div>
            <p className="text-lg text-black leading-relaxed">
              Together, we focus on moving forward — finding balance, purpose, and a sustainable approach to wellbeing.
            </p>
          </section>

          {/* Credentials */}
          <section className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Qualifications
            </h2>
            <ul className="space-y-3 text-lg text-black">
              <li>Advanced Clinical Practitioner (MSc)</li>
              <li>Registered Mental Health Nurse (RMN, BA Hons, BSc Hons)</li>
              <li>Training in Coaching, Restorative Practice, Resilience, and Motivational Interviewing</li>
            </ul>
          </section>
        </div>
      </div >
    </>
  );
};

export default About;

