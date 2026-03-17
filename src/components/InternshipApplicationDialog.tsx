
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

interface InternshipApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  internshipTitle?: string;
  user: any;
}

const InternshipApplicationDialog = ({ open, onOpenChange, internshipTitle, user }: InternshipApplicationDialogProps) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: user?.user_metadata?.full_name || "",
    email: user?.email || "",
    phone: "",
    mobile_number: "",
    internship_type: internshipTitle || "",
    experience_level: "",
    motivation: "",
    portfolio_url: "",
    degree: "",
    branch: "",
    college_name: "",
    internship_start_date: "",
    internship_end_date: "",
    internship_duration_days: 0,
  });

  // Calculate duration when start or end date changes
  useEffect(() => {
    if (formData.internship_start_date && formData.internship_end_date) {
      const startDate = new Date(formData.internship_start_date);
      const endDate = new Date(formData.internship_end_date);
      const timeDifference = endDate.getTime() - startDate.getTime();
      const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
      
      if (daysDifference > 0) {
        setFormData(prev => ({ ...prev, internship_duration_days: daysDifference }));
      } else {
        setFormData(prev => ({ ...prev, internship_duration_days: 0 }));
      }
    }
  }, [formData.internship_start_date, formData.internship_end_date]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('internship_applications')
        .insert([
          {
            ...formData,
            user_id: user.id,
            status: 'pending'
          }
        ]);

      if (error) {
        toast.error("Failed to submit application. Please try again.");
        console.error("Application error:", error);
      } else {
        toast.success("Application submitted successfully! We'll be in touch soon.");
        onOpenChange(false);
        setFormData({
          full_name: user?.user_metadata?.full_name || "",
          email: user?.email || "",
          phone: "",
          mobile_number: "",
          internship_type: "",
          experience_level: "",
          motivation: "",
          portfolio_url: "",
          degree: "",
          branch: "",
          college_name: "",
          internship_start_date: "",
          internship_end_date: "",
          internship_duration_days: 0,
        });
      }
    } catch (error) {
      toast.error("An unexpected error occurred");
      console.error("Unexpected error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Apply for Internship</DialogTitle>
          <DialogDescription>
            Fill out this form to apply for our internship program. We'll review your application and get back to you soon.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Personal Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name *</Label>
                <Input
                  id="full_name"
                  value={formData.full_name}
                  onChange={(e) => handleInputChange('full_name', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile_number">Mobile Number</Label>
                <Input
                  id="mobile_number"
                  type="tel"
                  value={formData.mobile_number}
                  onChange={(e) => handleInputChange('mobile_number', e.target.value)}
                  placeholder="Alternative mobile number"
                />
              </div>
            </div>
          </div>

          {/* Educational Information Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">Educational Information</h3>
            
            <div className="space-y-2">
              <Label htmlFor="college_name">College/University Name *</Label>
              <Input
                id="college_name"
                value={formData.college_name}
                onChange={(e) => handleInputChange('college_name', e.target.value)}
                placeholder="Enter your college or university name"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="degree">Degree *</Label>
                <Select value={formData.degree} onValueChange={(value) => handleInputChange('degree', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your degree" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BCA">BCA (Bachelor of Computer Applications)</SelectItem>
                    <SelectItem value="BSc IT">BSc IT (Bachelor of Science in Information Technology)</SelectItem>
                    <SelectItem value="BSc CS">BSc CS (Bachelor of Science in Computer Science)</SelectItem>
                    <SelectItem value="BE CS">BE CS (Bachelor of Engineering in Computer Science)</SelectItem>
                    <SelectItem value="BTech CS">BTech CS (Bachelor of Technology in Computer Science)</SelectItem>
                    <SelectItem value="BTech IT">BTech IT (Bachelor of Technology in Information Technology)</SelectItem>
                    <SelectItem value="MCA">MCA (Master of Computer Applications)</SelectItem>
                    <SelectItem value="MSc IT">MSc IT (Master of Science in Information Technology)</SelectItem>
                    <SelectItem value="MSc CS">MSc CS (Master of Science in Computer Science)</SelectItem>
                    <SelectItem value="ME CS">ME CS (Master of Engineering in Computer Science)</SelectItem>
                    <SelectItem value="MTech CS">MTech CS (Master of Technology in Computer Science)</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="branch">Branch/Specialization *</Label>
                <Input
                  id="branch"
                  value={formData.branch}
                  onChange={(e) => handleInputChange('branch', e.target.value)}
                  placeholder="e.g., Computer Science, Information Technology"
                  required
                />
              </div>
            </div>
          </div>

          {/* Internship Details Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground border-b pb-2">Internship Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="internship_type">Internship Program *</Label>
                <Select value={formData.internship_type} onValueChange={(value) => handleInputChange('internship_type', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select internship" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Web Development Internship">Web Development</SelectItem>
                    <SelectItem value="Digital Marketing Internship">Digital Marketing</SelectItem>
                    <SelectItem value="Social Media Marketing">Social Media Marketing</SelectItem>
                    <SelectItem value="Python Programming">Python Programming</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience_level">Experience Level *</Label>
                <Select value={formData.experience_level} onValueChange={(value) => handleInputChange('experience_level', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Internship Duration Section */}
            <div className="space-y-4">
              <h4 className="text-md font-medium text-foreground">Preferred Internship Duration</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="internship_start_date">Start Date</Label>
                  <Input
                    id="internship_start_date"
                    type="date"
                    value={formData.internship_start_date}
                    onChange={(e) => handleInputChange('internship_start_date', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="internship_end_date">End Date</Label>
                  <Input
                    id="internship_end_date"
                    type="date"
                    value={formData.internship_end_date}
                    onChange={(e) => handleInputChange('internship_end_date', e.target.value)}
                    min={formData.internship_start_date || new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="duration_display">Duration (Days)</Label>
                  <Input
                    id="duration_display"
                    value={formData.internship_duration_days > 0 ? `${formData.internship_duration_days} days` : ""}
                    readOnly
                    placeholder="Auto-calculated"
                    className="bg-gray-50"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="portfolio_url">Portfolio/GitHub URL</Label>
              <Input
                id="portfolio_url"
                type="url"
                value={formData.portfolio_url}
                onChange={(e) => handleInputChange('portfolio_url', e.target.value)}
                placeholder="https://your-portfolio.com or https://github.com/username"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="motivation">Why do you want to join this internship? *</Label>
              <Textarea
                id="motivation"
                value={formData.motivation}
                onChange={(e) => handleInputChange('motivation', e.target.value)}
                placeholder="Tell us about your motivation, career goals, and what you hope to learn from this internship..."
                rows={4}
                required
              />
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Submitting Application..." : "Submit Application"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InternshipApplicationDialog;
