---
slug: one-bellman-update
title: "One Bellman update by hand"
published: "2026-12-21"
updated: null
topics: [reinforcement-learning, dynamic-programming]
summary: "Compare two Grid World moves and test the stopping rule in Python."
course_slug: python-for-data-science
draft: true
---

In Grid World, a move costs one point. The next square has an estimated
value of 4. With a discount factor of 0.9, should the agent count all
four points, some of them or none? Try answering twice, once when the
episode continues and once when it ends.

## Calculate the target

For a fixed action and a deterministic transition to a nonterminal
state, the one-step target is

$$
r + \gamma V(s') = -1 + 0.9 \times 4 = 2.6.
$$

## Change the stopping rule

If the same reward ends the episode, there are no future rewards to
count. The target is −1. Try changing the discount factor and explain
why the terminal result stays the same.
```python
from math import isclose


def target(reward, discount, next_value, terminal=False):
    return reward if terminal else reward + discount * next_value


assert isclose(target(-1, 0.9, 4), 2.6)
assert target(-1, 0.9, 4, terminal=True) == -1
assert target(-1, 0.2, 4, terminal=True) == -1
```
