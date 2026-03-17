"use client";

import { Keypair } from "@solana/web3.js";
import useProgram from "@/hooks/useProgram";
import { useState } from "react";
import { useAnchorWallet, useConnection } from "@solana/wallet-adapter-react";
import { useRouter } from "next/navigation";

const CreateToken = () => {
  const anchorWallet = useAnchorWallet();
  const program = useProgram();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [mintAddress, setMintAddress] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [decimals, setDecimals] = useState(9);
  const [uri, setUri] = useState("");

  const { connection } = useConnection();

  async function handleCreateToken() {
    if (!program || !anchorWallet) return;
    const minKeyPair = Keypair.generate();
    try {
      setLoading(true);
      const tx = await program.methods
        .createToken(name, symbol, uri, decimals)
        .accounts({
          tokenMint: minKeyPair.publicKey,
          user: anchorWallet.publicKey,
        })
        .signers([minKeyPair])
        .rpc();

      await connection.confirmTransaction(tx, "confirmed");

      setMintAddress(minKeyPair.publicKey.toBase58());
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setName;
      setSymbol("");
      setDecimals(9);
      setUri("");
    }
  }

  return (
    <main className="flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-lg">
        <h1 className="text-xl font-semibold tracking-tight mb-1 text-center">
          Deploy Token
        </h1>

        <p className="text-sm text-muted-foreground mb-8 text-center">
          Configure and deploy a new SPL token with governed liquidity.
        </p>

        <div
          className={`rounded-lg border border-border bg-card p-5 space-y-5 transition ${
            loading ? "opacity-70 pointer-events-none" : ""
          }`}
        >
          <div className="space-y-1">
            <label className="text-xs text-muted-foreground">Token Name</label>

            <input
              disabled={loading}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="My Token"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Symbol</label>

              <input
                disabled={loading}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm uppercase outline-none focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="TKN"
                maxLength={7}
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-muted-foreground">Image</label>

              <input
                disabled={loading}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="https://..."
                value={uri}
                onChange={(e) => setUri(e.target.value)}
              />
            </div>

            <div className="space-y-1 col-span-2">
              <label className="text-xs text-muted-foreground">Decimals</label>

              <input
                disabled={loading}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
                type="number"
                min={0}
                max={18}
                value={decimals}
                onChange={(e) => setDecimals(parseInt(e.target.value) || 0)}
              />
            </div>
          </div>

          <button
            className="w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground disabled:opacity-40 flex items-center justify-center gap-2 cursor-pointer"
            onClick={handleCreateToken}
            disabled={loading}
          >
            {loading && (
              <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            )}
            {loading ? "Deploying..." : "Deploy Token"}
          </button>

          {mintAddress && (
            <div className="mt-4 p-3 rounded-md border border-green-500 bg-green-500/10 text-sm space-y-2">
              <p className="font-medium text-green-400">
                ✅ Token Created Successfully
              </p>

              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs">{mintAddress}</span>

                <button
                  onClick={() => navigator.clipboard.writeText(mintAddress)}
                  className="text-xs underline"
                >
                  Copy
                </button>
              </div>

              <a
                href={`https://explorer.solana.com/address/${mintAddress}?cluster=devnet`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 underline text-xs"
              >
                View on Solana Explorer ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default CreateToken;
