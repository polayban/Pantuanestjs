"use client";
import Link from "next/link";

export default function Header() {
  return (
    <div className="w-full bg-purple-900 flex justify-between items-center px-10 py-4">
      <h1 className="text-2xl font-extrabold tracking-widest">PANTUA</h1>

      <div className="space-x-4">
        <Link href="/about">
          <button className="px-5 py-2 bg-purple-800 rounded-xl border border-white text-white hover:bg-white hover:text-black transition">
            About
          </button>
        </Link>

        <Link href="/contact">
          <button className="px-5 py-2 bg-purple-800 rounded-xl border border-white text-white hover:bg-white hover:text-black transition">
            Contact
          </button>
        </Link>

        <Link href="/hobbies">
          <button className="px-5 py-2 bg-purple-800 rounded-xl border border-white text-white hover:bg-white hover:text-black transition">
            Hobbies
          </button>
        </Link>

        <Link href="/education">
          <button className="px-5 py-2 bg-purple-800 rounded-xl border border-white text-white hover:bg-white hover:text-black transition">
            Education
          </button>
        </Link>
      </div>
    </div>
  );
}
