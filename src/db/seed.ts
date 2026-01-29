import { db } from './client';
import { users, jobs, generatedAssets, shortlinks } from './schema';
import { createUser, createJob, createGeneratedAsset, createJobShortlink } from './helpers';

async function seed() {
	console.log('🌱 Seeding database...');

	// Clear existing data
	await db.delete(generatedAssets);
	await db.delete(shortlinks);
	await db.delete(jobs);
	await db.delete(users);

	// Create test user
	const user = await createUser({
		email: 'john.doe@example.com',
		fullName: 'John Doe',
		phone: '+34 600 123 456',
		location: 'Madrid, Spain',
		headline: 'Full-Stack Developer',
		bio: 'Passionate developer with 5+ years of experience building web applications. Specialized in React, Node.js, and cloud infrastructure.',
		socialLinks: {
			linkedin: 'https://linkedin.com/in/johndoe',
			github: 'https://github.com/johndoe',
			portfolio: 'https://johndoe.dev',
			twitter: 'https://twitter.com/johndoe',
		},
		experience: [
			{
				title: 'Senior Full-Stack Developer',
				company: 'Tech Corp',
				startDate: '2021-03',
				endDate: null,
				description: 'Leading development of cloud-native applications using React, Node.js, and AWS. Managing a team of 4 developers.',
				current: true,
			},
			{
				title: 'Full-Stack Developer',
				company: 'Startup Inc',
				startDate: '2019-01',
				endDate: '2021-02',
				description: 'Built and maintained multiple web applications using MERN stack. Implemented CI/CD pipelines.',
				current: false,
			},
			{
				title: 'Junior Developer',
				company: 'WebAgency',
				startDate: '2017-06',
				endDate: '2018-12',
				description: 'Developed responsive websites and web applications for clients.',
				current: false,
			},
		],
		skills: [
			'JavaScript',
			'TypeScript',
			'React',
			'Node.js',
			'Express',
			'PostgreSQL',
			'MongoDB',
			'Docker',
			'AWS',
			'Git',
			'REST APIs',
			'GraphQL',
			'Tailwind CSS',
			'Jest',
			'Agile',
		],
		education: [
			{
				degree: 'Computer Science Degree',
				institution: 'Universidad Complutense de Madrid',
				year: '2017',
				description: 'Focus on software engineering and web development',
			},
		],
		projects: [
			{
				name: 'E-commerce Platform',
				description: 'Full-featured e-commerce platform with payment integration',
				url: 'https://github.com/johndoe/ecommerce',
				tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
			},
			{
				name: 'Task Management App',
				description: 'Real-time collaborative task management application',
				url: 'https://github.com/johndoe/taskapp',
				tech: ['Vue.js', 'Firebase', 'Tailwind CSS'],
			},
			{
				name: 'Weather Dashboard',
				description: 'Interactive weather dashboard with forecasts',
				tech: ['React', 'TypeScript', 'Chart.js'],
			},
		],
	});

	console.log('✅ Created user:', user.email);

	// Create test job #1 - High match
	const job1 = await createJob({
		userId: user.id,
		title: 'Senior Full-Stack Engineer',
		company: 'InnovateTech',
		url: 'https://example.com/jobs/senior-fullstack',
		offerText: `We're looking for a Senior Full-Stack Engineer to join our growing team.

Requirements:
- 5+ years of experience with JavaScript/TypeScript
- Strong React and Node.js skills
- Experience with cloud platforms (AWS preferred)
- Agile/Scrum experience

Nice to have:
- GraphQL experience
- Docker/Kubernetes
- PostgreSQL

We offer:
- Competitive salary (€60k-€80k)
- Remote work
- Learning budget
- Great team culture`,
		analysis: {
			requirements: {
				required: ['JavaScript/TypeScript 5+ years', 'React', 'Node.js', 'AWS', 'Agile'],
				preferred: ['GraphQL', 'Docker', 'PostgreSQL'],
				nice_to_have: ['Kubernetes'],
			},
			responsibilities: [
				'Build and maintain web applications',
				'Collaborate with cross-functional teams',
				'Code reviews and mentoring',
			],
			benefits: ['Remote work', 'Learning budget', 'Competitive salary'],
			salary: {
				min: 60000,
				max: 80000,
				currency: 'EUR',
			},
			remote: true,
			techStack: ['React', 'Node.js', 'AWS', 'PostgreSQL', 'GraphQL'],
		},
		matchScore: 92,
		status: 'analyzed',
		notes: 'Great fit, high priority',
	});

	console.log('✅ Created job #1:', job1.title);

	// Create shortlink for job1
	const shortlink1 = await createJobShortlink(job1.id);
	console.log('✅ Created shortlink:', shortlink1.code);

	// Create generated asset for job1
	const asset1 = await createGeneratedAsset({
		jobId: job1.id,
		type: 'portfolio',
		htmlPath: `/generated/portfolios/${shortlink1.code}.html`,
		metadata: {
			templateUsed: 'modern',
			generationTimeMs: 1234,
		},
	});

	console.log('✅ Created portfolio asset for job #1');

	// Create test job #2 - Medium match
	const job2 = await createJob({
		userId: user.id,
		title: 'Frontend Developer',
		company: 'DesignStudio',
		url: 'https://example.com/jobs/frontend-dev',
		offerText: `Looking for a creative Frontend Developer to build beautiful UIs.

Requirements:
- 3+ years with React
- Strong CSS/Tailwind skills
- Experience with design systems
- Figma proficiency

Salary: €45k-€55k
Location: Hybrid (Madrid)`,
		analysis: {
			requirements: {
				required: ['React 3+ years', 'CSS/Tailwind', 'Design systems', 'Figma'],
				preferred: [],
				nice_to_have: ['TypeScript', 'Animation libraries'],
			},
			responsibilities: [
				'Develop responsive user interfaces',
				'Collaborate with designers',
				'Maintain design system',
			],
			benefits: ['Hybrid work', 'Creative environment'],
			salary: {
				min: 45000,
				max: 55000,
				currency: 'EUR',
			},
			remote: false,
			workLocation: 'Madrid',
			techStack: ['React', 'Tailwind CSS', 'Figma'],
		},
		matchScore: 76,
		status: 'draft',
	});

	console.log('✅ Created job #2:', job2.title);

	// Create test job #3 - Applied
	const job3 = await createJob({
		userId: user.id,
		title: 'Backend Engineer',
		company: 'DataCorp',
		url: 'https://example.com/jobs/backend',
		offerText: `Backend Engineer needed for data-intensive applications.

Requirements:
- Node.js and PostgreSQL
- REST API design
- Experience with microservices

Salary: €55k-€70k
Remote-first company`,
		analysis: {
			requirements: {
				required: ['Node.js', 'PostgreSQL', 'REST APIs', 'Microservices'],
				preferred: ['GraphQL', 'Docker'],
				nice_to_have: ['Kubernetes', 'Message queues'],
			},
			responsibilities: [
				'Design and implement REST APIs',
				'Database optimization',
				'Microservices architecture',
			],
			benefits: ['Remote-first', 'Flexible hours'],
			salary: {
				min: 55000,
				max: 70000,
				currency: 'EUR',
			},
			remote: true,
			techStack: ['Node.js', 'PostgreSQL', 'Docker', 'Microservices'],
		},
		matchScore: 85,
		status: 'sent',
		appliedAt: new Date('2024-01-15'),
		notes: 'Applied on 15th Jan, waiting for response',
	});

	console.log('✅ Created job #3:', job3.title);

	const shortlink3 = await createJobShortlink(job3.id);
	console.log('✅ Created shortlink:', shortlink3.code);

	console.log('\n🎉 Database seeded successfully!');
	console.log(`\n📊 Summary:`);
	console.log(`   Users: 1`);
	console.log(`   Jobs: 3`);
	console.log(`   Shortlinks: 2`);
	console.log(`   Assets: 1`);
}

// Run seed
seed()
	.catch((error) => {
		console.error('❌ Seeding failed:', error);
		process.exit(1);
	})
	.finally(() => {
		process.exit(0);
	});
