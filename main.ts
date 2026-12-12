// Boost make.fun's newest posts on X.
// Four quote posts by @Cyrabit, each quoting a different @makefunai post.
// POSTS.json at the repository root lists the same four addresses.
const posts: string[] = [
  "https://x.com/Cyrabit/status/2131586562047844639",
  "https://x.com/Cyrabit/status/2131586667190571455",
  "https://x.com/Cyrabit/status/2131586789827911776",
  "https://x.com/Cyrabit/status/2131586905976512543",
];

for (const post of posts) {
  console.log(post);
}
console.log(JSON.stringify({ posts }, null, 2));
