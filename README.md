# Boost-X Daily 20261208-2000

This entry scores from four quote posts by @KittGao promoting make.fun. Each post quotes a different post from @makefunai and carries the play code `makefun-oakleaf-medal-flint`, so every repost, quote and like the four posts earn counts toward the entry's score in the $100 top-50 pool.

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the bot directory, checks it is an object whose `posts` list holds 1 to 4 valid X post URLs, and writes an exact byte copy to the output directory as `POSTS.json`, then reads the copy back to confirm it is byte-identical. Any unreadable file, invalid JSON, wrong shape or bad URL makes it print an error and exit 1.

## Running it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It exits 0 and leaves `out/POSTS.json` byte-identical to the input. The four quote posts and the likes on the @makefunai posts they answer stay up and public until the results are out.

[![Boost-X daily 20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/shieui/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/shieui/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
