
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Heart, DollarSign, Users, Target } from "lucide-react";

const Donate = () => {
  const [donationAmount, setDonationAmount] = useState("50");
  const [customAmount, setCustomAmount] = useState("");
  const [donationType, setDonationType] = useState("one-time");

  const predefinedAmounts = ["25", "50", "100", "250", "500"];

  return (
    <div className="container mx-auto py-8 px-4 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Support Our Mission</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Your donation directly supports our efforts to close the Black-White wealth gap 
          by 2040 through education, investment opportunities, and community empowerment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-6 w-6 text-red-500" />
                Make a Donation
              </CardTitle>
              <CardDescription>
                Choose your donation amount and help us build economic empowerment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-base font-medium">Donation Type</Label>
                <RadioGroup value={donationType} onValueChange={setDonationType} className="mt-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="one-time" id="one-time" />
                    <Label htmlFor="one-time">One-time donation</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="monthly" id="monthly" />
                    <Label htmlFor="monthly">Monthly recurring</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base font-medium">Donation Amount</Label>
                <div className="grid grid-cols-3 gap-3 mt-2 mb-4">
                  {predefinedAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant={donationAmount === amount ? "default" : "outline"}
                      onClick={() => {
                        setDonationAmount(amount);
                        setCustomAmount("");
                      }}
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor="custom">Custom amount: $</Label>
                  <Input
                    id="custom"
                    type="number"
                    placeholder="Enter amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setDonationAmount("");
                    }}
                    className="w-32"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  placeholder="Share why you're supporting our mission..."
                  className="mt-2"
                />
              </div>

              <Button className="w-full bg-green-600 hover:bg-green-700" size="lg">
                Donate ${customAmount || donationAmount || "0"}
                {donationType === "monthly" && "/month"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-green-600" />
                Impact of Your Donation
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="font-semibold text-green-800">$25</p>
                <p className="text-sm text-green-700">Funds one financial literacy workshop</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-semibold text-blue-800">$100</p>
                <p className="text-sm text-blue-700">Supports investment education for 10 families</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="font-semibold text-purple-800">$500</p>
                <p className="text-sm text-purple-700">Helps launch a community investment fund</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Recent Supporters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium">Anonymous</span>
                  <span className="text-green-600">$250</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Community Member</span>
                  <span className="text-green-600">$100</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Local Business</span>
                  <span className="text-green-600">$500</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Donate;
