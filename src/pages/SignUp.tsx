import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import AuthCard from "@/components/AuthCard";

const SignUp = () => {
  return (
    <div className="relative min-h-screen">
      <Navigation />
      <main className="pt-24 flex flex-col items-center justify-center px-4 gap-3">
        <div className="w-full max-w-md">
          <Link to="/">
            <Button variant="ghost" size="sm" className="text-white/80 hover:text-white">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
        <AuthCard defaultTab="signup" />
      </main>
      <Footer />
    </div>
  );
};

export default SignUp;
