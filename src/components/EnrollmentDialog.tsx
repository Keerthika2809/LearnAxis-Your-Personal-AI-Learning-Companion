import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { CreditCard, User, Mail, Phone, CheckCircle } from "lucide-react";

interface Course {
  id: number;
  title: string;
  price: string;
  instructor: string;
}

interface EnrollmentDialogProps {
  course: Course | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const EnrollmentDialog = ({ course, open, onOpenChange }: EnrollmentDialogProps) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState<'info' | 'payment' | 'success'>('info');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const isFree = course?.price === "Free" || course?.price === "$0";
  const priceValue = isFree ? 0 : parseFloat(course?.price?.replace('$', '') || '0');

  const handleSubmit = async () => {
    if (!user || !course) return;
    
    setLoading(true);
    
    try {
      const { error } = await supabase.from('enrollments').insert({
        user_id: user.id,
        course_id: course.id.toString(),
        course_title: course.title,
        payment_status: isFree ? 'free' : 'completed',
        amount: priceValue,
      });

      if (error) throw error;

      setStep('success');
      toast({
        title: "Enrollment Successful!",
        description: `You've been enrolled in ${course.title}`,
      });
    } catch (error: any) {
      toast({
        title: "Enrollment Failed",
        description: error.message || "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep('info');
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      cardNumber: '',
      expiry: '',
      cvv: '',
    });
    onOpenChange(false);
  };

  if (!course) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {step === 'info' && (
          <>
            <DialogHeader>
              <DialogTitle>Enroll in Course</DialogTitle>
              <DialogDescription>
                {course.title} by {course.instructor}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="fullName"
                    placeholder="John Doe"
                    className="pl-10"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="phone"
                    placeholder="+1 (555) 000-0000"
                    className="pl-10"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Course Price:</span>
                  <span className="text-xl font-bold text-primary">
                    {isFree ? "Free" : course.price}
                  </span>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handleClose}>Cancel</Button>
              <Button 
                variant="hero" 
                onClick={() => isFree ? handleSubmit() : setStep('payment')}
                disabled={!formData.fullName || !formData.email}
              >
                {isFree ? "Enroll Now" : "Continue to Payment"}
              </Button>
            </DialogFooter>
          </>
        )}

        {step === 'payment' && (
          <>
            <DialogHeader>
              <DialogTitle>Payment Details</DialogTitle>
              <DialogDescription>
                Enter your card information to complete enrollment
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Card Number</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    className="pl-10"
                    value={formData.cardNumber}
                    onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input
                    id="expiry"
                    placeholder="MM/YY"
                    value={formData.expiry}
                    onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={formData.cvv}
                    onChange={(e) => setFormData({ ...formData, cvv: e.target.value })}
                  />
                </div>
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total:</span>
                  <span className="text-xl font-bold text-primary">{course.price}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground text-center">
                This is a mock payment form. No real charges will be made.
              </p>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setStep('info')}>Back</Button>
              <Button 
                variant="hero" 
                onClick={handleSubmit}
                disabled={loading || !formData.cardNumber || !formData.expiry || !formData.cvv}
              >
                {loading ? "Processing..." : `Pay ${course.price}`}
              </Button>
            </DialogFooter>
          </>
        )}

        {step === 'success' && (
          <>
            <div className="py-8 text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <DialogTitle className="text-2xl">Enrollment Successful!</DialogTitle>
              <DialogDescription className="text-base">
                You've been enrolled in <strong>{course.title}</strong>. 
                Check your dashboard to start learning.
              </DialogDescription>
            </div>
            <DialogFooter>
              <Button variant="hero" className="w-full" onClick={handleClose}>
                Go to Dashboard
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
