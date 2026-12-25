
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FileUploader } from './FileUploader';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trash2 } from 'lucide-react';
import { demoStore, type DemoResume } from '@/lib/demo-data';

interface ResumeUploaderProps {
  onUpload?: (files: File[]) => void;
}

const ResumeUploader = ({ onUpload }: ResumeUploaderProps = {}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [resumes, setResumes] = useState<DemoResume[]>(() => demoStore.getResumes());
  const { toast } = useToast();
  
  const userEmail = "demo candidate (stored only in this browser)";

  const handleUpload = async (files: File[]) => {
    if (files.length === 0) return;

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Simulate file upload with progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          // Simulate processing delay at 100%
          setTimeout(() => {
            const file = files[0];
            setResumes(demoStore.addResume({
              id: `resume-${Date.now().toString(36)}`,
              name: file.name,
              size: file.size,
              uploadedAt: new Date().toISOString(),
            }));
            toast({
              title: "Resume uploaded successfully",
              description: "Your resume is ready for use in job applications.",
            });
            setIsUploading(false);
            
            // Call the onUpload callback if provided
            if (onUpload) {
              onUpload(files);
            }
          }, 500);
        }
      }, 300);
    } catch (error) {
      console.error('Error uploading resume:', error);
      toast({
        title: "Upload failed",
        description: "There was an error uploading your resume. Please try again.",
        variant: "destructive",
      });
      setIsUploading(false);
    }
  };

  return (
    <Card className="w-full">
      <CardContent className="pt-6">
        {isUploading ? (
          <div className="text-center py-10">
            <Loader2 className="animate-spin h-10 w-10 text-zordie-600 mx-auto mb-4" />
            <p className="font-medium mb-2">Uploading resume...</p>
            <p className="text-sm text-gray-500 mb-4">{uploadProgress}% complete</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-zordie-600 h-2.5 rounded-full" 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <FileUploader
            onUpload={handleUpload}
            onError={(message) => toast({ title: 'Resume not accepted', description: message, variant: 'destructive' })}
          />
        )}
        
        {resumes.length > 0 && (
          <div className="mt-6 space-y-2">
            <p className="text-sm font-medium">Saved demo resumes</p>
            {resumes.map((resume) => (
              <div key={resume.id} className="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
                <span>{resume.name} · {(resume.size / 1024).toFixed(0)} KB</span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={`Remove ${resume.name}`}
                  onClick={() => setResumes(demoStore.removeResume(resume.id))}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
        <div className="mt-6 text-sm text-gray-500">
          <p className="mb-2">Supported file formats: PDF, DOC, DOCX, RTF. File contents are not uploaded in demo mode; only name and size are saved locally.</p>
          <p className="mb-2">Maximum file size: 5MB</p>
          <p>Uploading as: {userEmail}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResumeUploader;
