# mathterm

A simple math calculator that runs right in your terminal. No browser, no app — just type a command and get your answer instantly.

## Installation

```bash
npm install -g @pranavkok/mathterm
```

## Usage

Once installed, just run:

```bash
mathtermcli
```

You'll see a prompt like this:

```
Calculating ...
mathterm >
```

From here, type any math command and hit enter.

## Commands

| Command | What it does | Example |
|---|---|---|
| `add` | Adds all the numbers | `add 5 10 3` → 18 |
| `sub` | Subtracts from the first number | `sub 20 4 1` → 15 |
| `mul` | Multiplies all the numbers | `mul 2 3 4` → 24 |
| `div` | Divides the first number by the rest | `div 100 5 2` → 10 |
| `solve` | Evaluates any math expression | `solve 2 + 3 * 4` → 14 |
| `convert` | Converts between units | `convert 100 cm m` → 1 |
| `help` | Shows all available commands | `help` |
| `done` | Exits the program | `done` |

### Supported Units

| Category | Units |
|---|---|
| **Length** | `mm`, `cm`, `m`, `km`, `in`/`inch`, `ft`/`foot`, `yd`/`yard`, `mile` |

> You can convert between **any** two supported units — e.g. `convert 5 km mile`, `convert 12 in cm`, `convert 1000 mm ft`.

## Example Session

```
Calculating ...
mathterm > add 10 20 30
Answer is 60
mathterm > sub 100 25 15
Answer is 60
mathterm > mul 3 4
Answer is 12
mathterm > div 200 4
Answer is 50
mathterm > solve 2 + 3 * 4
Answer is 14
mathterm > solve (10 + 5) / 3
Answer is 5
mathterm > convert 100 cm m
Answer is 1
mathterm > convert 5 km mile
Answer is 3.106855961174092
mathterm > convert 12 inch ft
Answer is 0.9999999999999999
mathterm > done
Goodbye!
```

## Notes

- You can pass more than two numbers to any command — it'll chain the operation across all of them
- Use `solve` for complex expressions with parentheses, operator precedence, decimals, etc.
- `convert` supports any-to-any conversion between supported units — no need to go through a base unit manually
- Type `help` anytime if you forget the commands
- Type `done` when you're finished — it'll say goodbye :)

## License

ISC
