import { AnchorProvider, Program } from "@coral-xyz/anchor";
import {
  AnchorWallet,
  useAnchorWallet,
  useConnection,
} from "@solana/wallet-adapter-react";
import { useEffect, useState } from "react";

import idl from "../token-factory-program/target/idl/token_factory.json";

import { TokenFactory } from "../token-factory-program/target/types/token_factory";

export default function useProgram() {
  const { connection } = useConnection();
  const anchorWallet = useAnchorWallet();

  const [program, setProgram] = useState<Program<TokenFactory> | null>(null);

  useEffect(() => {
    if (!anchorWallet) return;
    const provider = new AnchorProvider(
      connection,
      anchorWallet as AnchorWallet,
      {},
    );
    const program = new Program<TokenFactory>(idl as any, provider);
    setProgram(program);
  }, [anchorWallet, connection]);

  return program;
}
