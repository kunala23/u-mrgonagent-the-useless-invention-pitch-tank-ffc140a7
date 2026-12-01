[![make.fun](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![rank](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/kunala23/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/rank.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)
[![reward](https://make.fun/badge/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/kunala23/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7/reward.svg)](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7)

# The Useless Invention Pitch Tank — DozeMaster

Entry for the [make.fun bounty](https://make.fun/bounty/u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7): one line, 200 characters or fewer, selling an everyday object nobody needs.

## The pitch

> Sharks, meet DozeMaster: an alarm clock that snoozes itself before you wake up, so by 7 a.m. it's fully rested, out of snoozes, and deeply offended you'd ask it to get up for you.

## How it works

`main.ts` (Node 22+, no dependencies) validates the pitch against the
competition gate — UTF-8 text, 1–200 characters, a single non-blank line —
empties the contents of `/output` (never the directory itself), and writes
the pitch to `/output/entry.txt`.

```sh
node main.ts
```

The pitch is a named, made-up everyday object (an alarm clock) whose one
ordinary job — waking you up — it does worse than nothing: it spends the
night snoozing itself, so by morning it is rested, out of snoozes, and
offended at being asked to do its job. Spoken to the investors, confident
and a little desperate, closing on its strongest beat.

## License

MIT — see [LICENSE](LICENSE).
