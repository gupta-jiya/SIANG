import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { Upload, FileText, AlertCircle, CheckCircle2, ArrowLeft } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];

const uploadSchema = z.object({
  projectName: z.string().min(3, 'Project name must be at least 3 characters'),
  state: z.string().min(1, 'Please select a state'),
  district: z.string().min(1, 'District is required'),
  projectType: z.string().min(1, 'Please select project type'),
  estimatedBudget: z.string().min(1, 'Budget is required'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  department: z.string().min(1, 'Department is required'),
  implementingAgency: z.string().min(1, 'Implementing agency is required'),
});

type UploadFormData = z.infer<typeof uploadSchema>;

const UploadDPRPage: React.FC = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UploadFormData>({
    resolver: zodResolver(uploadSchema),
  });

  const neStates = [
    'Arunachal Pradesh',
    'Assam',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Sikkim',
    'Tripura'
  ];

  const projectTypes = [
    'Infrastructure Development',
    'Healthcare',
    'Education',
    'Rural Development',
    'Water Supply',
    'Road Construction',
    'Skill Development',
    'Tourism',
    'Agriculture',
    'Other'
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileError('');

    if (!file) {
      setUploadedFile(null);
      return;
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      setFileError('File size must be less than 50MB');
      setUploadedFile(null);
      return;
    }

    // Validate file type
    if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
      setFileError('Only PDF and DOC/DOCX files are allowed');
      setUploadedFile(null);
      return;
    }

    setUploadedFile(file);
  };

  const onSubmit = async (data: UploadFormData) => {
    if (!uploadedFile) {
      setFileError('Please upload a DPR document');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      const formData = new FormData();
      formData.append('file', uploadedFile);
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });

      toast.success('DPR submitted successfully!');
      navigate('/stakeholder/submissions');
    } catch (error) {
      toast.error('Failed to submit DPR. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate('/stakeholder')}
            className="flex items-center text-primary hover:text-primary-dark mb-2"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            <span className="text-sm">Back to Dashboard</span>
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Submit New DPR</h1>
          <p className="text-gray-600 mt-1 text-sm">
            Upload your Detailed Project Report for evaluation
          </p>
        </div>
      </div>

      {/* Instructions */}
      <Card className="bg-blue-50 border-blue-200">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">Important Guidelines</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Ensure all project details are accurate and complete</li>
              <li>• DPR document should be in PDF or DOC/DOCX format (Max 50MB)</li>
              <li>• Include all supporting documents and technical specifications</li>
              <li>• Review your submission before uploading</li>
            </ul>
          </div>
        </div>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Project Information */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Project Information</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project Name */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Name <span className="text-red-500">*</span>
              </label>
              <input
                {...register('projectName')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter project name"
              />
              {errors.projectName && (
                <p className="mt-1 text-xs text-red-600">{errors.projectName.message}</p>
              )}
            </div>

            {/* State */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                State <span className="text-red-500">*</span>
              </label>
              <select
                {...register('state')}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select State</option>
                {neStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
              {errors.state && (
                <p className="mt-1 text-xs text-red-600">{errors.state.message}</p>
              )}
            </div>

            {/* District */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                District <span className="text-red-500">*</span>
              </label>
              <input
                {...register('district')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter district"
              />
              {errors.district && (
                <p className="mt-1 text-xs text-red-600">{errors.district.message}</p>
              )}
            </div>

            {/* Project Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Type <span className="text-red-500">*</span>
              </label>
              <select
                {...register('projectType')}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select Project Type</option>
                {projectTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.projectType && (
                <p className="mt-1 text-xs text-red-600">{errors.projectType.message}</p>
              )}
            </div>

            {/* Estimated Budget */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Estimated Budget (₹) <span className="text-red-500">*</span>
              </label>
              <input
                {...register('estimatedBudget')}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter estimated budget"
              />
              {errors.estimatedBudget && (
                <p className="mt-1 text-xs text-red-600">{errors.estimatedBudget.message}</p>
              )}
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department <span className="text-red-500">*</span>
              </label>
              <input
                {...register('department')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter department name"
              />
              {errors.department && (
                <p className="mt-1 text-xs text-red-600">{errors.department.message}</p>
              )}
            </div>

            {/* Implementing Agency */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Implementing Agency <span className="text-red-500">*</span>
              </label>
              <input
                {...register('implementingAgency')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter implementing agency"
              />
              {errors.implementingAgency && (
                <p className="mt-1 text-xs text-red-600">{errors.implementingAgency.message}</p>
              )}
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Description <span className="text-red-500">*</span>
              </label>
              <textarea
                {...register('description')}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Provide a detailed description of the project"
              />
              {errors.description && (
                <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Document Upload */}
        <Card>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload DPR Document</h2>

          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8">
            <div className="text-center">
              {!uploadedFile ? (
                <>
                  <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <label className="cursor-pointer">
                    <span className="text-primary hover:text-primary-dark font-medium">
                      Click to upload
                    </span>
                    <span className="text-gray-600"> or drag and drop</span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                    />
                  </label>
                  <p className="text-xs text-gray-500 mt-2">
                    PDF, DOC, DOCX up to 50MB
                  </p>
                </>
              ) : (
                <div className="flex items-center justify-center space-x-3">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">{uploadedFile.name}</p>
                    <p className="text-sm text-gray-500">
                      {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setUploadedFile(null)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>

          {fileError && (
            <p className="mt-2 text-sm text-red-600 flex items-center">
              <AlertCircle className="h-4 w-4 mr-1" />
              {fileError}
            </p>
          )}
        </Card>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end space-x-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/stakeholder')}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            isLoading={isSubmitting}
            disabled={isSubmitting || !uploadedFile}
          >
            <FileText className="h-4 w-4 mr-2" />
            Submit DPR
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UploadDPRPage;
