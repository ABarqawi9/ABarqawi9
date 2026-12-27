---
title: Airline Tweet Sentiment Analysis
short: Airline tweets
summary: A script that reads 14,640 tweets about six US airlines and labels each one positive, neutral or negative.
finding: US Airways was the only airline with more negative tweets than positive ones.
kind: University project, natural language processing
tech: [Python, NLTK, VADER, pandas, Seaborn]
order: 2
repo: https://github.com/ABarqawi9/Tweets-about-U.S.-Airlines-Sentiment-Analysis
formation: airlines
caption: Each dot is about 100 tweets. Left to right, each airline’s columns show negative, neutral and positive.
---

## The question

Airlines get thousands of public messages. Reading them all isn't practical, so can a short script show how people feel about each airline?

## How I did it

The script uses VADER, a sentiment tool made for social media text. It gives each tweet a score from −1 to 1. I counted 0.2 and above as positive, −0.2 and below as negative, and everything between as neutral.

pandas loads the tweets, and Seaborn charts the totals for each airline.

## What I found

| Airline | Negative | Neutral | Positive |
| --- | ---: | ---: | ---: |
| United | 1,285 | 1,171 | 1,366 |
| US Airways | 1,088 | 922 | 903 |
| American | 963 | 828 | 968 |
| Southwest | 594 | 745 | 1,081 |
| Delta | 524 | 782 | 916 |
| Virgin America | 113 | 180 | 211 |

Southwest, Delta and Virgin America came out best, each with well over 1.5 positive tweets for every negative one.

## Where it falls short

VADER scores words using a fixed list and rules, so it misses context. It marked this tweet as positive: "please message me for assistance - can't get through to anyone." The totals are useful for comparing airlines, but I wouldn't trust the label on any single tweet.

## What I'd do next

The dataset also includes labels made by people. I'd compare my results with those to measure how often the script is right.
