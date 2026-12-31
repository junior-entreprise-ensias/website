import BlurFade from "@/app/magicui/ui/blur-fade";
import { FaArrowRight, FaCheck, FaPhoneAlt } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const About = () => {
  return (
    <div id="about">
      <div className="mx-auto px-5 sm:px-24 py-20">
        <span className="opacity-0">.</span>
        <BlurFade inView={true}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left column */}
            <div className="col-span-6 lg:col-span-7">
              <div className="section-title relative pb-5 mb-10">
                <h5 className="text-xl md:text-2xl text-center md:text-start font-medium text-cinnabar-800 uppercase mb-2">
                  About Us
                </h5>
                <h1 className="text-2xl md:text-4xl text-center md:text-start mb-0">
                  The Best IT Solutions
                </h1>
              </div>
              <p className="font-normal text-lg text-black text-opacity-90 mb-5">
                Junior Entreprise ENSIAS is a technology organization that
                prides itself on a commitment to excellence and innovation. We
                believe in using the latest technologies to provide our clients
                with top-quality services and solutions. Our team of students is
                dedicated to staying up-to-date with the latest trends in the
                industry and constantly striving to improve our skills and
                knowledge. At Junior Entreprise ENSIAS, we value integrity,
                honesty, and transparency, and we believe in building
                long-lasting relationships with our clients based on trust and
                mutual respect.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0 mb-3">
                <div className="col-span-6">
                  <h5 className="mb-3 flex items-center text-xl">
                    <FaCheck className="text-cinnabar-600 me-4" />
                    Best In Industry
                  </h5>
                  <h5 className="mb-3 flex items-center text-xl">
                    <FaCheck className="text-cinnabar-600 me-4" />
                    Passionate Team
                  </h5>
                </div>
                <div className="col-span-6">
                  <h5 className="mb-3 flex items-center text-xl">
                    <FaCheck className="text-cinnabar-600 me-4" />
                    24/7 Support
                  </h5>
                  <h5 className="mb-3 flex items-center text-xl">
                    <FaCheck className="text-cinnabar-600 me-4" />
                    Affordable Pricing
                  </h5>
                </div>
              </div>
              <div className="flex items-center mb-5">
                <div className="w-[60px] h-[60px] bg-gradient-to-r from-cinnabar-950 to-cinnabar-500 flex items-center justify-center rounded-lg">
                  <FaPhoneAlt className="text-white text-2xl" />
                </div>
                <div className="ps-4">
                  <h5 className="text-lg">Call to ask any question</h5>
                  <Link
                    href="tel:+212663378296"
                    title="President"
                    className="inline-block whitespace-nowrap text-cinnabar-600 text-lg mb-0"
                  >
                    +212 6 63 37 82 96
                  </Link>
                  <span className="mx-2">or</span>
                  <Link
                    href="tel:+212690309285"
                    title="Vice President"
                    className="inline-block whitespace-nowrap text-cinnabar-600 text-lg mb-0"
                  >
                    +212 6 90 30 92 85
                  </Link>
                  <span className="mx-2">or</span>
                  <Link
                    href="tel:+212626865444"
                    title="General Secretary"
                    className="inline-block whitespace-nowrap text-cinnabar-600 text-lg mb-0"
                  >
                    +212 6 26 86 54 44
                  </Link>
                </div>
              </div>
            </div>
            {/* Right column */}
            <div className="col-span-6 lg:col-span-5 max-h-[500px] px-5">
              <Image
                src="/assets/about/ensias.jpg"
                alt="ensias"
                width={500}
                height={500}
                className="rounded-lg w-full h-full object-cover"
              />
            </div>
          </div>
        </BlurFade>
      </div>
    </div>
  );
};

export default About;
