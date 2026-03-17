import logo from '../assets/BeyzaCo.png';

const Footer = () => {
  return (
    <footer className="bg-custom-white text-center py-12 px-4">
      <div className="flex flex-col items-center space-y-2">
        <img src={logo} alt="BeyzaCo Logo" />
        <p className="text-gray-800 text-base">
          We offer modern solutions that make your job easier.
        </p>
        <p className="text-gray-500 text-sm mt-2">
          © 2025 BeyzaCo. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
