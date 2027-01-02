"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("");
  const [achievement, setAchievement] = useState("");
  const [petOrWish, setPetOrWish] = useState("");
  const [email, setEmail] = useState("");
  const [addCall, setAddCall] = useState(false);
  const [addSecondChild, setAddSecondChild] = useState(false);
  const [secondChildName, setSecondChildName] = useState("");
  const [secondChildAge, setSecondChildAge] = useState("");

  const basePrice = 19;
  const callPrice = 5;
  const secondChildPrice = 8;

  const totalPrice = basePrice + (addCall ? callPrice : 0) + (addSecondChild ? secondChildPrice : 0);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (submitted) {
      setError("Order already submitted. Please wait for redirect.");
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          childName,
          childAge,
          achievement,
          petOrWish,
          email,
          addCall,
          addSecondChild,
          secondChildName,
          secondChildAge,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create order");
      }

      setSubmitted(true);
      // Redirect to checkout
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <img src="/logo.svg" alt="Magic Birthday Videos" className="w-8 h-8" />
            <span className="font-bold text-purple-800 text-lg">Magic Birthday Videos</span>
          </Link>
          <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link href="/pricing" className="text-gray-700 hover:text-purple-600">Pricing</Link>
            <Link href="/about" className="text-gray-700 hover:text-purple-600">About</Link>
            <Link href="/contact" className="text-gray-700 hover:text-purple-600">Contact</Link>
            <a href="#order" className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full transition-colors">
              Order Now
            </a>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <div className="mb-8">
          <img src="/logo.svg" alt="Magic Birthday Videos" className="w-32 h-32 mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold text-purple-800 mb-4">
            Make Their Birthday Magical!
          </h1>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Personalized AI birthday videos with their name, age, and wishes - delivered in hours
          </p>
        </div>

        <a
          href="#order"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
        >
          Order Now
        </a>
      </section>

      {/* How it works */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-purple-800 mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-purple-600">
                1
              </div>
              <h3 className="font-bold text-lg mb-2">Tell Us About the Birthday Child</h3>
              <p className="text-gray-600">Name, age, and something special about them</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-purple-600">
                2
              </div>
              <h3 className="font-bold text-lg mb-2">We Create a Magical Message</h3>
              <p className="text-gray-600">AI creates a personalized birthday video just for them</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-purple-600">
                3
              </div>
              <h3 className="font-bold text-lg mb-2">Receive by Email</h3>
              <p className="text-gray-600">Downloadable video delivered in hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* Order Form */}
      <section id="order" className="py-16 bg-gradient-to-b from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold text-center text-purple-800 mb-8">
            Order Form
          </h2>
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
            {/* Child Name */}
            <div>
              <label className="block font-bold mb-2 text-gray-700">Birthday Child&apos;s Name *</label>
              <input
                type="text"
                required
                value={childName}
                onChange={(e) => setChildName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Emma"
              />
            </div>

            {/* Child Age */}
            <div>
              <label className="block font-bold mb-2 text-gray-700">Age *</label>
              <input
                type="number"
                required
                min="1"
                max="12"
                value={childAge}
                onChange={(e) => setChildAge(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="1-12"
              />
            </div>

            {/* Achievement */}
            <div>
              <label className="block font-bold mb-2 text-gray-700">
                Something Special About Them *
              </label>
              <textarea
                required
                value={achievement}
                onChange={(e) => setAchievement(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Loves dinosaurs, just learned to swim, favorite color is pink..."
              />
            </div>

            {/* Pet or Wish (Optional) */}
            <div>
              <label className="block font-bold mb-2 text-gray-700">
                Birthday Wish or Favorite Things (Optional)
              </label>
              <input
                type="text"
                value={petOrWish}
                onChange={(e) => setPetOrWish(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="e.g., Wants a puppy, loves LEGO, favorite toy is Teddy"
              />
            </div>

            {/* Add-on: Birthday Song */}
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={addCall}
                  onChange={(e) => setAddCall(e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <span className="ml-3 font-bold text-gray-700">
                  + Personalized Birthday Song (+${callPrice})
                </span>
              </label>
            </div>

            {/* Add-on: Second Child */}
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <label className="flex items-center cursor-pointer mb-2">
                <input
                  type="checkbox"
                  checked={addSecondChild}
                  onChange={(e) => setAddSecondChild(e.target.checked)}
                  className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <span className="ml-3 font-bold text-gray-700">
                  + Add Sibling/Friend to Same Video (+${secondChildPrice})
                </span>
              </label>
              {addSecondChild && (
                <div className="mt-4 space-y-3 pl-8">
                  <input
                    type="text"
                    required
                    value={secondChildName}
                    onChange={(e) => setSecondChildName(e.target.value)}
                    placeholder="Second child's name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="number"
                    required
                    min="1"
                    max="12"
                    value={secondChildAge}
                    onChange={(e) => setSecondChildAge(e.target.value)}
                    placeholder="Age"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block font-bold mb-2 text-gray-700">Parent Email *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>

            {/* Total Price */}
            <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-700">Total</span>
                <span className="text-3xl font-bold text-purple-600">${totalPrice} USD</span>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Processing..." : "Order Now"}
            </button>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl font-bold text-center text-purple-800 mb-8">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">How long until I receive the video?</h3>
              <p className="text-gray-600">Within a few hours after payment confirmation. We&apos;ll email you a download link as soon as your personalized video is ready.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">Do I need to upload a photo?</h3>
              <p className="text-gray-600">No! Just fill in the text details and we&apos;ll create the magic.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">What language is the video in?</h3>
              <p className="text-gray-600">English by default. Contact us for other languages.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">Can I request a specific character or theme?</h3>
              <p className="text-gray-600">Yes! Mention it in the &quot;Something Special&quot; field and we&apos;ll do our best to include it.</p>
            </div>
            <div className="border-b pb-4">
              <h3 className="font-bold text-lg mb-2">Refund policy?</h3>
              <p className="text-gray-600">Free redo or full refund if there are technical issues.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
