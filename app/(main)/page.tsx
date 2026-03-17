"use client";

import { useEffect, useState } from "react";

import { Keypair, PublicKey } from "@solana/web3.js";

import useProgram from "@/hooks/useProgram";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface TokenDetails {
  publicKey: PublicKey;
  account: {
    tokenMint: PublicKey;
    creator: PublicKey;
  };
}

const LandingPage = () => {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);
  const program = useProgram();
  const [allTokens, setAllTokens] = useState<TokenDetails[]>([]);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    async function getAllTokes() {
      if (!program) return;
      const tokens = await program.account.tokenPda.all();
      console.log(tokens);
      setAllTokens(tokens);
    }
    getAllTokes();
  }, [loading, program]);

  if (!mounted) return null;

  return (
    <div className="bg-background">
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="mb-8">
          <h1 className="mb-1 text-xl font-semibold tracking-tight">
            Deploy liquidity. Govern issuance.
          </h1>

          <p className="text-sm text-muted-foreground">
            Browse active tokens or deploy your own SPL token with
            program-governed minting.
          </p>
        </div>

        <div className="">
          <div className="">
            <p className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">
              Active Tokens
            </p>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {allTokens.map((token) => (
                <Link
                  key={token.publicKey.toString()}
                  href={`/token/${token.account.tokenMint.toString()}`}
                  className="block"
                >
                  <div className="group cursor-pointer rounded-lg border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/30">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="truncate text-sm font-medium">
                            {token.account.tokenMint.toString()}
                          </h3>

                          <ArrowUpRight
                            size={14}
                            className="opacity-0 text-muted-foreground transition-opacity group-hover:opacity-100"
                          />
                        </div>

                        <p className="text-xs font-mono text-muted-foreground">
                          Created By {token.account.creator.toString()}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-2 border-t border-border pt-3"></div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
