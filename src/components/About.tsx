
import { Target, Users, Award, TrendingUp } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, number: "500+", label: "Students Trained" },
    { icon: Award, number: "100+", label: "Projects Completed" },
    { icon: TrendingUp, number: "95%", label: "Success Rate" },
    { icon: Target, number: "4", label: "Core Services" }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="gradient-text">Grow Next Media Tech</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Located in the heart of Cuddalore, Tamil Nadu, Grow Next Media Tech is a leading 
              technology education and service provider dedicated to bridging the gap between 
              academic learning and industry requirements.
            </p>
            <p className="text-muted-foreground mb-8">
              We specialize in providing comprehensive internship programs and professional services 
              in web development, digital marketing, social media marketing, and Python programming. 
              Our mission is to empower the next generation of tech professionals with practical 
              skills and real-world experience.
            </p>
            
            {/* Mission & Vision */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Our Mission</h3>
                <p className="text-muted-foreground">
                  To provide industry-relevant training and professional services that empower 
                  individuals and businesses to succeed in the digital landscape.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-primary">Our Vision</h3>
                <p className="text-muted-foreground">
                  To be the premier technology education and service provider in Tamil Nadu, 
                  known for excellence, innovation, and student success.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="bg-card p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-3xl font-bold mb-2 gradient-text">{stat.number}</h3>
                <p className="text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Company Values */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="text-2xl font-bold text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Excellence</h4>
              <p className="text-muted-foreground">
                We strive for excellence in everything we do, from our training programs to our service delivery.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Student-Centric</h4>
              <p className="text-muted-foreground">
                Our students' success is our priority. We provide personalized attention and support to ensure their growth.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="h-10 w-10 text-primary" />
              </div>
              <h4 className="text-xl font-semibold mb-3">Innovation</h4>
              <p className="text-muted-foreground">
                We stay ahead of industry trends and continuously update our curriculum to match current market demands.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
