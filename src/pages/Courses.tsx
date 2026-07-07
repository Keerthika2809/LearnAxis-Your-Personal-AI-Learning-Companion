import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Star, Clock, Users, BookOpen } from "lucide-react";
import { EnrollmentDialog } from "@/components/EnrollmentDialog";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import coursePlaceholder from "@/assets/course-placeholder.jpg";

const Courses = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const courses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Sarah Johnson",
      image: coursePlaceholder,
      rating: 4.8,
      students: 1234,
      duration: "40 hours",
      price: "$99",
      level: "Beginner",
      category: "Web Development"
    },
    {
      id: 2,
      title: "Advanced React with TypeScript",
      instructor: "Michael Chen",
      image: coursePlaceholder,
      rating: 4.9,
      students: 856,
      duration: "25 hours",
      price: "$129",
      level: "Advanced",
      category: "Frontend"
    },
    {
      id: 3,
      title: "Data Science Fundamentals",
      instructor: "Dr. Emily Watson",
      image: coursePlaceholder,
      rating: 4.7,
      students: 2341,
      duration: "35 hours",
      price: "$149",
      level: "Intermediate",
      category: "Data Science"
    },
    {
      id: 4,
      title: "UI/UX Design Masterclass",
      instructor: "Alex Rodriguez",
      image: coursePlaceholder,
      rating: 4.8,
      students: 1876,
      duration: "30 hours",
      price: "$119",
      level: "Beginner",
      category: "Design"
    },
    {
      id: 5,
      title: "Machine Learning Essentials",
      instructor: "Prof. David Kim",
      image: coursePlaceholder,
      rating: 4.9,
      students: 1543,
      duration: "45 hours",
      price: "$179",
      level: "Advanced",
      category: "AI/ML"
    },
    {
      id: 6,
      title: "Mobile App Development",
      instructor: "Lisa Park",
      image: coursePlaceholder,
      rating: 4.6,
      students: 987,
      duration: "38 hours",
      price: "$139",
      level: "Intermediate",
      category: "Mobile"
    },
    {
      id: 7,
      title: "Introduction to Programming",
      instructor: "Tom Wilson",
      image: coursePlaceholder,
      rating: 4.5,
      students: 3200,
      duration: "20 hours",
      price: "Free",
      level: "Beginner",
      category: "Web Development"
    },
    {
      id: 8,
      title: "HTML & CSS Basics",
      instructor: "Jane Smith",
      image: coursePlaceholder,
      rating: 4.6,
      students: 4500,
      duration: "15 hours",
      price: "Free",
      level: "Beginner",
      category: "Frontend"
    }
  ];

  const categories = ["All", "Web Development", "Frontend", "Data Science", "Design", "AI/ML", "Mobile"];
  const levels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All Levels");
  const [sortBy, setSortBy] = useState("popularity");
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);
  const [enrollDialogOpen, setEnrollDialogOpen] = useState(false);

  const filteredCourses = useMemo(() => {
    let result = courses.filter((course) => {
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
      const matchesLevel = selectedLevel === "All Levels" || course.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });

    // Sort
    switch (sortBy) {
      case "rating":
        result = result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result = result.sort((a, b) => b.id - a.id);
        break;
      case "price-low":
        result = result.sort((a, b) => {
          const priceA = a.price === "Free" ? 0 : parseFloat(a.price.replace('$', ''));
          const priceB = b.price === "Free" ? 0 : parseFloat(b.price.replace('$', ''));
          return priceA - priceB;
        });
        break;
      case "price-high":
        result = result.sort((a, b) => {
          const priceA = a.price === "Free" ? 0 : parseFloat(a.price.replace('$', ''));
          const priceB = b.price === "Free" ? 0 : parseFloat(b.price.replace('$', ''));
          return priceB - priceA;
        });
        break;
      default: // popularity
        result = result.sort((a, b) => b.students - a.students);
    }

    return result;
  }, [courses, searchQuery, selectedCategory, selectedLevel, sortBy]);

  const handleEnrollClick = (course: typeof courses[0]) => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to enroll in courses.",
        variant: "destructive",
      });
      navigate("/signin");
      return;
    }
    setSelectedCourse(course);
    setEnrollDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-card">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Discover Amazing Courses
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Learn from industry experts and advance your career with our comprehensive course library
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto bg-white rounded-lg p-2 shadow-purple">
            <div className="flex items-center">
              <Search className="h-5 w-5 text-muted-foreground ml-3" />
              <Input
                placeholder="Search for courses..."
                className="border-0 focus:ring-0 text-foreground"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button variant="hero" className="shrink-0">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">Filters:</span>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                {levels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popularity">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No courses found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <Card key={course.id} className="group hover:shadow-purple transition-all duration-300 transform hover:scale-105 bg-white border-primary/10">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 left-4 bg-primary">
                      {course.level}
                    </Badge>
                    {course.price === "Free" && (
                      <Badge className="absolute top-4 right-4 bg-green-500">
                        Free
                      </Badge>
                    )}
                  </div>
                  
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {course.category}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{course.rating}</span>
                      </div>
                    </div>
                    
                    <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                      {course.title}
                    </CardTitle>
                    
                    <CardDescription>
                      by {course.instructor}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">{course.price}</span>
                      <Button variant="hero" size="sm" onClick={() => handleEnrollClick(course)}>
                        <BookOpen className="h-4 w-4 mr-2" />
                        Enroll Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <EnrollmentDialog
        course={selectedCourse}
        open={enrollDialogOpen}
        onOpenChange={setEnrollDialogOpen}
      />
    </div>
  );
};

export default Courses;
