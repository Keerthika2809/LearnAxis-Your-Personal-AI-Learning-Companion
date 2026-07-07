import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Target, 
  Calendar, 
  MessageCircle,
  Play,
  CheckCircle,
  Star
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    }
  }, [user, loading, navigate]);

  const enrolledCourses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      progress: 65,
      totalLessons: 45,
      completedLessons: 29,
      instructor: "Sarah Johnson",
      nextLesson: "Building REST APIs",
      timeSpent: "28 hours"
    },
    {
      id: 2,
      title: "Advanced React with TypeScript",
      progress: 40,
      totalLessons: 30,
      completedLessons: 12,
      instructor: "Michael Chen",
      nextLesson: "Custom Hooks",
      timeSpent: "15 hours"
    },
    {
      id: 3,
      title: "UI/UX Design Masterclass",
      progress: 85,
      totalLessons: 25,
      completedLessons: 21,
      instructor: "Alex Rodriguez",
      nextLesson: "Design System Creation",
      timeSpent: "32 hours"
    }
  ];

  const achievements = [
    { icon: Trophy, title: "Course Completion", description: "Completed first course", earned: true },
    { icon: Target, title: "Goal Achiever", description: "Met weekly learning goal", earned: true },
    { icon: Star, title: "Top Performer", description: "Scored 95%+ on quiz", earned: true },
    { icon: MessageCircle, title: "Community Helper", description: "Helped 10 students", earned: false }
  ];

  const upcomingMentoring = [
    {
      mentor: "Dr. Emily Watson",
      topic: "Data Science Career Path",
      date: "Tomorrow",
      time: "2:00 PM",
      type: "Video Call"
    },
    {
      mentor: "Alex Rodriguez",
      topic: "Portfolio Review",
      date: "Friday",
      time: "4:30 PM", 
      type: "1-on-1 Session"
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-card flex items-center justify-center">
        <div className="text-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const userName = user.user_metadata?.full_name?.split(' ')[0] || user.email?.split('@')[0] || 'User';

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">Continue your learning journey and track your progress</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-primary text-white border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm">Courses Enrolled</p>
                  <p className="text-3xl font-bold">3</p>
                </div>
                <BookOpen className="h-8 w-8 text-white/80" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-primary/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Hours Learned</p>
                  <p className="text-3xl font-bold text-primary">75</p>
                </div>
                <Clock className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-primary/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Achievements</p>
                  <p className="text-3xl font-bold text-primary">8</p>
                </div>
                <Trophy className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-primary/10">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Streak Days</p>
                  <p className="text-3xl font-bold text-primary">12</p>
                </div>
                <Target className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <Card className="bg-white border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Play className="h-5 w-5 mr-2 text-primary" />
                  Continue Learning
                </CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="p-4 border border-border rounded-lg hover:shadow-card transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-2">{course.title}</h3>
                        <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                      </div>
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        {course.progress}% Complete
                      </Badge>
                    </div>
                    
                    <Progress value={course.progress} className="mb-4" />
                    
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <span>{course.completedLessons} of {course.totalLessons} lessons completed</span>
                      <span>{course.timeSpent} total</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Next: {course.nextLesson}</p>
                      </div>
                      <Button variant="hero" size="sm">
                        Continue
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="bg-white border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="h-5 w-5 mr-2 text-primary" />
                  Achievements
                </CardTitle>
                <CardDescription>Your learning milestones</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index}
                      className={`p-4 rounded-lg border ${
                        achievement.earned 
                          ? 'border-primary/20 bg-primary/5' 
                          : 'border-border bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center mb-2">
                        <achievement.icon 
                          className={`h-6 w-6 mr-2 ${
                            achievement.earned ? 'text-primary' : 'text-muted-foreground'
                          }`} 
                        />
                        {achievement.earned && (
                          <CheckCircle className="h-4 w-4 text-green-600 ml-auto" />
                        )}
                      </div>
                      <h4 className={`font-medium ${achievement.earned ? 'text-primary' : 'text-muted-foreground'}`}>
                        {achievement.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Mentoring */}
            <Card className="bg-white border-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2 text-primary" />
                  Upcoming Sessions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingMentoring.map((session, index) => (
                  <div 
                    key={index} 
                    className="p-3 border border-border rounded-lg cursor-pointer hover:shadow-card transition-shadow"
                    onClick={() => navigate("/mentoring")}
                  >
                    <div className="flex items-start space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-primary text-white text-sm">
                          {session.mentor.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{session.mentor}</p>
                        <p className="text-sm text-muted-foreground truncate">{session.topic}</p>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant="outline" className="text-xs">{session.type}</Badge>
                          <span className="text-xs text-muted-foreground">{session.date} at {session.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                <Button 
                  variant="learn" 
                  className="w-full" 
                  size="sm"
                  onClick={() => navigate("/mentoring")}
                >
                  Schedule New Session
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white border-primary/10">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="hero" 
                  className="w-full justify-start"
                  onClick={() => navigate("/courses")}
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Browse Courses
                </Button>
                <Button 
                  variant="learn" 
                  className="w-full justify-start"
                  onClick={() => navigate("/mentoring")}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Find a Mentor
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Trophy className="h-4 w-4 mr-2" />
                  View Certificates
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
