
import AuthHero from "@/components/auth/AuthHero";
import AuthBenefits from "@/components/auth/AuthBenefits";
import AuthStats from "@/components/auth/AuthStats";
import AuthForms from "@/components/auth/AuthForms";
import AuthQuickLinks from "@/components/auth/AuthQuickLinks";

const Auth = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AuthHero />

      <div className="container mx-auto max-w-6xl py-12 px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Benefits Section */}
          <div className="space-y-8">
            <AuthBenefits />
            <AuthStats />
          </div>

          {/* Auth Forms */}
          <div className="max-w-md mx-auto w-full">
            <AuthForms />
            <AuthQuickLinks />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
