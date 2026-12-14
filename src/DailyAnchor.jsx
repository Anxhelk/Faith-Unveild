import React from 'react'

const week = [
  {
    title: 'A place in the chorus',
    reading: 'Psalm 148:1–6', path: 'psalms/148',
    reflection: 'The psalm invites the sun and moon to praise God before it ever mentions us. When you arrive at Mass, listen for a moment to the voices around you. Your own voice has a place in a song already underway.',
    prayer: 'Lord, receive my voice today, even when I can barely sing.'
  },
  {
    title: 'Before the first request',
    reading: 'Mark 1:35–39', path: 'mark/1',
    reflection: 'By the time his friends find Jesus, they have a crowd’s worth of requests for him. He has already spent time alone in prayer. Before you open your messages, tell God one thing you hope to do well today.',
    prayer: 'Jesus, help me give my attention freely when someone needs me today.'
  },
  {
    title: 'A little closer',
    reading: 'Luke 10:30–35', path: 'luke/10',
    reflection: 'The Samaritan gets close enough to see what the wounded traveller needs. Think of someone whose difficulties you know only in outline. What could you ask that would give them room to tell you more?',
    prayer: 'Lord, give me the patience to listen before I offer advice.'
  },
  {
    title: 'Room at the table',
    reading: 'Mark 1:29–31', path: 'mark/1',
    reflection: 'Someone tells Jesus about Simon’s mother-in-law as soon as he arrives. She is too ill to come to him herself. Bring to mind someone missing from your table, and speak their name in prayer.',
    prayer: 'Jesus, stay close to those who are ill and to the people keeping watch beside them.'
  },
  {
    title: 'The unfinished task',
    reading: 'Luke 10:38–42', path: 'luke/10',
    reflection: 'Martha has a house full of work and a question for Jesus. She speaks plainly about feeling left alone with it all. What would you say to him if you stopped trying to sound patient?',
    prayer: 'Jesus, here is what feels heavy today. Help me ask for the help I need.'
  },
  {
    title: 'A night of peace',
    reading: 'Psalm 4:7–9', path: 'psalms/4',
    reflection: 'The psalm closes with the simple act of lying down to sleep. Choose one unfinished concern. Write down the next small step you can take tomorrow, then put the paper away.',
    prayer: 'God of peace, hold what I cannot settle tonight. Watch over this house while we sleep.'
  },
  {
    title: 'When someone opens the door',
    reading: 'Luke 10:5–9', path: 'luke/10',
    reflection: 'Jesus asks his disciples to offer peace when they enter a home. Think about the first thing you usually say when you walk through your own door. Today, let it be a greeting before it is a question or a request.',
    prayer: 'Lord, let those who welcome me today feel your peace in my company.'
  }
]

export default function DailyAnchor() {
  const today = new Date()
  const entry = week[today.getDay()]
  return (
    <article>
      <small>{today.toLocaleDateString('en-CA', { dateStyle: 'full' })}</small>
      <h1>The Daily Anchor</h1>
      <h2>{entry.title}</h2>
      <a href={'https://bible.usccb.org/bible/' + entry.path}>Read {entry.reading} ↗</a>
      <p>{entry.reflection}</p>
      <h2>Let us pray</h2>
      <p><em>{entry.prayer} Amen.</em></p>
      <footer>
        <a href="/prayer-book/">Open the prayer book →</a>
        <p>One reflection for each day of the week.</p>
      </footer>
    </article>
  )
}
