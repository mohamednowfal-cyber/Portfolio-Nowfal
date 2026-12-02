import { AnimatedProjectTitle } from '../components/animated-project-title';
import { SectionTitle } from '../components/section-title.component';
import { SourceCodeButton } from '../components/source-code-button';
import { VerifyCertButton } from '../components/verify-cert-button';

const timeline = [
	{
		title: 'Education',
		items: [
			{
				title: 'B.Tech in Artificial Intelligence and Data Science',
				place:
					'Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College',
				timePeriod: '2024 – 2028 | CGPA: 7.91',
				description: '',
			},
			{
				title: 'Lower and Higher Secondary School',
				place: 'Best Matric Higher Secondary School',
				timePeriod: '2013 – 2024',
				description: '',
			},
		],
	},
	{
		title: 'Experience',
		items: [
			{
				title: 'Computer Vision Intern',
				place: 'NSIC – National Small Industries Corporation',
				timePeriod: 'December 2025 – January 2026',
				description: (
					<ul>
						<li>
							Worked on image processing and computer vision fundamentals.
						</li>
						<li>Implemented vision-based solutions using Python.</li>
						<li>Applied AI techniques to real-world datasets.</li>
						<li>
							Assisted in analyzing visual data outputs and optimizing basic
							model performance for better accuracy and responsiveness across
							datasets.
						</li>
					</ul>
				),
			},
		],
	},
	{
		title: 'Projects',
		items: [
			{
				title: 'StudX (Edu Tech)',
				place: '',
				timePeriod: '',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Centralized Campus Platform:
									</strong>{' '}
									Developed an integrated digital management system centralizing{' '}
									<strong>academic and administrative workflows</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Unified Multi-Role Access:
									</strong>{' '}
									Enables students, faculty, and administrators to access{' '}
									<strong>essential institutional activities</strong> through a
									single unified mobile application.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Operational Efficiency:
									</strong>{' '}
									Significantly improves cross-campus{' '}
									<strong>data transparency</strong>, operational coordination,
									and <strong>real-time accessibility</strong>.
								</span>
							</li>
						</ul>
						<div
							style={{
								display: 'flex',
								gap: '8px',
								flexWrap: 'wrap',
								marginTop: '1rem',
								marginBottom: '1rem',
							}}
						>
							{['Flutter', 'Python', 'FastAPI', 'PostgreSQL', 'Docker'].map(
								(tech) => (
									<span
										key={tech}
										className='project-tag'
									>
										{tech}
									</span>
								),
							)}
						</div>
						<SourceCodeButton href='https://github.com/harsha4207/StudX-Main-Repo' />
					</>
				),
			},
			{
				title: 'KRIYO — AI',
				place: '',
				timePeriod: '',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Artisan Heritage Platform:
									</strong>{' '}
									Engineered an AI-powered ecosystem empowering artisans by
									preserving <strong>traditional craft heritage</strong> and
									bridging handmade crafts with <strong>modern markets</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Knowledge RAG Engine:
									</strong>{' '}
									Integrated context-aware <strong>AI-powered RAG</strong> and
									heritage knowledge management to archive{' '}
									<strong>artisan techniques and craft narratives</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Smart Cataloging & Pricing:
									</strong>{' '}
									Created verified artisan digital profiles,{' '}
									<strong>automated product cataloging</strong>, and intelligent{' '}
									<strong>market-driven pricing models</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Multilingual Commerce:
									</strong>{' '}
									Built intuitive <strong>multilingual AI assistance</strong>{' '}
									and streamlined end-to-end commerce workflows into a{' '}
									<strong>unified digital experience</strong>.
								</span>
							</li>
						</ul>
						<div
							style={{
								display: 'flex',
								gap: '8px',
								flexWrap: 'wrap',
								marginTop: '1rem',
								marginBottom: '1rem',
							}}
						>
							{[
								'Flutter',
								'Material 3',
								'FastAPI',
								'PostgreSQL',
								'Firebase',
							].map((tech) => (
								<span
									key={tech}
									className='project-tag'
								>
									{tech}
								</span>
							))}
						</div>
						<SourceCodeButton href='https://github.com/mohamednowfal-cyber/KRIYO-AI' />
					</>
				),
			},
			{
				title:
					'InvisPay – AI-Powered Digital Payments & Intelligent KYC Platform',
				place: '',
				timePeriod: '',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Seamless Digital Payments:
									</strong>{' '}
									Developed a modern fintech application enabling{' '}
									<strong>secure digital payment experiences</strong> and
									streamlined transaction management.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Intelligent KYC Verification:
									</strong>{' '}
									Designed digital identity verification workflows to simplify{' '}
									<strong>customer onboarding</strong> and strengthen{' '}
									<strong>user authentication</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										AI-Powered Financial Security:
									</strong>{' '}
									Integrated intelligent AI agent concepts for{' '}
									<strong>Anti-Money Laundering (AML) monitoring</strong>,{' '}
									<strong>fraud detection</strong>, and suspicious transaction
									analysis.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Smart Risk Assessment:
									</strong>{' '}
									Designed specialized AI-driven workflows for{' '}
									<strong>KYC validation</strong>,{' '}
									<strong>transaction monitoring</strong>, and{' '}
									<strong>financial risk assessment</strong> to enhance payment
									security and reliability.
								</span>
							</li>
						</ul>
						<div
							style={{
								display: 'flex',
								gap: '8px',
								flexWrap: 'wrap',
								marginTop: '1rem',
								marginBottom: '1rem',
							}}
						>
							{['Flutter', 'Firebase', 'AI Agents', 'Digital KYC', 'AML'].map(
								(tech) => (
									<span
										key={tech}
										className='project-tag'
									>
										{tech}
									</span>
								),
							)}
						</div>
						<SourceCodeButton href='https://github.com/mohamednowfal-cyber/InvisPay' />
					</>
				),
			},
			{
				title: 'Smart Expense Visualizer with Machine Learning Insights',
				place: '',
				timePeriod: '',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Intelligent Financial Tracking:
									</strong>{' '}
									Developed an automated expense management system delivering{' '}
									<strong>machine learning-driven financial insights</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Dynamic Budget Alerts:
									</strong>{' '}
									Implemented proactive alert mechanisms triggered by
									customizable{' '}
									<strong>spending thresholds and anomaly detection</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Secure & Scalable Architecture:
									</strong>{' '}
									Designed a high-performance backend architecture to manage and
									protect{' '}
									<strong>user financial data efficiently and securely</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Visual Trend Analytics:
									</strong>{' '}
									Integrated rich interactive data visualization techniques to
									reveal actionable insights into{' '}
									<strong>spending patterns and predictive trends</strong>.
								</span>
							</li>
						</ul>
						<div
							style={{
								display: 'flex',
								gap: '8px',
								flexWrap: 'wrap',
								marginTop: '1rem',
								marginBottom: '1rem',
							}}
						>
							{['Python', 'Streamlit', 'OCR', 'Firebase', 'ML Models'].map(
								(tech) => (
									<span
										key={tech}
										className='project-tag'
									>
										{tech}
									</span>
								),
							)}
						</div>
						<SourceCodeButton href='https://github.com/mohamednowfal-cyber/MP-Smart-Expense' />
					</>
				),
			},
			{
				title: 'SYNAPTIX COMMAND (Enterprise AI & Intelligence Platform)',
				place: '',
				timePeriod: '',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Enterprise Intelligence Core:
									</strong>{' '}
									Developed an AI-powered enterprise command platform
									transforming complex organizational data into{' '}
									<strong>actionable real-time insights</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Workspace-Isolated RAG:
									</strong>{' '}
									Implemented partitioned{' '}
									<strong>Retrieval-Augmented Generation (RAG)</strong>{' '}
									architecture for secure multi-tenant document retrieval and{' '}
									<strong>context-aware AI responses</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Predictive Workflows & Voice:
									</strong>{' '}
									Integrated <strong>predictive analytics models</strong>,
									intelligent workflow automation, and hands-free{' '}
									<strong>voice-controlled operations</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									<strong className='project-feature-tag'>
										Governance & Audit Framework:
									</strong>{' '}
									Designed an enterprise-grade governance system featuring{' '}
									<strong>risk classification</strong>, multi-tier approval
									mechanisms, evidence verification, and{' '}
									<strong>tamper-proof audit tracking</strong>.
								</span>
							</li>
						</ul>
						<div
							style={{
								display: 'flex',
								gap: '8px',
								flexWrap: 'wrap',
								marginTop: '1rem',
								marginBottom: '1rem',
							}}
						>
							{[
								'React.js',
								'TypeScript',
								'Node.js',
								'Google Gemini AI',
								'Supabase',
							].map((tech) => (
								<span
									key={tech}
									className='project-tag'
								>
									{tech}
								</span>
							))}
						</div>
						<SourceCodeButton href='https://github.com/harsha4207/Synaptix' />
					</>
				),
			},
		],
	},
	{
		title: 'Achievements and Certifications',
		items: [
			{
				title: '1st Place – National-Level 24-Hour Vibe Coding Hackathon',
				place: 'Suresh Gyan Vihar University, Jaipur',
				timePeriod: '',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Secured <strong>1st Place</strong> and a{' '}
									<strong>₹25,000 cash prize</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Competed among <strong>200 shortlisted teams</strong> from{' '}
									<strong>1,500+ registrations</strong>.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Represented <strong>Team Techverse</strong> at Suresh Gyan
									Vihar University, Jaipur.
								</span>
							</li>
						</ul>
						<VerifyCertButton
							href={encodeURI('/Certificates/Cyberathon Hacakthon.pdf')}
						/>
					</>
				),
			},
			{
				title: 'The Joy of Computing Using Python',
				place: 'NPTEL (SWAYAM)',
				timePeriod: 'February – May 2026',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Learned Python programming fundamentals and core language
									concepts.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Developed algorithmic thinking and computational
									problem-solving skills.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Explored Python-based approaches to practical programming
									challenges.
								</span>
							</li>
						</ul>
						<VerifyCertButton
							href={encodeURI(
								'/Certificates/Mohamed Nowfal M Joy of Computing Python.pdf',
							)}
						/>
					</>
				),
			},
			{
				title: 'Programming in Java',
				place: 'NPTEL (SWAYAM)',
				timePeriod: 'July – October 2025',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Studied object-oriented programming principles and Java
									fundamentals.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Practiced implementing classes, objects, inheritance, and core
									programming concepts.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Strengthened problem-solving skills through structured Java
									programming.
								</span>
							</li>
						</ul>
						<VerifyCertButton
							href={encodeURI('/Certificates/Programming In Java (NPTEL).pdf')}
						/>
					</>
				),
			},
			{
				title: 'Introduction to Artificial Intelligence',
				place: 'IBM SkillsBuild',
				timePeriod: 'August 2025',
				description: (
					<>
						<ul className='project-feature-list'>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Explored fundamental artificial intelligence concepts and
									intelligent systems.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Gained an understanding of basic machine learning workflows.
								</span>
							</li>
							<li className='project-feature-item'>
								<span className='project-feature-bullet'>▹</span>
								<span>
									Studied practical applications of AI in solving real-world
									problems.
								</span>
							</li>
						</ul>
						<VerifyCertButton
							href={encodeURI('/Certificates/intro to ai.pdf')}
						/>
					</>
				),
			},
		],
	},
];

