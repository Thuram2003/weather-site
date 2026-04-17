export function Footer() {
  return (
    <footer className="sticky bottom-0 glass-strong backdrop-blur-xl border-t border-white/30 mt-auto z-50">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-secondary font-medium text-shadow-sm">
            © {new Date().getFullYear()} WeatherApp. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <a
              href="#"
              className="text-sm text-secondary hover:text-primary transition-colors font-medium text-shadow-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-secondary hover:text-primary transition-colors font-medium text-shadow-sm"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-sm text-secondary hover:text-primary transition-colors font-medium text-shadow-sm"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
