const API_URL = (process.env.API_URL || 'http://localhost:5000').replace(/\/+$/, '')

const posts = [
  {
    title: 'Three containers, one command: my first Docker Compose stack',
    excerpt:
      'Mongo, Express and React in one file. It took four attempts before the frontend stopped calling the wrong host.',
    author: 'Supriya Mandal',
    tags: ['docker', 'compose'],
    coverImage: '/covers/containers.svg',
    content: `The first version of my compose file had the backend pointing at localhost. Inside a container, localhost is the container itself, so the API kept trying to reach a database that was not there. The fix was one line: use the service name, mongo, as the host.

What surprised me is how much the healthcheck matters. Without it, the backend starts, fails to connect, and exits. With a healthcheck on the database and depends_on condition service_healthy, the API waits until Mongo is actually ready to accept connections.

Now docker compose up builds three services, creates a network, mounts a named volume and starts everything in the right order. The whole stack comes up in about twenty seconds on this laptop.`,
  },
  {
    title: 'What I got wrong about React build-time environment variables',
    excerpt:
      'Vite replaces import.meta.env at build time. That means the API URL is frozen into the JavaScript bundle.',
    author: 'Supriya Mandal',
    tags: ['react', 'vite'],
    coverImage: '/covers/blueprint.svg',
    content: `I changed VITE_API_URL on the server, redeployed, and the frontend still called the old address. The reason is simple once you see it: Vite does a text replacement during the build. The value is baked into the bundle, so changing an environment variable later does nothing.

My first fix was a Docker build argument, which meant rebuilding the image for every host. Halfway through I switched to a small config file that nginx serves, filled from the API_URL variable when the container starts. The bundle reads that first, so one image works on my laptop and in the cloud without a rebuild.

The lesson I wrote on a sticky note: for the frontend, the environment variable is an input to the build, not to the container.`,
  },
  {
    title: 'A CI pipeline that actually fails when I break something',
    excerpt:
      'A workflow that always passes is decoration. I broke a test on purpose to check mine was real.',
    author: 'Supriya Mandal',
    tags: ['github-actions', 'testing'],
    coverImage: '/covers/pipeline.svg',
    content: `My first workflow installed dependencies and ran the build. It went green every time, including the time I deleted a validation rule by accident. That told me it was not testing anything useful.

Now the backend job starts a MongoDB service container, waits for it, then runs ESLint and thirteen Vitest tests against a real database. The frontend job lints and builds. Both run on every push and every pull request.

To prove the pipeline was not lying, I removed the title check from the validator, pushed, and watched the run go red in forty seconds. Then I put it back.`,
  },
  {
    title: 'Cold starts on a free tier are a feature, not a bug',
    excerpt:
      'Render puts a free service to sleep after fifteen minutes. The first request after that takes about a minute.',
    author: 'Supriya Mandal',
    tags: ['render', 'deployment'],
    coverImage: '',
    content: `The first time I opened the deployed link after lunch, I thought the deployment was broken. A loading page sat there for almost a minute, then the blog appeared. That is the free tier waking up.

Render spins down a free web service after fifteen minutes without traffic and starts it again on the next request. For a college submission this is fine, as long as you know it happens. I hit the health endpoint before taking screenshots and wait for the JSON to come back.

The honest trade-off: zero rupees, one minute of waiting.`,
  },
  {
    title: 'MongoDB Atlas: the IP allowlist bit me for an hour',
    excerpt:
      'The connection string was correct, the password was correct, and the backend still timed out.',
    author: 'Supriya Mandal',
    tags: ['mongodb', 'atlas'],
    coverImage: '/covers/blueprint.svg',
    content: `Atlas blocks every address that is not on the project allowlist by default. My laptop was not on it, and neither was Render. The error message only says that the server selection timed out after thirty seconds, which sounds like a network problem rather than a permissions problem.

Adding my current IP fixed local development. For Render I had to allow 0.0.0.0/0, because free services do not have a fixed outbound address. That is a wider opening than I would like in production, and the report says so.

The second trap was the password. Special characters in a connection string have to be percent encoded, so an @ in the password breaks the URI in a way that looks like a wrong host.`,
  },
]

async function main() {
  const health = await fetch(`${API_URL}/api/health`).then((res) => res.json())
  console.log(`API at ${API_URL}:`, health.data.status)

  for (const post of posts) {
    const response = await fetch(`${API_URL}/api/blogs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post),
    })
    const body = await response.json()
    if (!response.ok) {
      console.error('failed:', post.title, body)
      process.exitCode = 1
      continue
    }
    console.log(`created ${body.data.id}  ${body.data.title}`)
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
