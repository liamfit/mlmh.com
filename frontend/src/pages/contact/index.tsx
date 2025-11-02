import Navbar from "../../components/Navbar";
import { TiSocialInstagram } from "react-icons/ti";

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-8 text-center">
            Let's Work Together
          </h1>

          <div className="text-center mb-12">
            <p className="text-lg text-black leading-relaxed mb-8">
              If you're ready to strengthen your mindset, manage stress, and find balance in both your training and your life, I'd love to help.
            </p>
          </div>

          <div className="space-y-8">
            {/* Email */}
            <section className="bg-white/50 rounded-lg p-6 md:p-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                For further information or to book:
              </h2>
              <a
                href="mailto:info@mindliftmentalhealth.com"
                className="text-xl md:text-2xl text-black hover:text-gray-700 transition-colors break-all"
              >
                info@mindliftmentalhealth.com
              </a>
            </section>

            {/* Instagram */}
            <section className="bg-white/50 rounded-lg p-6 md:p-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-black mb-6">
                Message on Instagram
              </h2>
              <a
                href="https://www.instagram.com/direct/t/17842536747591555"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-black hover:text-gray-700 transition-colors"
                aria-label="Message us on Instagram"
              >
                <TiSocialInstagram size={32} />
                <span className="font-semibold text-xl">Instagram</span>
              </a>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;

