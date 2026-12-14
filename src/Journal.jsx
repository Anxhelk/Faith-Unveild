import React from 'react'
import './journal.css'
import DailyAnchor from './DailyAnchor.jsx'
import Guide, { StartHere, destinations } from './Guide.jsx'

const posts = [
  {
    slug: 'before-the-day-begins',
    category: 'Daily prayer',
    title: 'Before the day begins',
    image: '/scripture.webp',
    alt: 'Hands holding an open Bible',
    intro: 'There is a small stretch of time between waking up and finding out what everyone needs from us. What might we do with it?',
    paragraphs: [
      'The phone is within reach. A few minutes ago it was an alarm clock. Now it has become a desk, a mailbox, a newspaper. Before our feet touch the floor, we can be halfway through an argument with someone who is still asleep.',
      'In the first chapter of Mark, Jesus gets up while it is still dark and goes out to pray. Simon and his companions come looking for him. Everyone is looking for him, they say. The detail that stays with me is that Jesus has already spent time with his Father before hearing what the crowd wants.',
      'A morning offering can be as short as the walk from the bedroom to the kettle. Make the Sign of the Cross. Think of one person you expect to see today. Offer God the part of that encounter you find hardest, whether it is listening without interrupting or being the first to say you were wrong.',
      'Thérèse of Lisieux offers even the beating of her heart in her morning prayer. It is a generous place to begin. Your heart was already beating before you remembered to pray.'
    ],
    reading: 'Mark 1:35–39',
    prayer: 'Pray with Thérèse of Lisieux',
    anchor: 'therese'
  },
  {
    slug: 'a-walk-with-francis',
    category: 'The saints',
    title: 'A walk with Francis of Assisi',
    image: '/woods.webp',
    alt: 'Sunlight filtering through a woodland path',
    intro: 'In his Canticle of the Sun, Francis calls the sun his brother and the moon his sister. Try taking that language for a walk.',
    paragraphs: [
      'Walk the route you know best. Somewhere along it there is probably a tree you could pass a hundred times without being able to describe its bark. Stop there today. Look up until you can follow one branch all the way to its tip.',
      'Francis praises God for ordinary things by giving them the names of relatives. What changes when the water you drink is a sister? You might notice how far it has travelled. You might remember a neighbour who has been carrying groceries up three flights of stairs alone.',
      'On the way home, choose one thing you saw and thank God for it by name. Then give that gratitude something to do. Water the neglected pot on the landing. Carry the groceries. Learn the name of the tree.'
    ],
    reading: 'Psalm 148:7–13',
    prayer: 'Read the Canticle of the Sun excerpt',
    anchor: 'francis'
  },
  {
    slug: 'evening-prayer',
    category: 'Reflection',
    title: 'When the day follows you to bed',
    image: '/shore.webp',
    alt: 'A solitary figure beside the water at sunset',
    intro: 'An unfinished conversation can get very loud in a quiet room. An evening examination of conscience gives it a place in prayer.',
    paragraphs: [
      'Sometimes the last thing we do at night is rehearse a better ending to a conversation. We find the perfect reply hours after it could have done anyone any good.',
      'Start the examination of conscience a little earlier in the story. Where did someone show you kindness today? Remember the detail. Perhaps a colleague waited while you searched for a word. Thank God for that patience.',
      'Now return to the difficult conversation. Ask what was yours to do. If you owe an apology, put its first sentence into words. If the hurt was done to you, tell God what hurt. You can leave the question of what comes next until morning.',
      'The old night prayer asks God to visit this house. Imagine opening the door to a guest who already knows the whole story. Let that be the last image of the day.'
    ],
    reading: 'Psalm 4:8',
    prayer: 'Pray before sleep',
    anchor: 'night'
  }
]

export default function Journal({ slug }) {
  const guide = new URLSearchParams(window.location.search).get('guide')
  const post = posts.find(entry => entry.slug === slug)
  const [featured, ...others] = posts
  const next = posts[(posts.indexOf(post) + 1) % posts.length]
  return (
    <div className="journal">
      <header>
        <a className="brand" href="/">Faith Unveiled</a>
        <nav aria-label="Main">
          <a href="/#start">Start here</a>
          <a href="/?guide=daily-anchor">The Daily Anchor</a>
          <a href="/prayer-book/">Prayers</a>
          <a href="/?guide=mass">Mass</a>
          <a href="/?guide=study">Bible study</a>
          <a href="/?guide=catechism">Catechism</a>
          <a href="/?guide=resources">Resources</a>
        </nav>
      </header>
      <main>
        {guide === 'daily-anchor' ? <DailyAnchor /> : destinations.some(([id]) => id === guide) ? <Guide id={guide} /> : post ? (
          <article>
            <small>{post.category}</small>
            <h1>{post.title}</h1>
            <p className="intro">{post.intro}</p>
            <img src={post.image} alt={post.alt} />
            {post.paragraphs.map(text => <p key={text}>{text}</p>)}
            <p><em>For further reading · {post.reading}</em></p>
            <a className="action" href={'/prayer-book/#' + post.anchor}>{post.prayer} →</a>
            <footer><a href={'/?post=' + next.slug}>Next reflection · {next.title} →</a></footer>
          </article>
        ) : (
          <>
            <section className="feature">
              <div>
                <small>{featured.category}</small>
                <h1>{featured.title}</h1>
                <p>{featured.intro}</p>
                <a className="action" href={'/?post=' + featured.slug}>Read reflection →</a>
              </div>
              <img src={featured.image} alt={featured.alt} />
            </section>
            <section className="prayers" aria-label="Prayer shortcuts">
              <h2>Pray through the day</h2>
              <nav>
                <a href="/prayer-book/#morning">Morning</a>
                <a href="/prayer-book/#day">Midday</a>
                <a href="/prayer-book/#night">Evening</a>
                <a href="/prayer-book/#contents">All prayers →</a>
              </nav>
            </section>
            <StartHere />
            <section id="reflections">
              <h2>More reflections</h2>
              <div className="stories">
                {others.map(entry => (
                  <a key={entry.slug} href={'/?post=' + entry.slug}>
                    <img src={entry.image} alt={entry.alt} />
                    <small>{entry.category}</small>
                    <h3>{entry.title}</h3>
                    <p>{entry.intro}</p>
                  </a>
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  )
}
