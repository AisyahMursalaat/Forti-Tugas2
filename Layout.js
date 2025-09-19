import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  BookOpen,
  Library,
  Plus,
  Search,
  BookMarked,
  Settings,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navigationItems = [
    {
      title: "My Library",
      url: createPageUrl("Home"),
      icon: Library,
      description: "Browse your collection",
    },
    {
      title: "Add Book",
      url: createPageUrl("AddBook"),
      icon: Plus,
      description: "Add new books",
    },
    {
      title: "Categories",
      url: createPageUrl("Categories"),
      icon: BookMarked,
      description: "Browse by category",
    },
  ];

  const isActivePage = (url) => {
    return location.pathname === url;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-cream-50 to-amber-50">
      <style>{`
        :root {
          --navy: #1e293b;
          --gold: #f59e0b;
          --cream: #fefce8;
          --sage: #84cc16;
        }
        
        * {
          scroll-behavior: smooth;
        }
        
        .book-shadow {
          box-shadow: 0 4px 20px rgba(30, 41, 59, 0.15);
        }
        
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hover-lift:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(30, 41, 59, 0.2);
        }
        
        .glass-effect {
          backdrop-filter: blur(12px);
          background: rgba(255, 255, 255, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .nav-link {
          position: relative;
          overflow: hidden;
        }
        
        .nav-link::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.4), transparent);
          transition: left 0.5s;
        }
        
        .nav-link:hover::before {
          left: 100%;
        }
      `}</style>

      {/* Header */}
      <header className="sticky top-0 z-50 glass-effect border-b border-slate-200/50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link
              to={createPageUrl("Home")}
              className="flex items-center space-x-3 group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  BookVault
                </h1>
                <p className="text-xs text-slate-500">Personal Library</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className={`nav-link px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    isActivePage(item.url)
                      ? "bg-amber-100 text-amber-800 shadow-sm"
                      : "text-slate-600 hover:text-slate-800 hover:bg-white/50"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden transition-all duration-300 ease-in-out ${
              isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            } overflow-hidden`}
          >
            <div className="py-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.url}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActivePage(item.url)
                      ? "bg-amber-100 text-amber-800"
                      : "text-slate-600 hover:text-slate-800 hover:bg-white/50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <div>
                    <div>{item.title}</div>
                    <div className="text-xs text-slate-500">
                      {item.description}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <section>
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                BookVault
              </h3>
              <p className="text-sm leading-relaxed">
                Your personal digital library for organizing, tracking, and
                discovering your next favorite read. Built with modern web
                technologies.
              </p>
            </section>

            <section>
              <h4 className="font-semibold text-white mb-4">Features</h4>
              <ul className="space-y-2 text-sm">
                <li>📚 Organize your collection</li>
                <li>⭐ Rate and review books</li>
                <li>📖 Track reading progress</li>
                <li>🔍 Smart search and filtering</li>
              </ul>
            </section>

            <section>
              <h4 className="font-semibold text-white mb-4">Technologies</h4>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-slate-800 px-2 py-1 rounded">
                  HTML5 Semantic
                </span>
                <span className="bg-slate-800 px-2 py-1 rounded">
                  CSS3 Grid
                </span>
                <span className="bg-slate-800 px-2 py-1 rounded">Flexbox</span>
                <span className="bg-slate-800 px-2 py-1 rounded">
                  Animations
                </span>
                <span className="bg-slate-800 px-2 py-1 rounded">
                  Responsive
                </span>
              </div>
            </section>
          </div>

          <hr className="border-slate-800 my-8" />

          <div className="text-center">
            <p className="text-sm">
              &copy; 2024 BookVault. Crafted with modern web standards and best
              practices.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
