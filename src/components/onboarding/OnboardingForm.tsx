import { useState } from 'react';
import type { 
	PersonalInfo, 
	ExperienceItem, 
	EducationItem, 
	ProjectItem 
} from '../../lib/validations';

interface OnboardingFormProps {
	initialStep?: number;
}

export default function OnboardingForm({ initialStep = 1 }: OnboardingFormProps) {
	const [currentStep, setCurrentStep] = useState(initialStep);
	const [formData, setFormData] = useState<{
		personalInfo: Partial<PersonalInfo>;
		experience: ExperienceItem[];
		skills: string[];
		education: EducationItem[];
		projects: ProjectItem[];
		socialLinks: {
			linkedin?: string;
			github?: string;
			portfolio?: string;
			twitter?: string;
		};
	}>({
		personalInfo: {},
		experience: [],
		skills: [],
		education: [],
		projects: [],
		socialLinks: {},
	});

	const [errors, setErrors] = useState<Record<string, string>>({});
	const [skillInput, setSkillInput] = useState('');

	const totalSteps = 5;

	// Navigation
	const nextStep = () => {
		if (currentStep < totalSteps) {
			setCurrentStep(currentStep + 1);
		}
	};

	const prevStep = () => {
		if (currentStep > 1) {
			setCurrentStep(currentStep - 1);
		}
	};

	// Handle form submission
	const handleSubmit = async () => {
		try {
			const response = await fetch('/api/onboarding', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(formData),
			});

			if (response.ok) {
				window.location.href = '/dashboard';
			} else {
				const data = await response.json();
				setErrors({ submit: data.error || 'Failed to save profile' });
			}
		} catch (error) {
			setErrors({ submit: 'Network error' });
		}
	};

	// Add/Remove items
	const addExperience = () => {
		setFormData({
			...formData,
			experience: [
				...formData.experience,
				{
					title: '',
					company: '',
					startDate: '',
					endDate: null,
					description: '',
					current: false,
				},
			],
		});
	};

	const removeExperience = (index: number) => {
		setFormData({
			...formData,
			experience: formData.experience.filter((_, i) => i !== index),
		});
	};

	const updateExperience = (index: number, field: keyof ExperienceItem, value: unknown) => {
		const updated = [...formData.experience];
		updated[index] = { ...updated[index], [field]: value };
		setFormData({ ...formData, experience: updated });
	};

	const addSkill = () => {
		if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
			setFormData({
				...formData,
				skills: [...formData.skills, skillInput.trim()],
			});
			setSkillInput('');
		}
	};

	const removeSkill = (skill: string) => {
		setFormData({
			...formData,
			skills: formData.skills.filter((s) => s !== skill),
		});
	};

	const addEducation = () => {
		setFormData({
			...formData,
			education: [
				...formData.education,
				{
					degree: '',
					institution: '',
					year: '',
					description: '',
				},
			],
		});
	};

	const removeEducation = (index: number) => {
		setFormData({
			...formData,
			education: formData.education.filter((_, i) => i !== index),
		});
	};

	const updateEducation = (index: number, field: keyof EducationItem, value: string) => {
		const updated = [...formData.education];
		updated[index] = { ...updated[index], [field]: value };
		setFormData({ ...formData, education: updated });
	};

	const addProject = () => {
		setFormData({
			...formData,
			projects: [
				...formData.projects,
				{
					name: '',
					description: '',
					url: '',
					tech: [],
				},
			],
		});
	};

	const removeProject = (index: number) => {
		setFormData({
			...formData,
			projects: formData.projects.filter((_, i) => i !== index),
		});
	};

	const updateProject = (index: number, field: keyof ProjectItem, value: unknown) => {
		const updated = [...formData.projects];
		updated[index] = { ...updated[index], [field]: value };
		setFormData({ ...formData, projects: updated });
	};

	return (
		<div className="max-w-4xl mx-auto">
			{/* Progress Stepper */}
			<div className="mb-8">
				<div className="flex items-center justify-between">
					{[1, 2, 3, 4, 5].map((step) => (
						<div key={step} className="flex-1 flex items-center">
							<div
								className={`
									w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm
									${
										step === currentStep
											? 'bg-primary-600 text-white'
											: step < currentStep
												? 'bg-primary-100 text-primary-600'
												: 'bg-neutral-200 text-neutral-500'
									}
								`}
							>
								{step}
							</div>
							{step < 5 && (
								<div
									className={`
										flex-1 h-1 mx-2
										${step < currentStep ? 'bg-primary-600' : 'bg-neutral-200'}
									`}
								/>
							)}
						</div>
					))}
				</div>
				<div className="flex items-center justify-between mt-2">
					<span className="text-xs text-neutral-600">Personal Info</span>
					<span className="text-xs text-neutral-600">Experience</span>
					<span className="text-xs text-neutral-600">Skills</span>
					<span className="text-xs text-neutral-600">Education</span>
					<span className="text-xs text-neutral-600">Projects</span>
				</div>
			</div>

			{/* Form Steps */}
			<div className="bg-white rounded-xl border border-neutral-200 shadow-sm p-8">
				{/* Step 1: Personal Info */}
				{currentStep === 1 && (
					<div className="space-y-6">
						<h2 className="text-2xl font-bold text-neutral-900">Personal Information</h2>
						<p className="text-neutral-600">Let's start with the basics</p>

						<div className="grid md:grid-cols-2 gap-6">
							<div>
								<label className="block text-sm font-medium text-neutral-700 mb-1">
									Full Name <span className="text-error-500">*</span>
								</label>
								<input
									type="text"
									value={formData.personalInfo.fullName || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											personalInfo: { ...formData.personalInfo, fullName: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
									placeholder="John Doe"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-neutral-700 mb-1">
									Email <span className="text-error-500">*</span>
								</label>
								<input
									type="email"
									value={formData.personalInfo.email || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											personalInfo: { ...formData.personalInfo, email: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
									placeholder="john@example.com"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-neutral-700 mb-1">Phone</label>
								<input
									type="tel"
									value={formData.personalInfo.phone || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											personalInfo: { ...formData.personalInfo, phone: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
									placeholder="+34 600 123 456"
								/>
							</div>

							<div>
								<label className="block text-sm font-medium text-neutral-700 mb-1">
									Location <span className="text-error-500">*</span>
								</label>
								<input
									type="text"
									value={formData.personalInfo.location || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											personalInfo: { ...formData.personalInfo, location: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
									placeholder="Madrid, Spain"
								/>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-neutral-700 mb-1">
								Headline <span className="text-error-500">*</span>
							</label>
							<input
								type="text"
								value={formData.personalInfo.headline || ''}
								onChange={(e) =>
									setFormData({
										...formData,
										personalInfo: { ...formData.personalInfo, headline: e.target.value },
									})
								}
								className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
								placeholder="Full-Stack Developer"
							/>
							<p className="text-xs text-neutral-500 mt-1">Your professional title or main role</p>
						</div>

						<div>
							<label className="block text-sm font-medium text-neutral-700 mb-1">
								Bio <span className="text-error-500">*</span>
							</label>
							<textarea
								value={formData.personalInfo.bio || ''}
								onChange={(e) =>
									setFormData({
										...formData,
										personalInfo: { ...formData.personalInfo, bio: e.target.value },
									})
								}
								rows={4}
								className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
								placeholder="A brief summary about yourself and your experience..."
							/>
							<p className="text-xs text-neutral-500 mt-1">Minimum 20 characters</p>
						</div>
					</div>
				)}

				{/* Step 2: Experience - Simplified placeholder */}
				{currentStep === 2 && (
					<div className="space-y-6">
						<h2 className="text-2xl font-bold text-neutral-900">Professional Experience</h2>
						<p className="text-neutral-600">Add your work history</p>

						{formData.experience.map((exp, index) => (
							<div key={index} className="border border-neutral-200 rounded-lg p-4 space-y-4">
								<div className="flex justify-between items-center">
									<h4 className="font-semibold">Experience #{index + 1}</h4>
									<button
										type="button"
										onClick={() => removeExperience(index)}
										className="text-error-500 hover:text-error-600 text-sm"
									>
										Remove
									</button>
								</div>

								<div className="grid md:grid-cols-2 gap-4">
									<input
										type="text"
										placeholder="Job Title *"
										value={exp.title}
										onChange={(e) => updateExperience(index, 'title', e.target.value)}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>
									<input
										type="text"
										placeholder="Company *"
										value={exp.company}
										onChange={(e) => updateExperience(index, 'company', e.target.value)}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>
								</div>

								<div className="grid md:grid-cols-2 gap-4">
									<input
										type="month"
										placeholder="Start Date"
										value={exp.startDate}
										onChange={(e) => {
											const value = e.target.value; // YYYY-MM
											updateExperience(index, 'startDate', value);
										}}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>
									<input
										type="month"
										placeholder="End Date"
										value={exp.endDate || ''}
										onChange={(e) => {
											const value = e.target.value || null;
											updateExperience(index, 'endDate', value);
										}}
										disabled={exp.current}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 disabled:bg-neutral-100"
									/>
								</div>

								<label className="flex items-center space-x-2">
									<input
										type="checkbox"
										checked={exp.current}
										onChange={(e) => {
											updateExperience(index, 'current', e.target.checked);
											if (e.target.checked) {
												updateExperience(index, 'endDate', null);
											}
										}}
										className="rounded"
									/>
									<span className="text-sm">I currently work here</span>
								</label>

								<textarea
									placeholder="Describe your role and achievements *"
									value={exp.description}
									onChange={(e) => updateExperience(index, 'description', e.target.value)}
									rows={3}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
								/>
							</div>
						))}

						<button
							type="button"
							onClick={addExperience}
							className="w-full py-3 border-2 border-dashed border-neutral-300 rounded-lg text-neutral-600 hover:border-primary-500 hover:text-primary-600 transition-colors"
						>
							+ Add Experience
						</button>
					</div>
				)}

				{/* Step 3: Skills */}
				{currentStep === 3 && (
					<div className="space-y-6">
						<h2 className="text-2xl font-bold text-neutral-900">Skills</h2>
						<p className="text-neutral-600">What are you good at?</p>

						<div>
							<label className="block text-sm font-medium text-neutral-700 mb-1">
								Add Skills <span className="text-error-500">*</span>
							</label>
							<div className="flex gap-2">
								<input
									type="text"
									value={skillInput}
									onChange={(e) => setSkillInput(e.target.value)}
									onKeyDown={(e) => {
										if (e.key === 'Enter') {
											e.preventDefault();
											addSkill();
										}
									}}
									className="flex-1 px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									placeholder="e.g., JavaScript, React, Node.js"
								/>
								<button
									type="button"
									onClick={addSkill}
									className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
								>
									Add
								</button>
							</div>
							<p className="text-xs text-neutral-500 mt-1">Press Enter or click Add (minimum 3 skills)</p>
						</div>

						<div className="flex flex-wrap gap-2">
							{formData.skills.map((skill) => (
								<span
									key={skill}
									className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
								>
									{skill}
									<button
										type="button"
										onClick={() => removeSkill(skill)}
										className="hover:text-primary-900"
									>
										×
									</button>
								</span>
							))}
						</div>

						{formData.skills.length === 0 && (
							<p className="text-sm text-neutral-500 italic">No skills added yet</p>
						)}
					</div>
				)}

				{/* Step 4: Education */}
				{currentStep === 4 && (
					<div className="space-y-6">
						<h2 className="text-2xl font-bold text-neutral-900">Education</h2>
						<p className="text-neutral-600">Your academic background</p>

						{formData.education.map((edu, index) => (
							<div key={index} className="border border-neutral-200 rounded-lg p-4 space-y-4">
								<div className="flex justify-between items-center">
									<h4 className="font-semibold">Education #{index + 1}</h4>
									<button
										type="button"
										onClick={() => removeEducation(index)}
										className="text-error-500 hover:text-error-600 text-sm"
									>
										Remove
									</button>
								</div>

								<div className="grid md:grid-cols-2 gap-4">
									<input
										type="text"
										placeholder="Degree/Certification *"
										value={edu.degree}
										onChange={(e) => updateEducation(index, 'degree', e.target.value)}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>
									<input
										type="text"
										placeholder="Institution *"
										value={edu.institution}
										onChange={(e) => updateEducation(index, 'institution', e.target.value)}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>
								</div>

								<input
									type="text"
									placeholder="Year (YYYY) *"
									value={edu.year}
									onChange={(e) => updateEducation(index, 'year', e.target.value)}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
								/>

								<textarea
									placeholder="Additional details (optional)"
									value={edu.description || ''}
									onChange={(e) => updateEducation(index, 'description', e.target.value)}
									rows={2}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
								/>
							</div>
						))}

						<button
							type="button"
							onClick={addEducation}
							className="w-full py-3 border-2 border-dashed border-neutral-300 rounded-lg text-neutral-600 hover:border-primary-500 hover:text-primary-600 transition-colors"
						>
							+ Add Education
						</button>
					</div>
				)}

				{/* Step 5: Projects & Social Links */}
				{currentStep === 5 && (
					<div className="space-y-8">
						<div>
							<h2 className="text-2xl font-bold text-neutral-900">Projects & Social Links</h2>
							<p className="text-neutral-600">Showcase your work and online presence</p>
						</div>

						{/* Social Links */}
						<div className="space-y-4">
							<h3 className="text-lg font-semibold">Social Links</h3>
							<div className="grid md:grid-cols-2 gap-4">
								<input
									type="url"
									placeholder="LinkedIn URL"
									value={formData.socialLinks.linkedin || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											socialLinks: { ...formData.socialLinks, linkedin: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
								/>
								<input
									type="url"
									placeholder="GitHub URL"
									value={formData.socialLinks.github || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											socialLinks: { ...formData.socialLinks, github: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
								/>
								<input
									type="url"
									placeholder="Portfolio URL"
									value={formData.socialLinks.portfolio || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											socialLinks: { ...formData.socialLinks, portfolio: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
								/>
								<input
									type="url"
									placeholder="Twitter/X URL"
									value={formData.socialLinks.twitter || ''}
									onChange={(e) =>
										setFormData({
											...formData,
											socialLinks: { ...formData.socialLinks, twitter: e.target.value },
										})
									}
									className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
								/>
							</div>
						</div>

						{/* Projects */}
						<div className="space-y-4">
							<h3 className="text-lg font-semibold">Projects (Optional)</h3>

							{formData.projects.map((project, index) => (
								<div key={index} className="border border-neutral-200 rounded-lg p-4 space-y-4">
									<div className="flex justify-between items-center">
										<h4 className="font-semibold">Project #{index + 1}</h4>
										<button
											type="button"
											onClick={() => removeProject(index)}
											className="text-error-500 hover:text-error-600 text-sm"
										>
											Remove
										</button>
									</div>

									<input
										type="text"
										placeholder="Project Name *"
										value={project.name}
										onChange={(e) => updateProject(index, 'name', e.target.value)}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>

									<textarea
										placeholder="Project Description *"
										value={project.description}
										onChange={(e) => updateProject(index, 'description', e.target.value)}
										rows={3}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>

									<input
										type="url"
										placeholder="Project URL (optional)"
										value={project.url || ''}
										onChange={(e) => updateProject(index, 'url', e.target.value)}
										className="block w-full px-3 py-2 bg-white border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500"
									/>
								</div>
							))}

							<button
								type="button"
								onClick={addProject}
								className="w-full py-3 border-2 border-dashed border-neutral-300 rounded-lg text-neutral-600 hover:border-primary-500 hover:text-primary-600 transition-colors"
							>
								+ Add Project
							</button>
						</div>
					</div>
				)}

				{/* Error Message */}
				{errors.submit && (
					<div className="mt-4 p-4 bg-error-50 border border-error-200 rounded-lg text-error-700 text-sm">
						{errors.submit}
					</div>
				)}

				{/* Navigation Buttons */}
				<div className="flex justify-between mt-8 pt-6 border-t border-neutral-200">
					<button
						type="button"
						onClick={prevStep}
						disabled={currentStep === 1}
						className="px-6 py-2 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
					>
						Previous
					</button>

					{currentStep < totalSteps ? (
						<button
							type="button"
							onClick={nextStep}
							className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
						>
							Next Step
						</button>
					) : (
						<button
							type="button"
							onClick={handleSubmit}
							className="px-6 py-2 bg-success-600 text-white rounded-lg hover:bg-success-700"
						>
							Complete Onboarding
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
