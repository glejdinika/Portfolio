<script>
	import { resolve } from '$app/paths';

	const contactEmail = 'glejdinika@gmail.com';
	const contactPhone = '+355 68 520 6400';
	const contactGitHub = 'https://github.com/glejdinika';
	const contactFormEndpoint = '/api/contact';
	const homeHref = resolve('/');

	let isSending = $state(false);
	let contactFeedback = $state('');
	let contactFeedbackType = $state('idle');

	async function handleContactSubmit(event) {
		event.preventDefault();
		contactFeedback = '';
		contactFeedbackType = 'idle';

		const form = event.currentTarget;
		const formData = new FormData(form);
		const payload = {
			name: String(formData.get('name') || '').trim(),
			email: String(formData.get('email') || '').trim(),
			company: String(formData.get('company') || '').trim(),
			subject: String(formData.get('subject') || '').trim(),
			message: String(formData.get('message') || '').trim()
		};

		isSending = true;

		try {
			const response = await fetch(contactFormEndpoint, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json'
				},
				body: JSON.stringify(payload)
			});

			if (!response.ok) {
				throw new Error('Unable to send message at the moment.');
			}

			form.reset();
			contactFeedback = 'Message sent successfully. Thank you for reaching out.';
			contactFeedbackType = 'success';
		} catch {
			contactFeedback = 'Message could not be sent. Please try again or call directly.';
			contactFeedbackType = 'error';
		} finally {
			isSending = false;
		}
	}

	const pageTitle = 'Glejdi Nika — Web & App Developer';
	const pageDescription =
		'Portfolio of Glejdi Nika, a Web and App Development graduate of HTL Shkoder Peter Mahringer focused on clean, performant, recruiter-ready digital work.';
	const canonicalPath = `${homeHref}`;
	const socialPreviewImage = `${homeHref}project-placeholder.svg`;

	// Keep JSON-LD as a precomputed string so the markup stays stable and Prettier-friendly.
	const schema = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Person',
		name: 'Glejdi Nika',
		jobTitle: 'Web & App Developer',
		educationalCredentialAwarded: 'HTL Shkoder Peter Mahringer',
		alumniOf: 'HTL Shkoder Peter Mahringer',
		description: pageDescription,
		knowsAbout: [
			'Frontend Development',
			'SvelteKit',
			'Performance Optimization',
			'UX Design',
			'Responsive Web Interfaces'
		]
	}).replace(/</g, '\\u003c');

	const schemaHtml = '<scr' + 'ipt type="application/ld+json">' + schema + '</scr' + 'ipt>';

	const navLinks = [
		{ label: 'About', href: '#about' },
		{ label: 'Projects', href: '#projects' },
		{ label: 'Technologies', href: '#technologies' },
		{ label: 'Contact', href: '#contact' }
	];

	const highlights = [
		'Structured problem solving',
		'Performance-first frontend work',
		'Clear communication through design'
	];

	// Place project photos in /static/projects/ and update each imagePath below.
	const projects = [
		{
			title: 'Social Media Platform',
			imagePath: '/projects/social-media-platform.png',
			description:
				'A social media interface focused on post discovery, engagement flow, and responsive behavior. The project demonstrates component architecture, feed layout strategy, and smooth interaction design across mobile and desktop.',
			stack: ['SvelteKit', 'Component Architecture', 'Responsive UI'],
			liveUrl: 'https://social-media-kappa-ten.vercel.app/',
			repoUrl: 'https://github.com/glejdinika/SocialMedia',
			status: 'Live'
		},
		{
			title: 'Media Recorder Pro',
			imagePath: '/projects/media-recorder-pro.png',
			description:
				'A browser-based recorder for camera, microphone, and screen workflows. It was built to make recording states obvious and reduce user errors during start, pause, and save actions.',
			stack: ['Web APIs', 'Svelte', 'Interaction Design'],
			liveUrl: 'https://media-recorder-nine.vercel.app/',
			repoUrl: 'https://github.com/glejdinika/MediaRecorder',
			status: 'Live'
		},
		{
			title: 'SEO Web',
			imagePath: '/projects/seo-web.png',
			description:
				'An SEO-focused landing page project built around semantic structure, metadata quality, and conversion-oriented sections. The goal was to improve discoverability while keeping content easy to scan.',
			stack: ['SEO', 'Semantic HTML', 'SvelteKit'],
			liveUrl: 'https://seo-web-xi.vercel.app/',
			repoUrl: 'https://github.com/glejdinika/SEO_Web',
			status: 'Live'
		},
		{
			title: 'Kanban Board Projekt',
			imagePath: '/projects/kanban-board-projekt.png',
			description:
				'A project management board that supports task prioritization and workflow tracking. This project highlights state management, drag-and-drop organization, and dashboard clarity for daily planning.',
			stack: ['Svelte', 'State Management', 'Dashboard UI'],
			liveUrl: 'https://kanban-board-projekt-glejdi.vercel.app/',
			repoUrl: 'https://github.com/glejdinika/Kanban-Board-Projekt_Glejdi',
			status: 'Live'
		},
		{
			title: 'Shake Dice',
			imagePath: '/projects/shake-dice.png',
			description:
				'An interaction-focused mini app where device movement triggers gameplay behavior. The project was used to practice event handling, motion feedback, and lightweight UI design for quick user understanding.',
			stack: ['JavaScript', 'Motion Events', 'Mobile UX'],
			liveUrl: 'https://dice-murex-alpha.vercel.app/',
			repoUrl: 'https://github.com/glejdinika/dice',
			status: 'Live'
		},
		{
			title: 'Find Location',
			imagePath: '/projects/find-location.png',
			description:
				'A location finder designed to help users quickly search, view, and understand places on a map interface. It demonstrates geolocation handling, search flow structure, and practical UI grouping.',
			stack: ['Maps', 'Search UX', 'Frontend Development'],
			liveUrl: 'https://find-location-three.vercel.app/',
			repoUrl: 'https://github.com/glejdinika/findLocation',
			status: 'Live'
		},
		{
			title: 'Ada Beach Bar',
			imagePath: '/projects/ada-beach-bar.png',
			description:
				'A business website concept for hospitality that combines visual branding with practical visitor actions. The project focuses on storytelling, menu and information structure, and clear call-to-action placement.',
			stack: ['Branding', 'Restaurant UI', 'Responsive Layout'],
			liveUrl: 'https://adabeachbar.vercel.app/',
			repoUrl: 'https://github.com/glejdinika/Adabeachbar',
			status: 'Live'
		}
	];

	const focusPoints = [
		'Translate business goals into practical, user-friendly interfaces',
		'Apply performance fundamentals: semantic HTML, efficient assets, and reusable components',
		'Deliver clear handoff and communication for teams and stakeholders'
	];

	const technologies = [
		{
			category: 'Frontend Development',
			items: [
				'JavaScript',
				'TypeScript',
				'React',
				'Svelte',
				'SvelteKit',
				'HTML',
				'CSS',
				'Tailwind CSS'
			]
		},
		{
			category: 'INSY (Information Systems)',
			items: ['Database fundamentals', 'Relational database design', 'Normalization basics']
		},
		{
			category: 'Design & Creative Tools',
			items: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe XD', 'Figma']
		},
		{
			category: '3D & Visual Production',
			items: [
				'Blender',
				'3D modeling fundamentals',
				'Scene composition',
				'Basic rendering workflows'
			]
		}
	];
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={pageDescription} />
	<meta
		name="keywords"
		content="Glejdi Nika, web developer portfolio, app developer portfolio, Svelte developer, React developer, frontend developer, HTL Shkoder Peter Mahringer"
	/>
	<meta name="robots" content="index,follow,max-image-preview:large" />
	<meta name="author" content="Glejdi Nika" />
	<link rel="canonical" href={canonicalPath} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={pageDescription} />
	<meta property="og:site_name" content="Glejdi Nika Portfolio" />
	<meta property="og:url" content={canonicalPath} />
	<meta property="og:image" content={socialPreviewImage} />
	<meta property="og:locale" content="en_US" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={pageDescription} />
	<meta name="twitter:image" content={socialPreviewImage} />
	{@html schemaHtml}
