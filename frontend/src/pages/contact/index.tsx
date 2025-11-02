import Navbar from "../../components/Navbar";
import { TiSocialInstagram } from "react-icons/ti";

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-sage mb-8">
            Contact
          </h1>
          <div className="flex justify-center">
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sage hover:text-sage/80 transition-colors"
              aria-label="Follow us on Instagram"
            >
              <TiSocialInstagram size={32} />
              <span className="font-semibold text-xl">Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;

