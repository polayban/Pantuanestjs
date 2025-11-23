"use client";
import Image from "next/image";
import Link from "next/link";

export default function Education() {
  return (
    <div className="fixed inset-0 bg-gradient-to-r from-gray-900 to-green-700 text-white overflow-auto">
      <header className="fixed top-0 left-0 right-0 h-20 bg-purple-800 z-30 flex items-center px-6 lg:px-12 shadow-lg">
        <Link href="/" className="inline-block">
          <span className="px-4 py-2 bg-purple-700 text-white rounded-full border border-white hover:bg-white hover:text-black transition-colors shadow-md text-sm lg:text-base">
            Back to Home
          </span>
        </Link>
      </header>

      <div className="pt-32 px-6 lg:px-20">
        <h1 className="text-6xl lg:text-7xl font-extrabold text-gray-300 uppercase tracking-wide pl-2 select-none">
          Education
        </h1>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-20">

          <div className="bg-gray-900/60 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <Image
              src="/elementary.png"
              width={250}
              height={250}
              alt="Elementary"
              className="rounded-xl object-cover"
            />
            <h2 className="mt-4 text-xl font-semibold">Elementary</h2>
          </div>

          <div className="bg-gray-900/60 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <div className="w-60 h-60 rounded-full overflow-hidden flex items-center justify-center bg-white">
              <Image
                src="/jhs.png"
                width={250}
                height={250}
                alt="Junior High"
                className="object-cover rounded-full"
              />
            </div>
            <h2 className="mt-4 text-xl font-semibold">Junior High</h2>
          </div>


          <div className="bg-gray-900/60 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <Image
              src="/shs.png"
              width={250}
              height={250}
              alt="Senior High"
              className="rounded-xl object-cover"
            />
            <h2 className="mt-4 text-xl font-semibold">Senior High</h2>
          </div>

          <div className="bg-gray-900/60 p-6 rounded-2xl shadow-lg flex flex-col items-center hover:scale-105 transition-transform">
            <Image
              src="/college.png"
              width={250}
              height={250}
              alt="College"
              className="rounded-xl object-cover"
            />
            <h2 className="mt-4 text-xl font-semibold">College</h2>
          </div>

        </div>
      </div>
    </div>
  );
}
