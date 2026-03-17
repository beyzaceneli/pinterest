import { RocketLaunchIcon } from "@heroicons/react/24/solid";
import { CheckIcon } from "@heroicons/react/24/outline";

const Features = () => {
  return (
    <section id="features" className="bg-white-custom px-4 py-20 flex flex-col items-center text-center">
      <div className="container mx-auto text-center items-center flex flex-col justify-center">
        <div className="text-center mb-12">
        <h1 className="text-black-custom text-4xl md:text-5xl font-bold mb-6">
          Why Choose Us?
        </h1>
        <p className="boyd-large">Powerful features to help you grow...</p>
      </div>
      <div  className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6 w-75 max-w-sm  text-left">
          <div className="flex items-center gap-2 mb-4">
            <RocketLaunchIcon className="h-6 w-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-800">Fast Setup</h2>
          </div>

          <p className="text-gray-700 mb-4">
            Launch your site in minutes with zero coding.
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Zero coding
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              5-min install
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Works on all browsers
            </li>
          </ul>

          <button className="bg-green-300-custom  w-40 font-semibold text-white text-sm px-5 py-3.5 cursor-pointer rounded-lg">
            Customize Now
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 w-75 max-w-sm text-left">
          <div className="flex items-center gap-2 mb-4">
            <RocketLaunchIcon className="h-6 w-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-800">Fast Setup</h2>
          </div>

          <p className="text-gray-700 mb-4">
            Launch your site in minutes with zero coding.
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Zero coding
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              5-min install
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Works on all browsers
            </li>
          </ul>

          <button className=" bg-green-300-custom  w-40 font-semibold text-white text-sm px-5 py-3.5 cursor-pointer rounded-lg">
            Customize Now
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 w-75 max-w-sm text-left">
          <div className="flex items-center gap-2 mb-4">
            <RocketLaunchIcon className="h-6 w-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-800">Fast Setup</h2>
          </div>

          <p className="text-gray-700 mb-4">
            Launch your site in minutes with zero coding.
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Zero coding
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              5-min install
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Works on all browsers
            </li>
          </ul>

          <button className="bg-green-300-custom  w-40 font-semibold text-white text-sm px-5 py-3.5 cursor-pointer rounded-lg">
            Customize Now
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 w-75 max-w-sm text-left">
          <div className="flex items-center gap-2 mb-4">
            <RocketLaunchIcon className="h-6 w-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-gray-800">Fast Setup</h2>
          </div>

          <p className="text-gray-700 mb-4">
            Launch your site in minutes with zero coding.
          </p>

          <ul className="space-y-3 mb-6">
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Zero coding
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              5-min install
            </li>
            <li className="flex items-center gap-2 text-gray-800">
              <CheckIcon className="h-5 w-5 text-blue-500" />
              Works on all browsers
            </li>
          </ul>

          <button className=" bg-green-300-custom  w-40 font-semibold text-white text-sm px-5 py-3.5 cursor-pointer rounded-lg">
            Customize Now
          </button>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Features;
