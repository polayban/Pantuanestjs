"use client";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/ui/heather";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-green-800 text-white">
      <Header />

      <div className="flex items-center justify-between px-20 pt-20">
        <div>
          <h1 className="text-6xl font-extrabold leading-tight">
            Welcome to My<br />
            Personal NestJS<br />
            Web App
          </h1>

          <Link href="/about">
            <button className="mt-10 px-6 py-3 border-2 border-white rounded-full hover:bg-white hover:text-black transition">
              Learn More
            </button>
          </Link>
        </div>

        <Image
          src="/beluga.jpg"
          width={350}
          height={350}
          alt="Beluga"
          className="rounded-xl"
        />
      </div>
    </div>
  );
}
