import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { SectionHeading } from '@/components/ui/section-heading';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Briefcase, Building, Clock, MapPin, Calendar, FileText, 
  User, CheckCircle, Loader2
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ResumeUploader from '@/components/resume/ResumeUploader';
import { calculateMatchScore, demoStore } from '@/lib/demo-data';


const JobApplication = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { jobId } = useParams();
  const jobData = demoStore.getJob(jobId);
  const [activeTab, setActiveTab] = useState('job-details');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resumeName, setResumeName] = useState<string | null>(() => demoStore.getResumes()[0]?.name ?? null);
  const [coverLetter, setCoverLetter] = useState('');
  const [workExperience, setWorkExperience] = useState('');
  const [referralSource, setReferralSource] = useState('');
  const [submitted, setSubmitted] = useState(() =>
    demoStore.getApplications().some((application) => application.jobId === jobId),
  );

  if (!jobData) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <FileText className="mx-auto mb-4 h-14 w-14 text-gray-300" />
          <h1 className="mb-2 text-3xl font-bold">Job not found</h1>
          <p className="mb-6 text-gray-600">This sample listing may have been removed, or the link is incorrect.</p>
          <Button onClick={() => navigate('/find-jobs')}>Back to job search</Button>
        </div>
      </Layout>
    );
  }

  const match = calculateMatchScore(jobData, `${coverLetter} ${workExperience}`);
  const applicationScore = match.score;
  const resumeUploaded = Boolean(resumeName);

  const handleResumeUpload = (files: File[]) => {
    if (files.length === 0) return;
    setResumeName(files[0].name);
    toast({
      title: 'Resume saved for demo',
      description: 'Add your skills in the experience box to see a transparent skill-match breakdown.',
    });
  };

  const handleApplyClick = () => {
    if (!resumeName) {
      toast({ title: 'Resume required', description: 'Please upload your resume before applying.', variant: 'destructive' });
      return;
    }
    if (workExperience.trim().length < 20) {
      toast({
        title: 'Add relevant experience',
        description: 'Write at least a short paragraph naming the skills you have used.',
        variant: 'destructive',
      });
      return;
    }
    setIsSubmitting(true);
    window.setTimeout(() => {
      const { duplicate } = demoStore.addApplication({
        id: `application-${Date.now().toString(36)}`,
        jobId: jobData.id,
        jobTitle: jobData.title,
        company: jobData.company,
        resumeName,
        matchScore: applicationScore,
        status: 'Submitted',
        submittedAt: new Date().toISOString(),
      });
      setIsSubmitting(false);
      setSubmitted(true);
      toast({
        title: duplicate ? 'Already applied' : 'Application saved',
        description: duplicate
          ? 'You already applied to this sample job in the demo.'
          : 'Your demo application is now visible in the candidate dashboard.',
      });
      navigate('/job-seeker-dashboard');
    }, 600);
  };

  return (
    <Layout>
      <div className="container py-12">
        <SectionHeading
          title={jobData.title}
          subtitle={`${jobData.company} • ${jobData.location}`}
          align="left"
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Left column - Job details */}
          <div className="lg:col-span-2">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="job-details">Job Details</TabsTrigger>
                <TabsTrigger value="company-info">Company</TabsTrigger>
                <TabsTrigger value="apply">Apply</TabsTrigger>
              </TabsList>
              
              <TabsContent value="job-details" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Job Description</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-center">
                        <Briefcase className="h-5 w-5 mr-2 text-zordie-600" />
                        <span className="text-gray-700">{jobData.type}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-5 w-5 mr-2 text-zordie-600" />
                        <span className="text-gray-700">{jobData.location}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="h-5 w-5 mr-2 text-zordie-600" />
                        <span className="text-gray-700">Posted: {jobData.postedDaysAgo === 0 ? 'today' : `${jobData.postedDaysAgo} days ago`}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-5 w-5 mr-2 text-zordie-600" />
                        <span className="text-gray-700">{jobData.deadline}</span>
                      </div>
                    </div>

                    <Separator />
                    
                    <div>
                      <h3 className="font-medium text-lg mb-2">Salary Range</h3>
                      <p className="text-gray-700">{jobData.salary}</p>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="font-medium text-lg mb-2">Description</h3>
                      <p className="text-gray-700">{jobData.description}</p>
                      <h4 className="mt-4 font-medium">Responsibilities</h4>
                      <ul className="list-disc pl-5 text-gray-700">
                        {jobData.responsibilities.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                      <h4 className="mt-4 font-medium">Requirements</h4>
                      <ul className="list-disc pl-5 text-gray-700">
                        {jobData.requirements.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="font-medium text-lg mb-3">Required Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {jobData.skills.map((skill, index) => (
                          <Badge key={index} variant="outline">{skill}</Badge>
                        ))}
                      </div>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="font-medium text-lg mb-2">Benefits</h3>
                      <ul className="list-disc pl-5 space-y-1 text-gray-700">
                        {jobData.benefits.map((benefit, index) => (
                          <li key={index}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="company-info" className="mt-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xl">{jobData.company}</CardTitle>
                    <Building className="h-5 w-5 text-zordie-600" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-700">
                      {jobData.company} is shown as a sample employer in this portfolio demo. The listing is
                      included to demonstrate discovery, application and screening flows without inventing a
                      real vacancy.
                    </p>
                    
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">Technology</Badge>
                      <Badge variant="outline">Software</Badge>
                      <Badge variant="outline">Sample listing</Badge>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="font-medium text-lg mb-2">Company Culture</h3>
                      <p className="text-gray-700">
                        We value innovation, collaboration, and work-life balance. Our team members enjoy a 
                        flexible working environment that encourages creativity and personal growth.
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h3 className="font-medium text-lg mb-2">More Jobs at {jobData.company}</h3>
                      <div className="space-y-2">
                        <div className="p-3 border rounded-md">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">UX Designer</p>
                              <p className="text-sm text-gray-500">Remote • Full-time</p>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => navigate('/job-application/2')}>
                              View
                            </Button>
                          </div>
                        </div>
                        <div className="p-3 border rounded-md">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">Backend Developer</p>
                              <p className="text-sm text-gray-500">San Francisco • Full-time</p>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => navigate('/job-application/3')}>
                              View
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="apply" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Apply for {jobData.title}</CardTitle>
                    <CardDescription>Complete your application below</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label htmlFor="resume" className="mb-2 block">Resume</Label>
                      {resumeUploaded ? (
                        <div className="p-4 border border-green-200 bg-green-50 rounded-md flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                          <div>
                            <p className="font-medium text-green-800">Resume uploaded successfully</p>
                            <p className="text-sm text-green-700">{resumeName} is saved locally for this demo</p>
                          </div>
                        </div>
                      ) : (
                        <ResumeUploader onUpload={handleResumeUpload} />
                      )}
                    </div>
                    
                    <div>
                      <Label htmlFor="cover-letter" className="mb-2 block">Cover Letter (Optional)</Label>
                      <Textarea 
                        id="cover-letter" 
                        placeholder="Write a brief cover letter explaining why you're a good fit for this position"
                        value={coverLetter}
                        onChange={(e) => setCoverLetter(e.target.value)}
                        className="min-h-[150px]"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="work-experience" className="mb-2 block">Relevant Work Experience</Label>
                      <Textarea 
                        id="work-experience" 
                        placeholder="Name the skills you have used, for example: Built React and TypeScript dashboards, used Tailwind CSS and REST APIs..."
                        value={workExperience}
                        onChange={(e) => setWorkExperience(e.target.value)}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="referral" className="mb-2 block">How did you hear about this position?</Label>
                      <RadioGroup
                        value={referralSource}
                        onValueChange={setReferralSource}
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="job-board" id="job-board" />
                          <Label htmlFor="job-board">Job Board</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="company-website" id="company-website" />
                          <Label htmlFor="company-website">Company Website</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="referral" id="referral" />
                          <Label htmlFor="referral">Employee Referral</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="other" id="other" />
                          <Label htmlFor="other">Other</Label>
                        </div>
                      </RadioGroup>
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-end">
                      <Button 
                        className="bg-zordie-600 hover:bg-zordie-700"
                        onClick={handleApplyClick}
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          submitted ? 'Already applied — view dashboard' : 'Submit demo application'
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          
          {/* Right column - Application status */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Application Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {resumeUploaded ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-gray-700">Resume:</p>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                        <CheckCircle className="h-3 w-3 mr-1" /> Uploaded
                      </Badge>
                    </div>
                    
                    <div>
                      <p className="text-gray-700 mb-2">Match Score:</p>
                      <div className="relative pt-1">
                        <div className="flex items-center justify-between mb-1">
                          <div>
                            <span className="text-xs font-semibold inline-block text-zordie-800">
                              {applicationScore}%
                            </span>
                          </div>
                        </div>
                        <div className="overflow-hidden h-2 text-xs flex rounded bg-gray-200">
                          <div
                            style={{ width: `${applicationScore}%` }}
                            className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-zordie-600"
                          ></div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
{applicationScore >= 80
                          ? "Strong skill coverage in your application text"
                          : applicationScore >= 50
                          ? "Partial skill coverage — add evidence for missing skills"
                          : "Low skill coverage — name relevant projects and tools"}
                      </p>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <p className="text-gray-700 mb-2">Skill Match:</p>
                      <ul className="space-y-2">
                        {jobData.skills.map((skill) => (
                          <li key={skill} className="flex items-center justify-between">
                            <span className="text-sm">{skill}</span>
                            <span className="text-xs font-medium bg-gray-100 px-2 py-0.5 rounded">
                              {match.matchedSkills.includes(skill) ? 'Mentioned' : 'Not mentioned'}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <FileText className="h-12 w-12 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-700">No resume uploaded yet</p>
                    <p className="text-sm text-gray-500">Upload a resume and describe your experience to see transparent skill coverage</p>
                  </div>
                )}
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Apply Tips</CardTitle>
              </CardHeader>
              <CardContent className="text-sm space-y-3">
                <p>• Tailor your resume to highlight relevant skills for this position</p>
                <p>• Include specific achievements with measurable results</p>
                <p>• Mention projects that demonstrate the required technical skills</p>
                <p>• Keep your cover letter concise and focused on why you're a good fit</p>
                <p>• Use keywords from the job description in your application</p>
              </CardContent>
            </Card>
            
            <Button 
              variant="outline" 
              className="w-full" 
              onClick={() => navigate('/find-jobs')}
            >
              Back to Job Search
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default JobApplication;
