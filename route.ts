export async function POST(req: Request) {
  const { prompt } = await req.json();

  const text = `🔥 Post Idea:\n${prompt}\n\n#AI #SocialMedia`;

  return Response.json({ text });
}
