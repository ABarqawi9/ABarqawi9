---
title: World Happiness Analysis
short: Happiness
summary: What do happier countries have in common? I looked for patterns in 2020 data from 153 countries.
finding: Wealth, social support and life expectancy track happiness closely. Freedom matters too, but less.
kind: University project, data visualisation
tech: [Python, pandas, Matplotlib, Seaborn, squarify, Jupyter]
order: 1
repo: https://github.com/ABarqawi9/World-Happiness-Analysis-Data-Visualization-
formation: happiness
caption: Each dot is a country. Further right is richer, higher is happier. Jordan ranks 119th of 153.
bars:
  title: Average happiness score by region
  max: 10
  items:
    - { label: North America and ANZ, value: 7.17 }
    - { label: Western Europe, value: 6.9 }
    - { label: Latin America and Caribbean, value: 5.98 }
    - { label: Central and Eastern Europe, value: 5.88 }
    - { label: East Asia, value: 5.71 }
    - { label: Southeast Asia, value: 5.38 }
    - { label: Commonwealth of Independent States, value: 5.36 }
    - { label: Middle East and North Africa, value: 5.23 }
    - { label: South Asia, value: 4.48 }
    - { label: Sub-Saharan Africa, value: 4.38 }
---

## The question

The World Happiness Report gives each country a score for how people rate their own lives. I wanted to see which other measures rise and fall with that score, and how far apart the regions are.

## How I did it

I worked in a Jupyter notebook with the 2020 dataset from Kaggle. I renamed the long column headings, kept the measures I needed, and drew eight charts. Each one answers a single question, such as which regions score highest or how closely wealth and happiness move together.

## What I found

| Compared with happiness | Correlation |
| --- | ---: |
| GDP per person | 0.78 |
| Social support | 0.77 |
| Healthy life expectancy | 0.77 |
| Freedom to make life choices | 0.59 |

A score of 1 would mean two measures move in perfect step. The first three are strong. They also move with each other, so the data can't say which one causes a happier country.

## A chart that didn't fit

I planned a line chart, but this dataset covers one year, so there was no trend to draw. I used the slot to compare how freedom scores are spread within each region.

## What I'd do next

Add more years. That would show whether countries that became richer also became happier, which one year of data can't answer.
