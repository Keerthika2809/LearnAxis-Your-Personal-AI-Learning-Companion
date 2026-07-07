import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Calendar, MessageCircle, Video, Users } from "lucide-react";
import { MentorsDialog } from "@/components/MentorsDialog";

const Mentoring = () => {
  const [mentorsDialogOpen, setMentorsDialogOpen] = useState(false);

  const mentors = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Senior Full Stack Developer",
      company: "Google",
      expertise: ["React", "Node.js", "Python"],
      rating: 4.9,
      sessions: 127,
      location: "San Francisco, CA",
      hourlyRate: "$150",
      avatar: "/placeholder.svg",
      specialties: ["Career Guidance", "Technical Interview Prep", "System Design"]
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "AI/ML Engineer",
      company: "Microsoft",
      expertise: ["Machine Learning", "TensorFlow", "Python"],
      rating: 4.8,
      sessions: 89,
      location: "Seattle, WA",
      hourlyRate: "$180",
      avatar: "/placeholder.svg",
      specialties: ["AI Strategy", "Data Science", "Research Methodology"]
    },
    {
      id: 3,
      name: "Emily Watson",
      title: "UX Design Lead",
      company: "Apple",
      expertise: ["UI/UX", "Figma", "Design Systems"],
      rating: 4.9,
      sessions: 156,
      location: "Cupertino, CA",
      hourlyRate: "$120",
      avatar: "/placeholder.svg",
      specialties: ["Design Strategy", "User Research", "Product Design"]
    },
    {
      id: 4,
      name: "Alex Rodriguez",
      title: "DevOps Engineer",
      company: "Amazon",
      expertise: ["AWS", "Docker", "Kubernetes"],
      rating: 4.7,
      sessions: 98,
      location: "Austin, TX",
      hourlyRate: "$160",
      avatar: "/placeholder.svg",
      specialties: ["Cloud Architecture", "CI/CD", "Infrastructure"]
    }
  ];

  const mentorshipPrograms = [
    {
      title: "1-on-1 Mentoring",
      description: "Personalized guidance from industry experts",
      icon: MessageCircle,
      features: ["Custom learning path", "Weekly sessions", "Direct communication", "Project reviews"]
    },
    {
      title: "Group Mentoring",
      description: "Learn with peers in small groups",
      icon: Users,
      features: ["4-6 students per group", "Collaborative learning", "Peer networking", "Cost-effective"]
    },
    {
      title: "Video Sessions",
      description: "Face-to-face interaction with mentors",
      icon: Video,
      features: ["Screen sharing", "Code reviews", "Live problem solving", "Recording available"]
    },
    {
      title: "Career Coaching",
      description: "Get guidance for your career advancement",
      icon: Calendar,
      features: ["Resume review", "Interview prep", "Salary negotiation", "Career planning"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Connect with Expert Mentors
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get personalized guidance from industry professionals and accelerate your learning journey
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="premium" size="xl" onClick={() => setMentorsDialogOpen(true)}>
              Find a Mentor
            </Button>
            <Button variant="learn" size="xl">
              Become a Mentor
            </Button>
          </div>
        </div>
      </section>

      {/* Mentorship Programs */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Mentorship Programs
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the mentorship style that works best for your learning goals and schedule
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mentorshipPrograms.map((program, index) => (
              <Card key={index} className="group hover:shadow-purple transition-all duration-300 transform hover:scale-105 bg-white border-primary/10">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 p-3 bg-gradient-primary rounded-lg w-fit">
                    <program.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {program.title}
                  </CardTitle>
                  <CardDescription className="text-base">
                    {program.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3 shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Mentors */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Mentors
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Learn from experienced professionals working at top companies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mentors.map((mentor) => (
              <Card key={mentor.id} className="group hover:shadow-purple transition-all duration-300 bg-gradient-card border-primary/10">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={mentor.avatar} alt={mentor.name} />
                        <AvatarFallback className="bg-primary text-white text-lg font-bold">
                          {mentor.name === "Sarah Johnson" ? "SJ" : mentor.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {mentor.name}
                        </CardTitle>
                        <CardDescription className="text-base font-medium">
                          {mentor.title}
                        </CardDescription>
                        <p className="text-sm text-muted-foreground">{mentor.company}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{mentor.rating}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{mentor.sessions} sessions</p>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {mentor.expertise.map((skill, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-primary/10 text-primary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {mentor.specialties.map((specialty, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{mentor.location}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-lg font-bold text-primary">{mentor.hourlyRate}/hr</span>
                      <Button variant="hero" size="sm">
                        Book Session
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="learn" size="lg" onClick={() => setMentorsDialogOpen(true)}>
              View All Mentors
            </Button>
          </div>
        </div>
      </section>

      <MentorsDialog open={mentorsDialogOpen} onOpenChange={setMentorsDialogOpen} />
    </div>
  );
};

export default Mentoring;
