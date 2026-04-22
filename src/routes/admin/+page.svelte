<script>
	let { data, form } = $props();

	function formatDate(dateValue) {
		const date = new Date(dateValue);
		return Number.isNaN(date.getTime()) ? dateValue : date.toLocaleString();
	}
</script>

<svelte:head>
	<title>Admin Inbox | Glejdi Nika</title>
	<meta name="robots" content="noindex,nofollow" />
</svelte:head>

<main class="admin-shell">
	{#if data.isAdmin}
		<section class="admin-card">
			<h1>Admin Inbox</h1>
			<p>Authenticated. Only your current admin session can read these messages.</p>

			<form method="POST" action="?/logout">
				<button type="submit">Logout</button>
			</form>
		</section>

		{#if data.messages.length > 0}
			<section class="messages-list">
				{#each data.messages as message (message.id)}
					<article class="message-item">
						<header>
							<h2>{message.subject}</h2>
							<p>{formatDate(message.createdAt)}</p>
						</header>
						<p><strong>From:</strong> {message.name} ({message.email})</p>
						{#if message.company}
							<p><strong>Company:</strong> {message.company}</p>
						{/if}
						<p class="body">{message.message}</p>
					</article>
				{/each}
			</section>
		{:else}
			<section class="admin-card empty-state">
				<p>No messages yet.</p>
			</section>
		{/if}
	{:else}
		<section class="admin-card">
			<h1>Admin Login</h1>
			<p>Enter your admin password to access messages.</p>

			<form class="admin-form" method="POST" action="?/login">
				<label>
					<span>Admin password</span>
					<input
						type="password"
						name="password"
						autocomplete="current-password"
						placeholder="Enter password"
						required
					/>
				</label>
				<button type="submit">Login</button>
			</form>

			{#if form?.loginError}
				<p class="error">{form.loginError}</p>
			{/if}
		</section>
	{/if}
</main>

<style>
	.admin-shell {
		max-width: 980px;
		margin: 2rem auto 4rem;
		padding: 0 1rem;
		display: grid;
		gap: 1rem;
	}

	.admin-card,
	.message-item {
		background: rgba(12, 18, 35, 0.7);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 0.8rem;
		padding: 1rem;
	}

	h1,
	h2 {
		margin: 0 0 0.5rem 0;
	}

	.admin-form {
		display: grid;
		gap: 0.8rem;
		margin-top: 1rem;
	}

	label {
		display: grid;
		gap: 0.4rem;
	}

	input,
	button {
		font: inherit;
		padding: 0.7rem 0.8rem;
		border-radius: 0.6rem;
		border: 1px solid rgba(255, 255, 255, 0.2);
	}

	button {
		cursor: pointer;
		font-weight: 600;
	}

	.messages-list {
		display: grid;
		gap: 1rem;
	}

	.message-item header {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		align-items: flex-start;
	}

	.message-item p {
		margin: 0.4rem 0;
	}

	.body {
		white-space: pre-wrap;
		line-height: 1.5;
	}

	.error {
		color: #fecaca;
	}

	.empty-state {
		text-align: center;
	}
</style>
