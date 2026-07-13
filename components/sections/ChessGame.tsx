"use client";

import { useCallback, useMemo, useState } from "react";
import { Chess, type Move, type Square } from "chess.js";
import { Chessboard } from "react-chessboard";
import { Sticker } from "@/components/ui/Sticker";

type Mode = "two-player" | "vs-random";

const SEARCH_DEPTH = 3;
const MATE_SCORE = 1_000_000;

const VALUES: Record<string, number> = {
  p: 100,
  n: 320,
  b: 330,
  r: 500,
  q: 900,
  k: 20_000,
};

// 0..63 from white's POV, a1 = 0, h8 = 63.
const PST: Record<string, number[]> = {
  p: [
      0,  0,  0,  0,  0,  0,  0,  0,
      5, 10, 10,-20,-20, 10, 10,  5,
      5, -5,-10,  0,  0,-10, -5,  5,
      0,  0,  0, 20, 20,  0,  0,  0,
      5,  5, 10, 25, 25, 10,  5,  5,
     10, 10, 20, 30, 30, 20, 10, 10,
     50, 50, 50, 50, 50, 50, 50, 50,
      0,  0,  0,  0,  0,  0,  0,  0,
  ],
  n: [
    -50,-40,-30,-30,-30,-30,-40,-50,
    -40,-20,  0,  5,  5,  0,-20,-40,
    -30,  5, 10, 15, 15, 10,  5,-30,
    -30,  0, 15, 20, 20, 15,  0,-30,
    -30,  5, 15, 20, 20, 15,  5,-30,
    -30,  0, 10, 15, 15, 10,  0,-30,
    -40,-20,  0,  0,  0,  0,-20,-40,
    -50,-40,-30,-30,-30,-30,-40,-50,
  ],
  b: [
    -20,-10,-10,-10,-10,-10,-10,-20,
    -10,  5,  0,  0,  0,  0,  5,-10,
    -10, 10, 10, 10, 10, 10, 10,-10,
    -10,  0, 10, 10, 10, 10,  0,-10,
    -10,  5,  5, 10, 10,  5,  5,-10,
    -10,  0,  5, 10, 10,  5,  0,-10,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -20,-10,-10,-10,-10,-10,-10,-20,
  ],
  r: [
      0,  0,  0,  5,  5,  0,  0,  0,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
     -5,  0,  0,  0,  0,  0,  0, -5,
      5, 10, 10, 10, 10, 10, 10,  5,
      0,  0,  0,  0,  0,  0,  0,  0,
  ],
  q: [
    -20,-10,-10, -5, -5,-10,-10,-20,
    -10,  0,  5,  0,  0,  0,  0,-10,
    -10,  5,  5,  5,  5,  5,  0,-10,
      0,  0,  5,  5,  5,  5,  0, -5,
     -5,  0,  5,  5,  5,  5,  0, -5,
    -10,  0,  5,  5,  5,  5,  0,-10,
    -10,  0,  0,  0,  0,  0,  0,-10,
    -20,-10,-10, -5, -5,-10,-10,-20,
  ],
  k: [
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -30,-40,-40,-50,-50,-40,-40,-30,
    -20,-30,-30,-40,-40,-30,-30,-20,
    -10,-20,-20,-20,-20,-20,-20,-10,
     20, 20,  0,  0,  0,  0, 20, 20,
     20, 30, 10,  0,  0, 10, 30, 20,
  ],
};

function evaluate(g: Chess): number {
  // Centipawn score from white's perspective.
  const board = g.board();
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (!piece) continue;
      const whiteIdx = (7 - r) * 8 + f;
      const mirroredIdx = r * 8 + f;
      const base = VALUES[piece.type];
      const pst = PST[piece.type];
      if (piece.color === "w") score += base + pst[whiteIdx];
      else score -= base + pst[mirroredIdx];
    }
  }
  return score;
}

