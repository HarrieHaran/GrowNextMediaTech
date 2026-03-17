
import { useState } from "react";
import { Calendar, Clock, Award, BookOpen } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import InternshipApplicationDialog from "./InternshipApplicationDialog";
import AuthDialog from "./AuthDialog";
import { useAuth } from "@/hooks/useAuth";

const Internships = () => {
  const [applicationDialogOpen, setApplicationDialogOpen] = useState(false);
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState("");
  const { user } = useAuth();

  const programs = [
    {
      title: "Web Development Internship",
      duration: "30-45 Days",
      level: "Beginner to Advanced",
      description: "Master modern web development with hands-on projects in HTML, CSS, JavaScript, React, and Node.js.",
      skills: ["HTML5 & CSS3", "JavaScript ES6+", "React.js", "Node.js", "Database Management"],
      icon: BookOpen
    },
    {
      title: "Digital Marketing Internship", 
      duration: "25-35 Days",
      level: "Beginner Friendly",
      description: "Learn comprehensive digital marketing strategies including SEO, SEM, content marketing, and analytics.",
      skills: ["SEO Optimization", "Google Ads", "Content Strategy", "Analytics", "Email Marketing"],
      icon: Award
    },
    {
      title: "Social Media Marketing",
      duration: "20-30 Days", 
      level: "All Levels",
      description: "Become a social media expert with practical experience in content creation and community management.",
      skills: ["Content Creation", "Social Media Strategy", "Community Management", "Paid Advertising", "Influencer Marketing"],
      icon: Clock
    },
    {
      title: "Python Programming",
      duration: "35-45 Days",
      level: "Beginner to Intermediate", 
      description: "Dive deep into Python programming with real-world projects in automation, data analysis, and web development.",
      skills: ["Python Basics", "Data Structures", "Web Scraping", "Automation", "Data Analysis"],
      icon: Calendar
    }
  ];

  const handleApplyClick = (internshipTitle: string) => {
    if (user) {
      setSelectedInternship(internshipTitle);
      setApplicationDialogOpen(true);
    } else {
      setAuthDialogOpen(true);
    }
  };

  return (
    <section id="internships" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Professional <span className="gradient-text">Internship Programs</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Gain practical experience and industry-relevant skills with our comprehensive internship programs 
            designed to launch your tech career.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {programs.map((program, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <program.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="mb-2">{program.duration}</Badge>
                    <p className="text-sm text-muted-foreground">{program.level}</p>
                  </div>
                </div>
                <CardTitle className="text-xl mb-2">{program.title}</CardTitle>
                <CardDescription>{program.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide">Skills You'll Learn:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={() => handleApplyClick(program.title)}
                >
                  Apply Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Program Benefits */}
        <div className="bg-card p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold text-center mb-8">Why Choose Our Internships?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Industry Certification</h4>
              <p className="text-sm text-muted-foreground">Get certified completion certificates recognized by industry professionals.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Hands-on Projects</h4>
              <p className="text-sm text-muted-foreground">Work on real-world projects that you can showcase in your portfolio.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">Flexible Duration</h4>
              <p className="text-sm text-muted-foreground">Choose from 15 to 45-day programs based on your schedule and goals.</p>
            </div>
          </div>
        </div>
      </div>

      <InternshipApplicationDialog 
        open={applicationDialogOpen} 
        onOpenChange={setApplicationDialogOpen}
        internshipTitle={selectedInternship}
        user={user}
      />
      
      <AuthDialog open={authDialogOpen} onOpenChange={setAuthDialogOpen} />
    </section>
  );
};

export default Internships;
