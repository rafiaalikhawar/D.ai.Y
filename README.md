# D.ai.Y

D.ai.Y is an AI-powered creative marketplace concept for generating, editing, and selling custom artwork on print-on-demand products.

The app includes:

- A marketplace-style homepage for browsing AI-enhanced art categories and products.
- A full-screen CreativeEditor SDK design workspace.
- Server-side DALL-E image generation through a Next.js API route.
- Artist onboarding content for selling art on products.
- Pricing and "how it works" pages.
- Clerk-powered sign-in and sign-up routes.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Clerk
- CreativeEditor SDK
- OpenAI API

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env.local` file with the required keys:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/
NEXT_PUBLIC_CESDK_API_KEY=
OPENAI_API_KEY=
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Important

Never commit `.env.local` or API keys. The OpenAI key is used only from the server-side image generation route.
