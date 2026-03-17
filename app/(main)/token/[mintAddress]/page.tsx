"use client";

import { useEffect, useState } from "react";
import { useConnection } from "@solana/wallet-adapter-react";
import { PublicKey } from "@solana/web3.js";
import { getMint } from "@solana/spl-token";

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  mplTokenMetadata,
  fetchMetadataFromSeeds,
} from "@metaplex-foundation/mpl-token-metadata";
import { publicKey } from "@metaplex-foundation/umi";

import { useParams } from "next/navigation"; // ✅ IMPORTANT

function cleanString(str: string) {
  return str.replace(/\0/g, "").trim();
}

const TokenDetails = () => {
  const { mintAddress } = useParams(); // ✅ FIXED

  const { connection } = useConnection();

  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [tokenData, setTokenData] = useState<any>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    async function fetchToken() {
      if (!mounted || !mintAddress) return;

      try {
        setLoading(true);

        const mintPubkey = new PublicKey(mintAddress as string);

        const mintInfo = await getMint(connection, mintPubkey);

        let name = "Unknown";
        let symbol = "TKN";
        let uri = "";
        let image = null;

        try {
          const umi = createUmi(connection.rpcEndpoint).use(mplTokenMetadata());

          const metadata = await fetchMetadataFromSeeds(umi, {
            mint: publicKey(mintAddress as string),
          });

          name = cleanString(metadata.name);
          symbol = cleanString(metadata.symbol);
          uri = cleanString(metadata.uri);

          if (uri && uri.startsWith("http")) {
            const res = await fetch(uri);
            const json = await res.json();
            image = json?.image;
          }
        } catch (err) {
          console.log("Metadata not found:", err);
        }

        setTokenData({
          supply: Number(mintInfo.supply) / 10 ** mintInfo.decimals,
          decimals: mintInfo.decimals,
          name,
          symbol,
          image,
          uri,
        });
      } catch (err) {
        console.log("ERROR:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchToken();
  }, [connection, mounted, mintAddress]);

  if (!mounted) return null;

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading token...</p>;
  }

  if (!tokenData) {
    return <p className="text-sm text-red-400">Token not found</p>;
  }

  return (
    <div className="p-6 max-w-xl mx-auto">
      <div className="rounded-lg border border-border p-4 space-y-3">
        <div className="flex items-center gap-3">
          {tokenData.image ? (
            <img src={tokenData.image} className="w-12 h-12 rounded-full" />
          ) : (
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-xs">
              {tokenData.symbol.slice(0, 2)}
            </div>
          )}

          <div>
            <p className="font-medium">{tokenData.name}</p>
            <p className="text-xs text-muted-foreground">{tokenData.symbol}</p>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          <p>Decimals: {tokenData.decimals}</p>
          <p>Supply: {tokenData.supply}</p>
        </div>
      </div>
    </div>
  );
};

export default TokenDetails;
