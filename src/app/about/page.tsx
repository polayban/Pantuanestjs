"use client";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <div className="fixed inset-0 bg-gradient-to-r from-gray-900 to-green-700 text-white overflow-hidden">
      <header className="fixed top-0 left-0 right-0 h-20 bg-purple-800 z-30 flex items-center px-6 lg:px-12">
        <Link href="/" className="inline-block">
          <span className="px-4 py-2 bg-purple-700 text-white rounded-full border border-white hover:bg-white hover:text-black transition-colors shadow-md text-sm lg:text-base">
            Back to Home
          </span>
        </Link>
      </header>

      <div className="absolute inset-0 pt-20 px-6 lg:px-20">
        <h1 className="text-7xl lg:text-8xl font-extrabold text-gray-300 uppercase tracking-wide pl-2 pt-6 select-none">
          About Me
        </h1>

        <main className="mt-8 lg:mt-12 flex items-center pr-2 lg:pr-12">
          <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-start justify-center">
            <div className="bg-white rounded-2xl p-6 w-full lg:w-1/3 flex justify-center items-center shadow-lg">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-xl overflow-hidden bg-white flex items-center justify-center">
                <Image
                  src="/pantua.png"
                  width={320}
                  height={320}
                  alt="Pantua"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="w-full lg:w-2/3 bg-gray-900/60 rounded-2xl p-6 lg:p-10 text-gray-100 shadow-inner">
              <p className="mb-4 font-semibold">
                Hi! I am a 2nd year Computer Science student at <span className="font-bold">Naga College Foundation</span>.
              </p>

              <p className="mb-4 max-w-2xl leading-relaxed">
                Before, I did not plan to join the technology world. I wanted to be in the art industry. But when I started studying Computer Science, I began to enjoy it.
              </p>

              <p className="mb-4 max-w-2xl leading-relaxed">
                In the future, I want to be a <span className="font-bold">web designer, game developer, or animator</span>. These jobs let me use both art and technology, and I like that. I enjoy learning, creating, and trying new ideas.
              </p>

              <p className="max-w-2xl leading-relaxed">I am still growing, but I am excited for what I can do next.</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
