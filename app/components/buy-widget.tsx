"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

interface BuyWidgetProps {
  tokenSymbol: string;
  tokenPrice: number;
  tokenName: string;
}

const BuyWidget = ({ tokenSymbol, tokenPrice }: BuyWidgetProps) => {
  const [solAmount, setSolAmount] = useState("");

  const solValue = parseFloat(solAmount);
  const tokensReceived =
    !isNaN(solValue) && solValue > 0 ? (solValue / tokenPrice).toFixed(4) : "";

  const isValid = !isNaN(solValue) && solValue > 0;

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <h3 className="mb-4 text-sm font-medium">Swap</h3>

      {/* You Pay */}
      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">You Pay</label>

        <div className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
          <input
            className="flex-1 bg-transparent text-sm outline-none"
            placeholder="0.00"
            type="number"
            step="any"
            min="0"
            value={solAmount}
            onChange={(e) => setSolAmount(e.target.value)}
          />

          <span className="text-sm font-mono text-primary">SOL</span>
        </div>
      </div>

      {/* Arrow */}
      <div className="relative my-3 flex justify-center">
        <div className="rounded-full border border-border bg-background p-2">
          <ArrowDown size={14} className="text-muted-foreground" />
        </div>
      </div>

      {/* You Receive */}
      <div className="space-y-1">
        <label className="text-xs text-muted-foreground">You Receive</label>

        <div className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
          <input
            className="flex-1 bg-transparent text-sm outline-none"
            placeholder="0"
            readOnly
            value={tokensReceived}
          />

          <span className="text-sm font-mono text-muted-foreground">
            {tokenSymbol}
          </span>
        </div>
      </div>

      {/* Rate */}
      {isValid && (
        <div className="mt-3 rounded-md border border-border bg-muted p-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Rate</span>
            <span className="font-mono">
              1 {tokenSymbol} = {tokenPrice} SOL
            </span>
          </div>
        </div>
      )}

      <button
        disabled={!isValid}
        className="mt-4 w-full rounded-md bg-primary py-2 text-sm font-medium text-primary-foreground disabled:opacity-40"
      >
        Buy {tokenSymbol}
      </button>
    </div>
  );
};

export default BuyWidget;
