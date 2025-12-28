import { NextResponse } from 'next/server'

export async function POST(request) {
  const { idea } = await request.json()

  if (!idea || !idea.trim()) {
    return NextResponse.json({ error: 'Idea is required' }, { status: 400 })
  }

  const shorts = generateShorts(idea)
  const long = generateLong(idea)

  return NextResponse.json({ shorts, long })
}

function generateShorts(idea) {
  const script = generateShortsScript(idea)
  const title = generateShortsTitle(idea)
  const description = generateShortsDescription(idea)
  const tags = generateTags(idea, true)

  return {
    idea: idea.trim(),
    script,
    title,
    description,
    tags
  }
}

function generateLong(idea) {
  const expandedIdea = `${idea.trim()} - A comprehensive guide`
  const script = generateLongScript(idea)
  const title = generateLongTitle(idea)
  const description = generateLongDescription(idea)
  const tags = generateTags(idea, false)

  return {
    idea: expandedIdea,
    script,
    title,
    description,
    tags
  }
}

function generateShortsScript(idea) {
  const hooks = [
    `You know what most people get wrong about ${extractKeyword(idea)}?\n\nEverything.\n\nLet me show you the real way.`,
    `Stop.\n\nIf you're trying to ${extractAction(idea)}, you need to hear this.`,
    `Here's something nobody tells you about ${extractKeyword(idea)}.\n\nAnd it changes everything.`,
    `I tried ${extractAction(idea)} for 30 days.\n\nHere's what actually works.`
  ]

  const hook = hooks[Math.floor(Math.random() * hooks.length)]

  return `${hook}

First thing.
${generatePointWithPause()}

Second.
${generatePointWithPause()}

And here's the real secret.
${generatePointWithPause()}

That's it.
Do this and you'll see results.

Try it and let me know how it goes.`
}

function generateLongScript(idea) {
  return `So.

You want to know about ${idea.toLowerCase()}.

I get it.
Everyone's talking about this right now.
But most of what you hear is just noise.

Let me break down what actually matters.

First off.
${generateDetailedPoint()}

Now.
You might be thinking this sounds complicated.
But it's not.

Here's the thing.
${generateDetailedPoint()}

And this is where it gets interesting.

${generateDetailedPoint()}

See what I mean?

But here's what nobody talks about.
${generateDetailedPoint()}

That's the part that makes all the difference.

Now let me show you how to actually do this.

Step one.
${generateActionStep()}

Step two.
${generateActionStep()}

And finally.
${generateActionStep()}

Look.
This isn't rocket science.
But it does take some work.

The people who succeed with this are the ones who actually take action.
Not the ones who just watch videos and do nothing.

So here's my challenge to you.

Pick one thing from this video.
Just one.
And go do it today.

Not tomorrow.
Not next week.
Today.

Because that's how real change happens.
One step at a time.

If you found this helpful, let me know in the comments.
And if you want more content like this, make sure you subscribe.

I'll see you in the next one.`
}

function generateShortsTitle(idea) {
  const templates = [
    `${extractKeyword(idea)} - The Truth Nobody Tells You`,
    `How to ${extractAction(idea)} (The Real Way)`,
    `${extractKeyword(idea)} Exposed - What Really Works`,
    `Stop Doing ${extractKeyword(idea)} Wrong - Do This Instead`
  ]
  return templates[Math.floor(Math.random() * templates.length)]
}

function generateLongTitle(idea) {
  const templates = [
    `The Complete Guide to ${extractKeyword(idea)} - Everything You Need to Know`,
    `How to ${extractAction(idea)} - Step by Step Tutorial`,
    `${extractKeyword(idea)} Explained - The Only Guide You'll Ever Need`,
    `Master ${extractKeyword(idea)} - From Beginner to Expert`
  ]
  return templates[Math.floor(Math.random() * templates.length)]
}

function generateShortsDescription(idea) {
  return `Quick guide on ${idea.toLowerCase()}.

Everything you need to know in under 60 seconds.

Drop a comment if this helped you.`
}

function generateLongDescription(idea) {
  return `Complete breakdown of ${idea.toLowerCase()}.

In this video I cover everything from the basics to advanced strategies. Whether you're just starting out or looking to level up, this guide has you covered.

What you'll learn:
- The fundamentals that actually matter
- Common mistakes to avoid
- Step-by-step action plan
- Real strategies that get results

Drop a comment and let me know what you think.`
}

function generateTags(idea, isShorts) {
  const baseKeywords = extractKeywords(idea)
  const category = isShorts ? 'shorts' : 'tutorial'

  const commonTags = [
    category,
    'howto',
    'guide',
    'tips',
    'tutorial',
    'explained',
    'beginner',
    'strategy',
    '2024',
    'help'
  ]

  const allTags = [...baseKeywords, ...commonTags]
  const uniqueTags = [...new Set(allTags)]

  return uniqueTags.slice(0, 10).join(', ')
}

function extractKeyword(idea) {
  const words = idea.split(' ').filter(w => w.length > 3)
  return words[words.length - 1] || 'this'
}

function extractAction(idea) {
  const lowerIdea = idea.toLowerCase()
  if (lowerIdea.includes('how to')) {
    return lowerIdea.split('how to')[1].trim()
  }
  return idea.toLowerCase()
}

function extractKeywords(idea) {
  return idea
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(' ')
    .filter(w => w.length > 3)
    .slice(0, 5)
}

function generatePointWithPause() {
  const points = [
    'Most people overcomplicate this.\nKeep it simple.',
    'Focus on what actually moves the needle.\nIgnore the rest.',
    'Consistency beats perfection every time.\nRemember that.',
    'Start small and build from there.\nNo shortcuts.'
  ]
  return points[Math.floor(Math.random() * points.length)]
}

function generateDetailedPoint() {
  const points = [
    'When you really look at the data, it becomes clear.\nThe people who win are doing something different.\nThey focus on fundamentals instead of chasing trends.',
    'Most advice out there is generic.\nIt sounds good but doesn\'t actually help.\nWhat you need is a specific approach that fits your situation.',
    'The biggest mistake people make is trying to do everything at once.\nThat just leads to burnout.\nYou need to prioritize what matters most.',
    'There\'s a lot of hype around this topic.\nBut when you cut through the noise, the core principles are simple.\nIt\'s about execution, not information.'
  ]
  return points[Math.floor(Math.random() * points.length)]
}

function generateActionStep() {
  const steps = [
    'Start by getting clear on what you actually want to achieve.\nWrite it down.\nMake it specific.',
    'Take inventory of what you already have.\nYou probably have more resources than you think.\nUse them.',
    'Create a simple plan that you can actually follow.\nNothing fancy.\nJust clear action steps.',
    'Set up a system to track your progress.\nWhat gets measured gets done.\nKeep it simple.'
  ]
  return steps[Math.floor(Math.random() * steps.length)]
}
