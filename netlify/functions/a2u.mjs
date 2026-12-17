import * as StellarSdk from "@stellar/stellar-sdk";
const API = "https://api.minepi.com/v2";
const H = { Authorization: `Key ${process.env.PI_API_KEY}`, "Content-Type": "application/json" };
export default async (req) => {
  try {
    const { uid } = await req.json();
    const amount = 0.01;
    let r = await fetch(`${API}/payments`, {
      method: "POST", headers: H,
      body: JSON.stringify({ payment: { amount, memo: "Saopaye reward test", metadata: { type: "reward" }, uid } })
    });
    let payment = await r.json();
    if (!r.ok) return Response.json(payment, { status: r.status });
    const recipient = payment.recipient;
    const server = new StellarSdk.Horizon.Server("https://api.testnet.minepi.com");
    const keys = StellarSdk.Keypair.fromSecret(process.env.PI_WALLET_SEED);
    const account = await server.loadAccount(keys.publicKey());
    const baseFee = await server.fetchBaseFee();
    const tx = new StellarSdk.TransactionBuilder(account, {
      fee: String(baseFee), networkPassphrase: "Pi Testnet", timebounds: await server.fetchTimebounds(180)
    }).addOperation(StellarSdk.Operation.payment({
      destination: recipient, asset: StellarSdk.Asset.native(), amount: amount.toFixed(7)
    })).addMemo(StellarSdk.Memo.text(payment.identifier)).build();
    tx.sign(keys);
    const submitted = await server.submitTransaction(tx);
    r = await fetch(`${API}/payments/${payment.identifier}/complete`, {
      method: "POST", headers: H, body: JSON.stringify({ txid: submitted.hash })
    });
    payment = await r.json();
    return Response.json(payment, { status: r.status });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
};
export const config = { path: "/api/a2u" };