export const AboutMe = () => {
	return (
		<section
			className='about-me container'
			id='about-me'
		>
			<svg
				xmlns='http://www.w3.org/2000/svg'
				version='1.1'
				style={{
					position: 'absolute',
					width: 0,
					height: 0,
					overflow: 'hidden',
				}}
				aria-hidden='true'
			>
				<defs>
					<filter id='goo'>
						<feGaussianBlur
							in='SourceGraphic'
							result='blur'
							stdDeviation='10'
						/>
						<feColorMatrix
							in='blur'
							mode='matrix'
							values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 21 -7'
							result='goo'
						/>
						<feBlend
							in2='goo'
							in='SourceGraphic'
							result='mix'
						/>
					</filter>
				</defs>
			</svg>
			<div>
				<SectionTitle
					title='About'
					subTitle='ME'
				/>
			</div>
			<div>
				<div className='intro'>
					<p>
						I'm a Front-End Developer and UI/UX Designer with a background in AI
						and Data Science. I focus on building responsive, user-centered web
						applications that balance performance, usability, and visual
						clarity.
					</p>
					<p>
						Collaborating with teams, I use modern frontend technologies and
						design tools to deliver scalable solutions, always driven by a
						passion for continuous learning and clean design systems.
					</p>
				</div>
				<div>
					{timeline.map(({ items, title }) => (
						<div
							className='timeline'
							key={title}
						>
							<h1
								className={
									title === 'Achievements and Certifications'
										? 'achievements-heading'
										: ''
								}
							>
								{title}
							</h1>
							{items.map(
								({ title: itemTitle, place, timePeriod, description }) => (
									<div
										className='timeline-list'
										key={`${title}-${itemTitle}`}
									>
										<div className='timeline-item'>
											{title === 'Projects' ? (
												<AnimatedProjectTitle title={itemTitle} />
											) : (
												<p className='designation'>{itemTitle}</p>
											)}
											{place && <p className='place'>{place}</p>}
											{timePeriod && <p className='place'>{timePeriod}</p>}
											<div className='timeline-description'>{description}</div>
										</div>
									</div>
								),
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
