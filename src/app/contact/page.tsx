"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    // In a real app you would POST to an API here.
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setMessage("");
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-green-800 text-white">
      <header className="w-full h-20 bg-purple-800 flex items-center px-6 lg:px-12">
        <Link href="/" className="inline-block">
          <span className="px-4 py-2 bg-purple-700 text-white rounded-full border border-white hover:bg-white hover:text-black transition-colors shadow-md text-sm lg:text-base">
            Back to Home
          </span>
        </Link>
      </header>
      <div className="max-w-7xl mx-auto pt-8 px-6 lg:px-20 py-12">
        <h1 className="text-7xl lg:text-8xl font-extrabold text-gray-300 uppercase tracking-wide pl-2 select-none">
          Contact
        </h1>

        <div className="mt-8 lg:mt-12 flex flex-col lg:flex-row gap-8 items-start">
          <form onSubmit={handleSubmit} className="w-full lg:w-1/2 bg-gray-900/60 rounded-2xl p-6 lg:p-8 text-gray-100 shadow-inner">
            <button type="button" className="mb-4 inline-block px-4 py-2 rounded-full border-2 border-white">Send Me a Message!</button>
            <p className="text-sm text-gray-200 mb-4">Do you have any questions? Feel free to contact me!</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm mb-2">First Name</label>
                <input value={firstName} onChange={(e) => setFirstName(e.target.value)} className="w-full p-3 rounded-lg text-black bg-gray-300" placeholder="Enter your First Name" />
              </div>
              <div>
                <label className="block text-sm mb-2">Last Name</label>
                <input value={lastName} onChange={(e) => setLastName(e.target.value)} className="w-full p-3 rounded-lg text-black bg-gray-300" placeholder="Enter your Last Name" />
              </div>
              <div>
                <label className="block text-sm mb-2">Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 rounded-lg text-black bg-gray-300" placeholder="Enter your Email" />
              </div>
              <div>
                <label className="block text-sm mb-2">Contact Number</label>
                <input value={contact} onChange={(e) => setContact(e.target.value)} className="w-full p-3 rounded-lg text-black bg-gray-300" placeholder="Enter your Contact Number" />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm mb-2">Message</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Enter your Message" className="w-full p-3 rounded-lg h-40 text-black resize-none bg-gray-300" />
            </div>

            <div className="mt-6 flex justify-end">
              <button type="submit" disabled={!message.trim()} className={`px-6 py-3 rounded-full bg-gray-200 text-black font-semibold ${!message.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white'}`}>
                Send a Message!
              </button>
            </div>
          </form>

          <aside className="w-full lg:w-1/2 bg-gray-900/60 rounded-2xl p-6 lg:p-8 text-gray-100 shadow-inner">
            <div className="mb-4">
              <label className="block text-sm mb-2">Name</label>
              <div className="p-3 rounded-lg bg-gray-300 text-black">Paul Ivan P. Pantua</div>
            </div>
            <div className="mb-4">
              <label className="block text-sm mb-2">Email</label>
              <div className="p-3 rounded-lg bg-gray-300 text-black">ppantua@gbox.ncf.edu.ph</div>
            </div>
            <div>
              <label className="block text-sm mb-2">Contact Number</label>
              <div className="p-3 rounded-lg bg-gray-300 text-black">09308130404</div>
            </div>
          </aside>
        </div>

        {sent && (
          <div className="fixed bottom-8 right-8 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50">
            Message sent
          </div>
        )}
      </div>
    </div>
  );
}
