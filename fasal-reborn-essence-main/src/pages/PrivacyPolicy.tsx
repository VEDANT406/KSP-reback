import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl font-bold text-foreground mb-8">Privacy Policy</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <p className="text-lg">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
              <p>
                We collect information that you provide directly to us, including when you create an account, 
                use our services, or communicate with us. This may include your name, email address, phone number, 
                farm location, and crop information.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to provide, maintain, and improve our services, to communicate 
                with you, to monitor and analyze trends and usage, and to personalize your experience with our platform.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Information Sharing</h2>
              <p>
                We do not sell your personal information. We may share your information with service providers who 
                assist us in operating our platform, conducting our business, or serving our users, subject to 
                confidentiality obligations.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Your Rights</h2>
              <p>
                You have the right to access, update, or delete your personal information. You may also have the 
                right to restrict or object to certain processing of your data. Contact us to exercise these rights.
              </p>
            </section>

            <section className="bg-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at connect@wolkus.com
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
