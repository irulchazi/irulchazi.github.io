type Expertise = {
	icon: 'pipeline' | 'cloud' | 'people';
	title: string;
	description: string;
	tools: string[];
};

type Experience = {
	company: string;
	context?: string;
	role: string;
	period: string;
	summary: string;
	tags: string[];
	current?: boolean;
};

type Credential = { issuer: string; name: string; mark: 'google' | 'aws' };

export const profile = {
	name: 'Chairul Rozikin',
	handle: 'irulchazi',
	role: 'Data engineer & cloud builder',
	location: 'Tangerang, Indonesia',
	email: 'irulchazi@proton.me',
	linkedin: 'https://www.linkedin.com/in/irulchazi/',
	url: 'https://irulchazi.github.io',
	description:
		'Chairul Rozikin is a data engineer based in Indonesia, building dependable data platforms, cloud infrastructure, and practical software solutions.',
	intro:
		'I connect the dots between data, infrastructure, and the people who use them. My work turns complex problems into dependable platforms and practical tools.',
	about:
		'My path into data engineering started in software, systems analysis, and DevOps. That broader perspective still shapes how I work: understand the whole system, keep things practical, and build with the next person in mind.'
};

export const expertise: Expertise[] = [
	{
		icon: 'pipeline',
		title: 'Data that flows.',
		description: 'From source to warehouse, I build pipelines and data platforms that make information useful and accessible.',
		tools: ['Python', 'SQL', 'Airflow', 'dbt', 'BigQuery']
	},
	{
		icon: 'cloud',
		title: 'Systems that hold up.',
		description: 'I bring data and infrastructure together, with a focus on reliable operations, clear ownership, and thoughtful governance.',
		tools: ['Google Cloud', 'AWS', 'CI/CD', 'Data governance']
	},
	{
		icon: 'people',
		title: 'Progress, together.',
		description: 'I lead by connecting technical decisions to real needs, mentoring engineers, and helping teams turn plans into working solutions.',
		tools: ['Technical leadership', 'Mentoring', 'System design']
	}
];

export const experience: Experience[] = [
	{
		company: 'Site Vantage',
		context: 'Vizalogix',
		role: 'Python Data Engineer',
		period: 'Apr 2026 — Present',
		current: true,
		summary: 'Building operational tools for mining: equipment cycle detection, idling alerts, and full-stack simulations that help make site activity easier to understand.',
		tags: ['Operational data', 'Python', 'FastAPI', 'GIS']
	},
	{
		company: 'Populix',
		role: 'Senior Data Engineer II · Lead',
		period: 'Jan 2024 — Apr 2026',
		summary: 'Led data and infrastructure work, shaping a modern data platform with Airflow, dbt, and BigQuery while strengthening data discovery and governance.',
		tags: ['Data platforms', 'Team leadership', 'Google Cloud']
	},
	{
		company: 'Coolblue',
		role: 'Data Engineer Specialist',
		period: 'Jun — Nov 2023',
		summary: 'Worked across marketing data, cloud integrations, and data mesh practices, improving how teams organize and use their data.',
		tags: ['Data mesh', 'AWS', 'Azure']
	},
	{
		company: 'BitHealth',
		context: 'Healthcare technology',
		role: 'Data Engineer → Senior → Lead',
		period: 'Jul 2020 — May 2023',
		summary: 'Grew from building healthcare data pipelines to leading a team of five data engineers, delivering cloud data solutions and mentoring new engineers.',
		tags: ['Healthcare data', 'Data warehousing', 'Team growth']
	},
	{
		company: 'Siloam Hospitals Group',
		role: 'Artificial Intelligence Engineer',
		period: 'Apr — Jun 2020',
		summary: 'Built cloud data foundations for healthcare, including ingestion pipelines, a Google Cloud data lake and BigQuery warehouse, and supported machine-learning deployments.',
		tags: ['Google Cloud', 'Data platforms', 'ML deployment']
	}
];

export const credentials: Credential[] = [
	{ issuer: 'Google Cloud', name: 'Professional Cloud Architect', mark: 'google' },
	{ issuer: 'Google Cloud', name: 'Generative AI Leader', mark: 'google' },
	{ issuer: 'Amazon Web Services', name: 'Certified Developer · Associate', mark: 'aws' }
];
