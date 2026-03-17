import * as anchor from "@coral-xyz/anchor";
import { TokenFactory } from "../target/types/token_factory";
import { Keypair } from "@solana/web3.js";

describe("token-factory-program", () => {
  // Configure the client to use the local cluster.
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace
    .tokenFactoryProgram as anchor.Program<TokenFactory>;

  it("Is initialized!", async () => {
    let tokenMintAccount = Keypair.generate();
    const tx = await program.methods
      .createToken("Kartik", "KAR", "", 6)
      .accounts({
        tokenMint: tokenMintAccount.publicKey,
        user: provider.wallet.publicKey,
      })
      .rpc();

    console.log(tx);
  });
});
