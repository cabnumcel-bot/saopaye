export default async (req) => {
  const { paymentId } = await req.json();
  const r = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/approve`, {
    method: "POST",
    headers: { Authorization: `Key ${process.env.PI_API_KEY}` }
  });
  const data = await r.json();
  return Response.json(data, { status: r.status });
};
export const config = { path: "/api/approve" };