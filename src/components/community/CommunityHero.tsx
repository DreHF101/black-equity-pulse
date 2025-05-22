
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const CommunityHero = () => {
  const [email, setEmail] = useState("");
  
  const handleJoinCommunity = (e: React.FormEvent) => {
    e.preventDefault();
    // This would typically connect to a backend API to register the user
    console.log("Joining community with email:", email);
    alert("Thanks for joining our community! Check your email for confirmation.");
    setEmail("");
  };
  
  return (
    <div className="bg-green-700 text-white rounded-lg p-8 mb-12">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-4xl font-bold mb-6">Join Our Financial Education Community</h1>
        <p className="text-xl mb-8">
          Connect with mentors, financial advisors, and fellow community members to share knowledge and support
          your financial journey.
        </p>
        <form onSubmit={handleJoinCommunity} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white text-black"
            required
          />
          <Button type="submit" className="bg-white text-green-700 hover:bg-gray-100">
            Join Community
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CommunityHero;