function orderMoves(moves: Move[]): Move[] {
  return moves.slice().sort((a, b) => {
    const av =
      (a.captured ? VALUES[a.captured] - VALUES[a.piece] / 10 : 0) +
      (a.promotion ? VALUES[a.promotion] : 0);
    const bv =
      (b.captured ? VALUES[b.captured] - VALUES[b.piece] / 10 : 0) +
      (b.promotion ? VALUES[b.promotion] : 0);
    return bv - av;
  });
}

function negamax(
  g: Chess,
  depth: number,
  alpha: number,
  beta: number,
  color: number,
): number {
  if (g.isCheckmate()) return -MATE_SCORE - depth;
  if (g.isDraw() || g.isStalemate() || g.isThreefoldRepetition()) return 0;
  if (depth === 0) return color * evaluate(g);

  let best = -Infinity;
  for (const m of orderMoves(g.moves({ verbose: true }))) {
    g.move(m);
    const score = -negamax(g, depth - 1, -beta, -alpha, -color);
    g.undo();
    if (score > best) best = score;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  return best;
}

function searchBestMove(g: Chess, depth: number): Move | null {
  const moves = g.moves({ verbose: true });
  if (moves.length === 0) return null;
  const color = g.turn() === "w" ? 1 : -1;
  const ordered = orderMoves(moves);

  let bestScore = -Infinity;
  const scored: { move: Move; score: number }[] = [];
  let alpha = -Infinity;
  const beta = Infinity;
  for (const m of ordered) {
    g.move(m);
    const score = -negamax(g, depth - 1, -beta, -alpha, -color);
    g.undo();
    scored.push({ move: m, score });
    if (score > bestScore) bestScore = score;
    if (score > alpha) alpha = score;
  }
  // Tiny randomness: pick uniformly among moves within 8 cp of the best so
  // the bot doesn't repeat identical games.
  const top = scored.filter((s) => s.score >= bestScore - 8);
  return top[Math.floor(Math.random() * top.length)].move;
}

export function ChessGame() {
  const [game, setGame] = useState(() => new Chess());
  const [mode, setMode] = useState<Mode>("vs-random");
  const [selected, setSelected] = useState<Square | null>(null);
  const [, setTick] = useState(0);

  const refresh = useCallback(() => setTick((n) => n + 1), []);

  const playEngineReply = useCallback((g: Chess) => {
    const best = searchBestMove(g, SEARCH_DEPTH);
    if (best) g.move(best);
  }, []);

  const tryMove = useCallback(
    (from: Square, to: Square): boolean => {
      try {
        const move = game.move({ from, to, promotion: "q" });
        if (!move) return false;
        if (mode === "vs-random" && !game.isGameOver()) {
          setTimeout(() => {
            playEngineReply(game);
            refresh();
          }, 250);
        }
        setSelected(null);
        refresh();
        return true;
      } catch {
        return false;
      }
    },
    [game, mode, playEngineReply, refresh],
  );

  const onDrop = useCallback(
    (from: string, to: string): boolean => tryMove(from as Square, to as Square),
    [tryMove],
  );

  const onSquareClick = useCallback(
    (square: string) => {
      const sq = square as Square;
      if (selected) {
        if (sq === selected) {
          setSelected(null);
          return;
        }
        const moved = tryMove(selected, sq);
        if (moved) return;
        const piece = game.get(sq);
        if (piece && piece.color === game.turn()) {
          setSelected(sq);
          return;
        }
        setSelected(null);
        return;
      }
      const piece = game.get(sq);
      if (piece && piece.color === game.turn()) setSelected(sq);
    },
    [game, selected, tryMove],
  );

  const customSquareStyles = useMemo(() => {
    if (!selected) return {};
    const styles: Record<string, React.CSSProperties> = {
      [selected]: { boxShadow: "inset 0 0 0 4px #39ff14" },
    };
    for (const m of game.moves({ square: selected, verbose: true })) {
      styles[m.to] = {
        background:
          "radial-gradient(circle, rgba(57,255,20,0.55) 22%, transparent 24%)",
      };
    }
    return styles;
  }, [game, selected]);

  const reset = useCallback(() => {
    setGame(new Chess());
    setSelected(null);
    refresh();
  }, [refresh]);

  const undo = useCallback(() => {
    game.undo();
    if (mode === "vs-random") game.undo();
    refresh();
  }, [game, mode, refresh]);

  const status = useMemo(() => {
    if (game.isCheckmate())
      return `Checkmate — ${game.turn() === "w" ? "Black" : "White"} wins`;
    if (game.isStalemate()) return "Stalemate";
    if (game.isDraw()) return "Draw";
    if (game.isCheck())
      return `${game.turn() === "w" ? "White" : "Black"} is in check`;
    return `${game.turn() === "w" ? "White" : "Black"} to move`;
  }, [game]);

  const moves = game.history();

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="mx-auto w-full max-w-[640px]">
        <div className="rounded-3xl border-2 border-ink bg-canvas p-3 shadow-[8px_8px_0_var(--accent)]">
          <Chessboard
            position={game.fen()}
            onPieceDrop={onDrop}
            onSquareClick={onSquareClick}
            customSquareStyles={customSquareStyles}
            boardOrientation="white"
            customDarkSquareStyle={{ backgroundColor: "#6a4c9c" }}
            customLightSquareStyle={{ backgroundColor: "#f3eefb" }}
            customBoardStyle={{
              borderRadius: 12,
              boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.12)",
            }}
            arePiecesDraggable={!game.isGameOver()}
          />
        </div>
      </div>

      <aside className="flex flex-col gap-6">
        <div>
          <Sticker variant="violet" rotate={-3} className="mb-3">
            ♞ Status
          </Sticker>
          <p className="font-display text-2xl tracking-tightest text-ink">
            {status}
          </p>
        </div>

        <div>
          <p className="mb-2 text-xs font-mono uppercase tracking-widest text-ink-muted">
            Mode
          </p>
          <div className="flex gap-2">
            <ModeButton
              active={mode === "two-player"}
              onClick={() => {
                setMode("two-player");
                reset();
              }}
            >
              Two-player
            </ModeButton>
            <ModeButton
              active={mode === "vs-random"}
              onClick={() => {
                setMode("vs-random");
                reset();
              }}
            >
              vs. Random
            </ModeButton>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={reset}
            className="rounded-full border-2 border-ink bg-accent px-4 py-2 text-sm font-medium text-canvas shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5"
          >
            New game
          </button>
          <button
            onClick={undo}
            disabled={moves.length === 0}
            className="rounded-full border-2 border-ink bg-canvas px-4 py-2 text-sm font-medium text-ink shadow-[4px_4px_0_var(--ink)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Undo
          </button>
        </div>

        <div>
          <p className="mb-2 text-xs font-mono uppercase tracking-widest text-ink-muted">
            Moves · {moves.length}
          </p>
          <div className="max-h-[260px] overflow-y-auto rounded-2xl border border-ink/15 bg-canvas p-3 font-mono text-sm">
            {moves.length === 0 ? (
              <p className="text-ink-muted">No moves yet — white to start.</p>
            ) : (
              <ol className="grid grid-cols-2 gap-x-4 gap-y-1">
                {pairMoves(moves).map(([w, b], i) => (
                  <li key={i} className="contents">
                    <span className="text-ink-muted">
                      {i + 1}. <span className="text-ink">{w}</span>
                    </span>
                    <span className="text-ink">{b ?? ""}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={
        active
          ? "rounded-full border-2 border-ink bg-ink px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-canvas"
          : "rounded-full border-2 border-ink/30 bg-canvas px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-ink-muted hover:border-ink hover:text-ink"
      }
    >
      {children}
    </button>
  );
}

function pairMoves(moves: string[]): [string, string | undefined][] {
  const out: [string, string | undefined][] = [];
  for (let i = 0; i < moves.length; i += 2) {
    out.push([moves[i], moves[i + 1]]);
  }
  return out;
}
