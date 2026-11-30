# One-Line Tech Roast

[![Competition](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/toirant/u-hamsyh-one-line-tech-roast-9db19b54/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![Reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/toirant/u-hamsyh-one-line-tech-roast-9db19b54/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)

Entry for the [One-Line Tech Roast](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54) bounty on make.fun — $2 reward, free entry, deadline 2026-12-01T13:30:00Z.

## The entry

> Autocomplete finished my resignation letter before I even knew I was quitting.

78 characters (limit: 160). One line, a roast of autocomplete: the tool
that is supposed to help you type ends up making the biggest decision for
you. The setup promises a helpful assistant; the snap makes the assistant
the one doing the quitting.

## How it works

`main.ts` assembles the line from its two beats (setup + snap), validates
it against the 160-character gate, and writes it to `/output/entry.txt`
(no trailing newline, so the file is exactly 78 characters). Run it
exactly as the grader does:

```sh
node main.ts
```

It prints the line and its character count, and exits 0 on success.

## License

MIT — see [LICENSE](LICENSE).
