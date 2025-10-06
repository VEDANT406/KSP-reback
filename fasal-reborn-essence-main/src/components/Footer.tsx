import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-secondary/30 py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Download App */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Download Krishak-Saarathi App</h3>
            <div className="flex flex-col gap-3">
              <a 
                href="https://apps.apple.com/us/app/fasal/id1308347825"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img 
                  src="https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/675fca3d1a27293d9dd6abe8_app-store.png" 
                  alt="Download on App Store"
                  className="h-10 hover:opacity-80 transition-opacity"
                />
              </a>
              <a 
                href="https://play.google.com/store/apps/details?id=com.wolkus.fasalapp&hl=en-IN"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img 
                  src="https://cdn.prod.website-files.com/674dc48bfa4ee613e325ea66/677261751b68d7082365cf0f_play.png" 
                  alt="Get it on Google Play"
                  className="h-10 hover:opacity-80 transition-opacity"
                />
              </a>
            </div>
          </div>

          {/* Socials */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Socials</h3>
            <div className="flex flex-col gap-3">
              <a 
                href="https://www.linkedin.com/company/krishak-saarathi/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <img 
                  src="https://cdn.prod.website-files.com/674dc48bfa4ee613e325eb48/6791e2f3117669707115f8d3_linkedin.png" 
                  alt="LinkedIn"
                  className="w-6 h-6"
                />
                LinkedIn
              </a>
              <a 
                href="https://www.facebook.com/KrishakSaarathi/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <img 
                  src="https://cdn.prod.website-files.com/674dc48bfa4ee613e325eb48/6791dd57f34b0d79f63a8956_facebook%20(1).png" 
                  alt="Facebook"
                  className="w-6 h-6"
                />
                Facebook
              </a>
              <a 
                href="https://www.youtube.com/channel/UC1tfdmsgwvwBA2BDTxLRwdQ/posts"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <img 
                  src="https://cdn.prod.website-files.com/674dc48bfa4ee613e325eb48/6791e313d713b45da6fca630_youtube.png" 
                  alt="YouTube"
                  className="w-6 h-6"
                />
                YouTube
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <Link to="/our-story" className="text-muted-foreground hover:text-primary transition-colors">
                Our Story
              </Link>
              <Link to="/testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                Testimonials
              </Link>
              <Link to="/life-at-krishak-saarathi" className="text-muted-foreground hover:text-primary transition-colors">
                Life at Krishak-Saarathi
              </Link>
              <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                Connect with Us
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Legal</h3>
            <div className="flex flex-col gap-2">
              <Link to="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy policy
              </Link>
              <Link to="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>© 2021 Wolkus Technology Solutions Private Limited</p>
        </div>
      </div>
    </footer>
  );
};
