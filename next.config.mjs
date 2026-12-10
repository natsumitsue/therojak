// Where www.therojak.com/q-maid is served from.
// Default: the AWS Amplify app. To fall back to the old Vercel + Supabase version,
// set QMAID_ORIGIN=https://q-maid-prototype.vercel.app in this Vercel project and redeploy.
const qmaidOrigin = (process.env.QMAID_ORIGIN || "https://aws-migration.d2fl852xev9944.amplifyapp.com").replace(/\/$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Q-Maid runs as its own app; serve it at /q-maid.
  async rewrites() {
    // beforeFiles so in-app page loads (RSC requests) are forwarded before Vercel handles them.
    return {
      beforeFiles: [
        { source: "/q-maid.rsc", destination: `${qmaidOrigin}/q-maid` },
        { source: "/q-maid", destination: `${qmaidOrigin}/q-maid` },
        { source: "/q-maid/:path*", destination: `${qmaidOrigin}/q-maid/:path*` },
      ],
    };
  },
};

export default nextConfig;
