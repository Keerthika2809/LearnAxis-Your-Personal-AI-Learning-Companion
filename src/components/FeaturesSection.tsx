import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, MessageCircle, Award, Clock, Shield } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: BookOpen,
      title: "Expert-Led Courses",
      description: "Learn from industry professionals with real-world experience",
      badge: "Popular",
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: Users,
      title: "Collaborative Learning",
      description: "Connect with peers and mentors in our learning community",
      badge: "New",
      color: "bg-green-500/10 text-green-600"
    },
    {
      icon: MessageCircle,
      title: "Live Mentoring",
      description: "Get personalized guidance from experienced mentors",
      badge: "Featured",
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      icon: Award,
      title: "Certifications",
      description: "Earn recognized certificates upon course completion",
      badge: null,
      color: "bg-orange-500/10 text-orange-600"
    },
    {
      icon: Clock,
      title: "Flexible Schedule",
      description: "Learn at your own pace with lifetime access",
      badge: null,
      color: "bg-pink-500/10 text-pink-600"
    },
    {
      icon: Shield,
      title: "Quality Assured",
      description: "All content is vetted by education professionals",
      badge: null,
      color: "bg-indigo-500/10 text-indigo-600"
    }
  ];

  return (
    <section className="py-20 bg-gradient-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose LearnAxis?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our platform is designed to provide the best learning experience with 
            cutting-edge features and expert support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-purple transition-all duration-300 transform hover:scale-105 bg-gradient-card border-primary/10"
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-lg ${feature.color}`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  {feature.badge && (
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      {feature.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;