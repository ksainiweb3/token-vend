"use client";

interface LivePreviewProps {
  name: string;
  symbol: string;
  decimals: number;
  price: string;
  image: string | null;
}

const LivePreview = ({
  name,
  symbol,
  decimals,
  price,
  image,
}: LivePreviewProps) => {
  return (
    <div className="surface-card">
      <div className="surface-inner">
        <p className="label-xs mb-3">Live Preview</p>

        <div className="flex items-start gap-3">
          <div className="w-14 h-14 rounded-md bg-surface overflow-hidden flex-shrink-0 border border-border">
            {image ? (
              <img
                src={image}
                alt={name || "Token"}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted text-lg font-mono">
                {symbol ? symbol.slice(0, 2) : "?"}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-base font-medium">{name || "Token Name"}</h3>
            <p className="text-xs font-mono text-muted">
              ${symbol || "SYMBOL"}
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-muted">Decimals</span>
            <span className="font-mono">{decimals}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted">Price</span>
            <span className="font-mono">{price || "0"} SOL</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted">Network</span>
            <span className="font-mono text-primary">Solana</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LivePreview;
