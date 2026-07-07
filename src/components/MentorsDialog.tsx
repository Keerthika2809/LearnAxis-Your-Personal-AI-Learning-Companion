import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Star, MapPin, Search } from "lucide-react";

const allMentors = [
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
  },
  {
    id: 5,
    name: "Jessica Lee",
    title: "Data Scientist",
    company: "Netflix",
    expertise: ["Python", "SQL", "Data Visualization"],
    rating: 4.8,
    sessions: 112,
    location: "Los Angeles, CA",
    hourlyRate: "$140",
  },
  {
    id: 6,
    name: "David Kim",
    title: "Mobile Developer",
    company: "Meta",
    expertise: ["React Native", "iOS", "Android"],
    rating: 4.9,
    sessions: 78,
    location: "Menlo Park, CA",
    hourlyRate: "$170",
  },
  {
    id: 7,
    name: "Amanda Foster",
    title: "Product Manager",
    company: "Spotify",
    expertise: ["Product Strategy", "Agile", "User Research"],
    rating: 4.7,
    sessions: 65,
    location: "New York, NY",
    hourlyRate: "$130",
  },
  {
    id: 8,
    name: "Robert Wilson",
    title: "Security Engineer",
    company: "Cloudflare",
    expertise: ["Security", "Cryptography", "Networking"],
    rating: 4.8,
    sessions: 54,
    location: "Austin, TX",
    hourlyRate: "$190",
  },
];

interface MentorsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const MentorsDialog = ({ open, onOpenChange }: MentorsDialogProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredMentors = allMentors.filter(
    (mentor) =>
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.expertise.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      ) ||
      mentor.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Explore All Mentors</DialogTitle>
          <DialogDescription>
            Find the perfect mentor for your learning journey
          </DialogDescription>
        </DialogHeader>
        
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, skill, or company..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {filteredMentors.map((mentor) => (
            <Card key={mentor.id} className="hover:shadow-card transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary text-white font-bold">
                        {mentor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{mentor.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        {mentor.title} at {mentor.company}
                      </p>
                      <div className="flex items-center space-x-2 mt-1">
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-xs">{mentor.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{mentor.sessions} sessions</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-primary">{mentor.hourlyRate}/hr</span>
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{mentor.location}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mt-3">
                  {mentor.expertise.map((skill, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs bg-primary/10 text-primary">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <div className="mt-3 flex justify-end">
                  <Button variant="hero" size="sm">
                    Book Session
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {filteredMentors.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No mentors found matching "{searchQuery}"
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
