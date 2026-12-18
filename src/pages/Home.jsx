import React from "react";

const Home = () => {
  return (
    <div className="border-2 border-red-600 grid grid-cols-4  md:py-32 md:px-10 lg:px-0 gap-x-6 md:grid-cols-8 lg:grid-cols-12 lg:items-end">
      {/*left column  */}
      <section className="border-2 border-red-600 col-span-4 md:col-span-8 lg:col-span-6 flex flex-col gap-6">
        <h1 className="text-center text-preset-6 text-blue-300 uppercase md:text-preset-5 lg:text-start">
          So, you want to travel to
        </h1>
        <h2 className="text-center text-preset-1 text-white uppercase lg:text-start">
          Space
        </h2>
        <p className="text-center text-preset-9 text-blue-300 lg:text-start">
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </section>
      {/* right column */}
      <section className="border-2 border-red-600 col-span-4  md:col-span-8 lg:col-span-6 flex gap-6 justify-center items-center lg:justify-end">
        <button
          type="button"
          className="text-preset-4 bg-white w-36 h-36 rounded-full md:w-68 md:h-68"
        >
          Explore
        </button>
      </section>
    </div>
  );
};

export default Home;
