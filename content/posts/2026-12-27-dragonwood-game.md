---
title: Dragonwood Game Night
description: A little retro on our first time playing Dragonwood.
---

# Game Night

We played a fun game tonight called Dragonwoods. It was a good introduction to statistics for our 7 year olds that I think we'll be playing more in the future.

Here's the game on [Boardgame Geek](https://boardgamegeek.com/boardgame/172933/dragonwood).

For one of my sons it was a bit of a rough lesson. He had a little good luck at the beginning but it failed to carry him through some unlikely challenges. I also had to convince him to take different challenges when the odds were impossible.

In the end it wasn't too difficult to grasp and all of the kids had good scores.

## Mechanics

The game consists of a stack of adventurer cards, a stack of challenge cards, and 6 irregular dice with the following sides: `1, 2, 2, 3, 3, 4`.

Each player starts with a hand of adventurers. The "field" is populated with 5 challenge cards at a time. When it's your turn you can choose to draw an adventurer or take on a challenge with 1 or more adventurer. The number of adventurers you bring on the challenge equals how many die you can roll.

Each challenge has 3 scores: strike, stomp, and scream. Each score represents the minimum you must roll with the die in order to win the challenge. So you want to roll as many die as you can, and want to choose the attack type with the lowest requirement.

The attack types themselves are pretty interesting. A "strike" can be performed with adventure cards with sequential numbers (ex: 3,4,5). A "stomp" can be performed with cards having the same number (5,5,5). And a "scream" can be performed when the cards have the same color. Different challenges are harder or easier depending on which attack method is chosen.

## Calculations

During play the only trick I was able to do off the top of the dome was to calcuate the average roll and use it to describe an easy or hard roll. For these funky dice the average roll is 2.5 (due to the symmetry of the dice it's simply the average of 2 and 3). But when the kids wanted to know the odds of tougher rolls I couldn't give them specifics.

After we finished our match I found an app that can perform this calculation even with unusual dice: [Anydice](https://www.anydice.com). For instance:

![Anydice Chart](/images/dragonwood-game/dice-stats.png "Example chart in anydice")

Formula from the screenshot: `output 3d{1,2,2,3,3,4}`

We can do this calculation ourselves by counting how many combinations meet or exceed a target value divided by the total count of combinations. I was able to code that up easily:
```
# check the odds of rolling a score of at least 9 with 3 die
diceValues = [1,2,2,3,3,4]
minValue = 11

matches = 0
for a in diceValues:
    for b in diceValues:
        for c in diceValues:
            if a+b+c >= minValue:
                matches += 1

totalCombinations = len(diceValues) * len(diceValues) * len(diceValues)
odds = matches / totalCombinations * 100
print(odds)
# result: 3.2407407407407405
```

From a few spot checks the results on Anydice match up.

I had Gemini write up a re-usable version using itertools. It uses `product` to create an iterable with all combinations packed into tuples.
```
from collections import Counter
from itertools import product

def calculate_odds(num_dice, min_value):
    dice_values = [1, 2, 2, 3, 3, 4]

    # product(dice_values, repeat=num_dice) replaces the nested for loops.
    # For 3 dice, it yields every (a, b, c) tuple in order.
    all_rolls = product(dice_values, repeat=num_dice)

    matches = 0
    total_combinations = 0

    for roll in all_rolls:
        total_combinations += 1

        # Add up the faces in this specific roll (same as a + b + c)
        roll_total = sum(roll)

        if roll_total >= min_value:
            matches += 1

    odds = (matches / total_combinations) * 100
    return odds

numDice = 3
for x in range(1, 1000):
    odds = calculate_odds(numDice, x)
    if odds <= 0:
        break
    print(f"{x}: {odds}%")
```

Giving the expected results:
```
1: 100.0%
2: 100.0%
3: 100.0%
4: 99.53703703703704%
5: 96.75925925925925%
6: 88.42592592592592%
7: 72.22222222222221%
8: 50.0%
9: 27.77777777777778%
10: 11.574074074074074%
11: 3.2407407407407405%
12: 0.4629629629629629%
```