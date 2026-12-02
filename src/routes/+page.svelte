<script lang="ts">
	import DataFlow from '#lib/components/DataFlow.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import { credentials, experience, expertise, profile } from '#lib/profile.js';

	const year = new Date().getFullYear();
</script>

<svelte:head>
	<title>{profile.name} — Data Engineer & Cloud Builder</title>
	<meta name="description" content={profile.description} />
	<link rel="canonical" href={`${profile.url}/`} />
	<meta property="og:type" content="website" />
	<meta property="og:locale" content="en_US" />
	<meta property="og:site_name" content={profile.name} />
	<meta property="og:title" content={`${profile.name} — Data Engineer & Cloud Builder`} />
	<meta property="og:description" content={profile.description} />
	<meta property="og:url" content={`${profile.url}/`} />
	<meta name="twitter:card" content="summary" />
	<meta name="twitter:title" content={`${profile.name} — Data Engineer & Cloud Builder`} />
	<meta name="twitter:description" content={profile.description} />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>

<header class="site-header">
	<div class="container header-inner">
		<a class="wordmark" href="#home" aria-label="Chairul Rozikin, back to top"><span class="monogram">cr<span>.</span></span><span class="wordmark-name">chairul rozikin</span></a>
		<nav aria-label="Main navigation">
			<a href="#expertise">Expertise</a>
			<a href="#experience">Experience</a>
			<a href="#about">About</a>
			<a class="nav-contact" href={profile.linkedin} target="_blank" rel="noreferrer">Let’s connect<span class="sr-only"> (opens in a new tab)</span></a>
		</nav>
	</div>
</header>