</svelte:head>

<main class="portfolio-shell">
	<header class="site-header">
		<div class="brand-lockup" aria-label="Glejdi Nika portfolio home">
			<div class="brand-mark">GN</div>
			<div>
				<p class="brand-name">Glejdi Nika</p>
				<p class="brand-tagline">Web &amp; App Developer</p>
			</div>
		</div>

		<nav class="site-nav" aria-label="Primary">
			{#each navLinks as link (link.label)}
				<a href={`${homeHref}${link.href}`}>{link.label}</a>
			{/each}
		</nav>
	</header>

	<section class="hero" aria-labelledby="hero-title">
		<div class="hero-copy">
			<p class="eyebrow">HTL Shkoder Peter Mahringer · Web and App Development</p>
			<h1 id="hero-title">Glejdi Nika</h1>
			<p class="hero-lead">
				I am a Web and App Development graduate from HTL Shkoder Peter Mahringer. I build clean,
				responsive, and user-focused web experiences for real product needs.
			</p>

			<div class="hero-actions">
				<a class="button button--primary" href={`${homeHref}#projects`}>View Projects</a>
				<a class="button button--secondary" href={`${homeHref}#contact`}>Contact</a>
			</div>

			<div class="hero-meta" aria-label="Portfolio highlights">
				<div>
					<span class="meta-label">Education</span>
					<strong>HTL Shkoder Peter Mahringer</strong>
				</div>
				<div>
					<span class="meta-label">Specialization</span>
					<strong>Web and App Development</strong>
				</div>
				<div>
					<span class="meta-label">Focus</span>
					<strong>Performance · UX · Accessibility</strong>
				</div>
			</div>
		</div>

		<aside class="hero-panel" aria-label="Portfolio snapshot">
			<div class="status-pill">Selected work · 7 projects</div>
			<div class="hero-panel__card">
				<p class="hero-panel__label">What I prioritize</p>
				<ul>
					{#each highlights as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
		</aside>
	</section>

	<section class="section" id="about" aria-labelledby="about-title">
		<div class="section-heading">
			<p class="section-kicker">About</p>
			<h2 id="about-title">Professional, practical, and ready for team environments</h2>
		</div>

		<div class="about-grid">
			<div class="about-card about-card--summary">
				<p>
					I recently completed my Web and App Development specialization at HTL Shkoder Peter
					Mahringer. I focus on building interfaces that are clear, reliable, and easy to use.
				</p>
				<p>
					My approach combines frontend engineering with visual thinking, so products look
					professional while staying practical for real users and business goals.
				</p>
			</div>

			<div class="about-card about-card--focus">
				<ul>
					{#each focusPoints as point (point)}
						<li>{point}</li>
					{/each}
				</ul>
			</div>
		</div>
	</section>

	<section class="section" id="projects" aria-labelledby="projects-title">
		<div class="section-heading section-heading--projects">
			<div>
				<p class="section-kicker">Projects</p>
				<h2 id="projects-title">Selected projects and what each one was built to solve</h2>
			</div>
			<p class="section-note">
				Each project includes a short purpose-focused description, key technologies, and direct
				links so recruiters can evaluate both implementation and presentation.
			</p>
		</div>

		<div class="projects-grid">
			{#each projects as project (project.title)}
				<article class="project-card">
					<div class="project-media">
						<img
							src={project.imagePath}
							alt={project.title}
							loading="lazy"
							width="1200"
							height="720"
						/>
						<span class="project-status">{project.status}</span>
					</div>

					<div class="project-body">
						<div class="project-header">
							<h3>{project.title}</h3>
							<p>{project.description}</p>
						</div>

						<ul class="stack-list" aria-label={`Tech stack for ${project.title}`}>
							{#each project.stack as item (item)}
								<li>{item}</li>
							{/each}
						</ul>

						<div class="project-links">
							<a href={project.repoUrl} target="_blank" rel="noreferrer">GitHub repo</a>
							{#if project.liveUrl}
								<a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo</a>
							{:else}
								<span class="project-links__placeholder">Live demo coming soon</span>
							{/if}
						</div>
					</div>
				</article>
			{/each}
		</div>
	</section>

	<section class="section" id="technologies" aria-labelledby="technologies-title">
		<div class="section-heading section-heading--projects">
			<div>
				<p class="section-kicker">Technologies</p>
				<h2 id="technologies-title">Tools and platforms I have worked with and learned</h2>
			</div>
			<p class="section-note">
				My skill set combines frontend development, design tooling, and 3D fundamentals to support
				both technical implementation and visual quality.
			</p>
		</div>

		<div class="tech-grid">
			{#each technologies as group (group.category)}
				<article class="tech-card">
					<h3>{group.category}</h3>
					<ul class="tech-list">
						{#each group.items as item (item)}
							<li>{item}</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<section class="section contact-section" id="contact" aria-labelledby="contact-title">
		<div class="section-heading">
			<p class="section-kicker">Contact</p>
			<h2 id="contact-title">Contact details</h2>
		</div>

		<div class="contact-grid">
			<form class="contact-form" onsubmit={handleContactSubmit}>
				<label>
					<span>Full name</span>
					<input type="text" name="name" placeholder="Your full name" required />
				</label>

				<label>
					<span>Email</span>
					<input type="email" name="email" placeholder="your@email.com" required />
				</label>

				<label>
					<span>Company (optional)</span>
					<input type="text" name="company" placeholder="Company name" />
				</label>

				<label>
					<span>Subject</span>
					<input
						type="text"
						name="subject"
						placeholder="Job opportunity / Project inquiry"
						required
					/>
				</label>

				<label>
					<span>Message</span>
					<textarea name="message" placeholder="Write your message..." rows="6" required></textarea>
				</label>

				<button class="button button--primary button--full" type="submit" disabled={isSending}>
					{#if isSending}Sending...{:else}Send message{/if}
				</button>

				{#if contactFeedback}
					<p class={`form-feedback form-feedback--${contactFeedbackType}`}>{contactFeedback}</p>
				{/if}
			</form>

			<div class="contact-side">
				<div class="contact-card">
					<p class="contact-card__label">Direct details</p>
					<p class="info-label">Email</p>
					<p class="info-value">{contactEmail}</p>
					<p class="info-label">Phone</p>
					<a class="info-value info-link" href={`tel:${contactPhone}`}>{contactPhone}</a>
				</div>

				<div class="contact-card">
					<p class="contact-card__label">Availability</p>
					<p>
						Open to junior frontend and web development opportunities. Messages sent with this form
						include your sender details and arrive directly in my inbox.
					</p>
				</div>

				<div class="contact-card">
					<p class="contact-card__label">GitHub</p>
					<a class="email-link" href={contactGitHub} target="_blank" rel="noreferrer">
						github.com/glejdinika
					</a>
				</div>
			</div>
		</div>
	</section>

	<footer class="site-footer">
		<p>Glejdi Nika · Web &amp; App Developer</p>
	</footer>
</main>
