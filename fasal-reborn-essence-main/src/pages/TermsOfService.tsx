import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl font-bold text-foreground mb-8">Terms of Service</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <p className="text-lg">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using Krishak-Saarathi's services, you accept and agree to be bound by these 
                Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Use of Services</h2>
              <p>
                You agree to use our services only for lawful purposes and in accordance with these Terms. 
                You are responsible for maintaining the confidentiality of your account credentials and for 
                all activities that occur under your account.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Service Availability</h2>
              <p>
                We strive to maintain service availability at all times, but we do not guarantee uninterrupted 
                access. We may modify, suspend, or discontinue any aspect of our services at any time.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. User Responsibilities</h2>
              <p>
                You are responsible for the accuracy of the information you provide and for all activities 
                conducted through your account. You agree not to misuse our services or help anyone else do so.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Intellectual Property</h2>
              <p>
                All content, features, and functionality of our services are owned by Wolkus Technology Solutions 
                Private Limited and are protected by intellectual property laws.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Limitation of Liability</h2>
              <p>
                We provide our services "as is" without warranties of any kind. We are not liable for any 
                damages arising from your use of our services, including but not limited to crop losses or 
                farming decisions made based on our recommendations.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Contact Information</h2>
              <p>
                For questions about these Terms of Service, please contact us at connect@wolkus.com
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfService;