<main id="main">
	<section id="home" class="hero container" aria-labelledby="hero-heading">
		<div class="hero-copy">
			<p class="eyebrow"><span class="accent-line"></span> DATA ENGINEER & CLOUD BUILDER</p>
			<h1 id="hero-heading">Chairul<br />Rozikin<span class="accent">.</span></h1>
			<p class="hero-statement">Building the systems behind<br class="desktop-break" /> better decisions.</p>
			<p class="hero-description">{profile.intro}</p>
			<div class="hero-actions">
				<a class="button button-primary" href={`mailto:${profile.email}`}><Icon name="mail" size={19} /> Get in touch</a>
				<a class="text-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={19} /> LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>
			</div>
			<p class="location"><Icon name="location" size={16} /> {profile.location}<span class="location-divider">/</span><span>Working remotely</span></p>
		</div>
		<div class="hero-visual"><DataFlow /></div>
	</section>

	<div class="experience-strip container" aria-label="Selected companies">
		<p class="small-label">EXPERIENCE ACROSS</p>
		<div class="company-logos">
			<a href="https://www.vizalogix.com/" target="_blank" rel="noreferrer">
				<img src="/logos/vizalogix.png" alt="Vizalogix" width="160" height="48" loading="lazy" decoding="async" />
				<span class="sr-only"> (opens in a new tab)</span>
			</a>
			<a href="https://populix.co/id" target="_blank" rel="noreferrer">
				<img src="/logos/populix.svg" alt="Populix" width="160" height="48" loading="lazy" decoding="async" />
				<span class="sr-only"> (opens in a new tab)</span>
			</a>
			<a href="https://bithealth.co.id/" target="_blank" rel="noreferrer">
				<img src="/logos/bithealth.svg" alt="BitHealth" width="160" height="48" loading="lazy" decoding="async" />
				<span class="sr-only"> (opens in a new tab)</span>
			</a>
			<a href="https://www.siloamhospitals.com/" target="_blank" rel="noreferrer">
				<img src="/logos/siloam.png" alt="Siloam Hospitals" width="160" height="48" loading="lazy" decoding="async" />
				<span class="sr-only"> (opens in a new tab)</span>
			</a>
		</div>
	</div>

	<section id="expertise" class="section container" aria-labelledby="expertise-heading">
		<div class="section-heading">
			<div><p class="eyebrow">WHAT I BRING</p><h2 id="expertise-heading">A wider view.<br />A practical approach.</h2></div>
			<p class="section-intro">Good engineering connects the pieces.<br />I work across the stack to make that happen.</p>
		</div>
		<div class="expertise-grid">
			{#each expertise as item}
				<article class="expertise-card">
					<div class="expertise-icon"><Icon name={item.icon} size={29} /></div>
					<h3>{item.title}</h3><p>{item.description}</p>
					<ul class="tool-list" aria-label={`${item.title} Technologies and skills`}>
						{#each item.tools as tool}<li>{tool}</li>{/each}
					</ul>
				</article>
			{/each}
		</div>
	</section>

	<section id="experience" class="section experience-section" aria-labelledby="experience-heading">
		<div class="container experience-layout">
			<div class="experience-heading"><p class="eyebrow">SELECTED EXPERIENCE</p><h2 id="experience-heading">Built through<br />real-world work.</h2><p>Different industries. Different challenges.<br />The same curiosity to make things work better.</p><span class="experience-decoration" aria-hidden="true">{ '{' } experience { '}' }</span></div>
			<ol class="timeline">
				{#each experience as job}
					<li class:current={job.current}>
						<div class="job-topline"><span class="job-period">{job.period}</span>{#if job.current}<span class="current-label">Current role</span>{/if}</div>
						<h3>{job.company}{#if job.context}<span class="company-context"> / {job.context}</span>{/if}</h3>
						<p class="job-role">{job.role}</p><p class="job-summary">{job.summary}</p>
						<ul class="job-tags" aria-label="Areas of work">{#each job.tags as tag}<li>{tag}</li>{/each}</ul>
					</li>
				{/each}
			</ol>
		</div>
	</section>

	<section id="about" class="section container" aria-labelledby="about-heading">
		<div class="about-layout">
			<div class="about-heading"><p class="eyebrow">THE PERSON BEHIND THE PIPELINES</p><h2 id="about-heading">Curious by nature.<br />Practical by choice.</h2></div>
			<div class="about-copy">
				<p>{profile.about}</p>
				<p>I enjoy the space where hands-on engineering meets collaboration: making complex ideas clearer, sharing what I learn, and helping a team move forward.</p>
				<ul class="education" aria-label="Education">
					<li class="education-entry">
						<span class="education-icon" aria-hidden="true"><Icon name="graduation" size={26} /></span>
						<div><span class="education-title">Computer Science</span><span class="education-detail">Universitas Budi Luhur · 2013–2017</span></div>
					</li>
					<li class="education-entry">
						<span class="education-icon" aria-hidden="true"><Icon name="graduation" size={26} /></span>
						<div><span class="education-title">Computer Science · Student exchange</span><span class="education-detail">Universitas Gadjah Mada · 2015–2016</span></div>
					</li>
				</ul>
			</div>
		</div>
		<div class="credentials-heading"><h3>Always learning.</h3><p>A few credentials along the way.</p></div>
		<ul class="credentials-grid" aria-label="Selected professional certifications">
			{#each credentials as credential}
				<li><div class="credential-mark" aria-hidden="true">{#if credential.mark === 'google'}<img src="/logos/google.png" alt="" width="28" height="28" loading="lazy" decoding="async" />{:else}<img src="/logos/aws.png" alt="" width="36" height="28" loading="lazy" decoding="async" />{/if}</div><div><p class="credential-issuer">{credential.issuer}</p><h4>{credential.name}</h4></div></li>
			{/each}
		</ul>
	</section>

	<section id="contact" class="contact-section" aria-labelledby="contact-heading">
		<div class="container contact-inner"><div><p class="eyebrow">GOOD WORK STARTS WITH A CONVERSATION</p><h2 id="contact-heading">Let’s connect<span class="accent">.</span></h2><p>Have a challenge in mind, a question, or a shared interest?<br />I’d be glad to hear from you.</p></div><div class="contact-actions"><a class="button button-primary" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" size={20} />Let's connect<span class="sr-only"> (opens in a new tab)</span></a><a class="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a></div></div>
	</section>
</main>

<footer class="container site-footer"><a class="footer-name" href="#home">Chairul Rozikin<span class="accent">.</span></a><p>Thoughtful engineering. Useful things.</p><div><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a><span class="copyright">© {year}</span></div></footer>
