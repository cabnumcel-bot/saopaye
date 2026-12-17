export default async (req) => {
  const { paymentId, txid } = await req.json();
  const r = await fetch(`https://api.minepi.com/v2/payments/${paymentId}/complete`, {
    method: "POST",
    headers: {
      Authorization: `Key ${process.env.PI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ txid })
  });
  const data = await r.json();
  return Response.json(data, { status: r.status });
};
export const config = { path: "/api/complete" };