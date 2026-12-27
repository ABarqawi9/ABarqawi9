---
title: Bank Management System
short: Bank system
summary: A console app for checking a balance, making deposits and withdrawing money.
finding: A small program for practising Java classes, stacks, queues and recursion.
kind: Console app
tech: [Java]
order: 5
repo: https://github.com/ABarqawi9/java-bank-management-system
formation: stack
caption: A drawing of a stack. Each row is a transaction, and the newest is always on top.
---

## The idea

A bank account is a good way to practise the basics: every action changes a balance, leaves a record and needs a check before it happens.

## How it works

You log in with a password and choose from a menu. The program refuses any withdrawal larger than the balance. This is from a real run:

```text
- How much would you like to withdraw?
- Enter 0 to quit.
500
Insufficient funds. Withdrawal failed.
```

Every deposit and withdrawal becomes a `Transaction` object with a type, amount, date and note. The program keeps these in a list and in a stack, where the most recent one is always first to hand.

## Design choice

Withdrawals use recursion: after each one, the method calls itself to ask for the next, and stops when you enter 0. I did it that way for practice. A loop would be simpler and safer for a long session.

## Where it falls short

- It has one demo account, and everything resets when the program closes.
- Transactions are recorded, but there's no menu option to view them yet.
- Amounts use decimal numbers that can pick up tiny rounding errors. Real money needs an exact type such as `BigDecimal`.

## What I'd do next

Add the history screen, then save accounts to a database so more than one person can use it.
