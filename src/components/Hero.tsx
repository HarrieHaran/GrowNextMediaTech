
import { ArrowRight, Code, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-gradient pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Launch Your Tech Career with{" "}
              <span className="gradient-text">Professional Internships</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              Join Grow Next Media Tech for hands-on experience in Web Development, 
              Digital Marketing, Social Media Marketing, and Python Programming. 
              Transform your skills into career opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90"
                onClick={() => scrollToSection('internships')}
              >
                Explore Internships
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => scrollToSection('services')}
              >
                View Our Services
              </Button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="flex-1 grid grid-cols-2 gap-6 max-w-lg">
            <div className="bg-card p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <Code className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">100+</h3>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">500+</h3>
              <p className="text-muted-foreground">Students Trained</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">95%</h3>
              <p className="text-muted-foreground">Success Rate</p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <ArrowRight className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">15-45</h3>
              <p className="text-muted-foreground">Days Duration</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
